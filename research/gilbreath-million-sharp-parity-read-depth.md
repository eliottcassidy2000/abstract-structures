# Sharp fixed parity-read banks for the million-append interval audit

For the first million actual consecutive-prime appends through 15,485,917, the finite [binary-row and complete-interval replay](https://github.com/eliottcassidy2000/math/blob/dab47e90cc954a1063d5d5ec81d8c1da25dc5b56/research/gilbreath-prime2-million-append-complete-interval-replay.md) has just five appends needing deep charge after accounting for the exact shallow suffix. The [independent two-clean-bit proof](https://github.com/eliottcassidy2000/math/blob/f36aa713426b3fd53639728baeab338c3267ed2b/research/weil-gilbreath-million-append-two-deep-parity-bits.md) chooses depths 147 and 150. Here we count all minimum clean banks in depths 146 through 511, and solve the noisy read cost through 2b+e=7. This is a certificate for the same finite range, not an improved verification cutoff.

## Model and calculation

Trust the exact shallow heights, the row-146 binary verification, and the direct first-512 replay. At a given append let S be the sum of old heights a_0,…,a_145, and x the new half-gap. If the reverse radius at entrance to the shallow strip is R, the conditions are

    R >= max(1, x-S, max_j(a_j - Σ_(j<h<146) a_h)).

Indeed each fold whose driver is no larger than the current radius returns a hole-free prefix interval and adds that driver to its radius. The binary suffix starts with radius 1 and always passes. Thus the deep-charge demand is the right-hand side minus 1. There are five positive demands, 1,1,1,2,2, respectively at new primes 11115989, 11116229, 11116277, 11116307, 11116333.

A fixed physical bank reads selected depth bits on each applicable append. Unread suffix positions are unconstrained; there are at most b wrong reports and e flagged erasures. If the true observed bank has w ones at a demand d, its Hamming distance from some bad binary suffix (weight at most d−1) is max(0,w−d+1): turn off the excess observed ones and set all unread ones to zero. Distinct fault balls are separated for every mix precisely when w≥d+2b+e. This is both a lower bound and a sufficiency test **in this model**. It does not price extra information from the raw half-gap vector or dependencies between different prime windows.

At least 2+f reads are needed, where f=2b+e. This lower bound is attained through f=7. The table shows the earliest deepest depth *among banks of minimum cardinality*, and separately the earliest possible deepest depth *with any cardinality*. The last column is obtained by measuring every depth through the first place each witness has enough ones.

| f | reads | least max depth at that size | least max depth with no size cap |
| ---: | ---: | ---: | ---: |
| 0 | 2 | 150 | 150 |
| 1 | 3 | 158 | 152 |
| 2 | 4 | 212 | 154 |
| 3 | 5 | 241 | 155 |
| 4 | 6 | 272 | 157 |
| 5 | 7 | 277 | 158 |
| 6 | 8 | 333 | 162 |
| 7 | 9 | 419 | 163 |

There are exactly **1,451** clean two-position banks in the 366-depth band. For one wrong bit and no erasure the minimum bank (147,158,165,212) works. The gap 212 versus 154 is a sharp depth/size tradeoff: reading more shallow positions reduces the maximum required depth.

For the minimum-size optimization every selected depth must be a one on the last two witnesses, since their demand equals the maximum. Dynamic programming scans the depths in order. Its five-counter state records each witness's selected ones, clipped to its demand augmented by f. For each state store a minimum-length list; replacing a longer list by a shorter one never impairs a future continuation, which sees only that state and the next depth. The first depth reaching the target is the minimum possible. The code includes both tight rows in its counters, and pre-restricts one of them; reaching the target with the minimal number automatically enforces the other.

## Archive transfers

- [Aliquot inverse fibers](https://github.com/eliottcassidy2000/math/blob/2cdd5c12c4a3ae197c72744e195b34c15edc4879/05-knowledge/results/session69_prime_ports_power_aliquot_20261026/session69-aliquot/source/aliquot_fibers.py): the finite search starts from a theorem-bounded universe and verifies the test exactly, not from a guessed cutoff.
- [Five-fold Petersen/exceptional-pair map](https://github.com/eliottcassidy2000/math/blob/2cdd5c12c4a3ae197c72744e195b34c15edc4879/04-computation/five_fold_petersen_map.py): incidence is about named addresses, not merely the sizes of subsets. Here the five named demand rows decide whether two depths form a bank.
- [Physical Collatz rounding clock](https://github.com/eliottcassidy2000/math/blob/2cdd5c12c4a3ae197c72744e195b34c15edc4879/04-computation/experiments/root_rounding_clock_20261017g.py): separate one-time exact input calculation from bounded transport of the residual. Here exact shallow height work is trusted, and only the deep parity reports receive a fault budget.

## Exact replay

```js
function audit(N,L){
  const z=new Uint8Array((L>>>4)+1), hit=x=>z[x>>>4]&(1<<((x>>>1)&7));
  for(let p=3;p*p<=L;p+=2)if(!hit(p))for(let i=p*p;i<=L;i+=2*p)z[i>>>4]|=1<<((i>>>1)&7);
  const a=new Int32Array(512), ring=new Uint32Array(16), w=new Uint32Array(16), masks=[0xaaaaaaaa,0xcccccccc,0xf0f0f0f0,0xff00ff00,0xffff0000];const pc=x=>{x-=(x>>>1)&0x55555555;x=(x&0x33333333)+((x>>>2)&0x33333333);return Math.imul((x+(x>>>4))&0x0f0f0f0f,0x1010101)>>>24;};
  let n=0,p=3,max=0,lo=Infinity,lim=[],hot=0,witness=0, ht=new Uint32Array(512), worst=0, coWorst=0, worstCount=0, witness2=[], tCount=new Uint32Array(512), nopr=0,totalReads=0;
  for(let q=5;q<=L&&n<N;q+=2)if(!hit(q)){
    let x=(q-p)/2, y=x;
    if(n<512){let R=1;for(let j=n-1;j>=0;j--){if(a[j]>R)throw [q,j];R+=a[j];}if(x>R)throw q;}
    else{
      let S=0, need=1,gate=-1;
      for(let j=145;j>=0;j--){if(a[j]-S>need){need=a[j]-S;gate=j}S+=a[j];}
      if(x-S>need){need=x-S;gate=-2}
      if(need>1) {
        w.set(ring);for(let j=0;j<16;j++){let u=w[j];for(let k=0;k<5;k++)u^=(u<<(1<<k))&masks[k];w[j]=u;}
        for(let k=1;k<16;k*=2)for(let j=0;j<16;j++)if(j&k)w[j]^=w[j^k];
        const bits=[];for(let j=146;j<512;j++)if(w[j>>>5]>>>(j&31)&1)bits.push(j);
        if(bits.length<need-1)throw [q,need];
        lim.push({q,need:need-1,gate,bits});
      }
    }
    for(let j=0;j<Math.min(n,n<512?512:146);j++){let t=Math.abs(y-a[j]);a[j]=y;y=t;if(a[j]>1)ht[j]=q;}
    if(n>=146){
      if(n<512){if(n===146?a[146]>1:false)throw [q,146]; if(n>146&&a[146]>1)throw [q,a[146]];}
      else if(y>1)throw [q,y];
    }
    if(n<512){a[n]=y;if(y>1)ht[n]=q;if(n===146&&y>1)throw [q,146];}
    for(let j=15;j>=0;j--)ring[j]=(ring[j]<<1)|(j?ring[j-1]>>>31:x&1);
    max=Math.max(max,x);p=q;n++;
  }
  if(n!==N)throw [n,N];return {p,n,lim,hot145:ht[145],max};
}
function banks(R) {
 const S=R.lim.map(x=>new Set(x.bits)), d=R.lim.map(x=>x.need),deep=Array.from({length:366},(_,i)=>i+146);
 const profile=deep.map(t=>S.reduce((m,s,i)=>m+(s.has(t)?1<<i:0),0));
 const common=deep.filter((_,i)=>profile[i]===31), hist=Array(32).fill(0);for(const m of profile)hist[m]++;
 const pairs=[];for(let i=0;i<deep.length;i++)for(let j=i+1;j<deep.length;j++)if(d.every((c,h)=>(profile[i]>>h&1)+(profile[j]>>h&1)>=c))pairs.push([deep[i],deep[j]]);
 const best=pairs.reduce((a,b)=>b[1]<a[1]?b:a);
 // A bank of cardinal D=max need+f must choose all D columns on the hardest row.
 // DP earliest end for that optimal cardinal, retaining only clipped profile quotas.
 const robust=[];
 for(let f=0;f<=7;f++){
  const req=d.map(q=>q+f),hard=d.indexOf(2),D=Math.max(...req),R=[];let M=new Map([['0,0,0,0,0',[]]]),s=null;
  for(let i=0;i<deep.length;i++) if(profile[i]>>hard&1){
   const old=[...M];for(const [k,a] of old){if(a.length===D)continue;
    const v=k.split(',').map((x,j)=>Math.min(+x+(profile[i]>>j&1),req[j])),q=v.join(',');
    if(!M.has(q)||M.get(q).length>a.length+1)M.set(q,[...a,deep[i]]);
   }
   if(M.has(req.join(','))){s=M.get(req.join(','));break}
  }
  robust.push([f,s]);
 }
 return {hist,common,pairCount:pairs.length,best,robust};
}
const d=audit(1000000,15500000), r=banks(d), 
  unrestricted=r.robust.map(([f])=>Math.max(...d.lim.map(x=>x.bits[x.need+f-1])));
if(d.p!==15485917||r.pairCount!==1451||String(r.best)!=="147,150"||
   String(r.robust.map(([f,a])=>a.at(-1)))!=="150,158,212,241,272,277,333,419"||
   String(unrestricted)!=="150,152,154,155,157,158,162,163")throw Error("census");
console.log(r,unrestricted);
```
