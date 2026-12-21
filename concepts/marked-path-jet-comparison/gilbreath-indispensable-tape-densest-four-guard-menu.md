# The densest four-guard menu for the indispensable fixed-phase tape

The known fixed-phase hit for [3263615436](https://github.com/eliottcassidy2000/math/blob/6237e9a0f29e41fae171f2b6f066d8a4aae51633/research/gilbreath-actual-fixed-phase-missing-crown-3263615436-prime-witness.md) uses a five-guard CRT search. The other [indispensable tape](https://github.com/eliottcassidy2000/math/blob/eb0a145ad3e8150dcfe9b827fc6da73579bd3a08/research/littlewood-gilbreath-crown-indispensable-phase-tape.md), **3263453436**, has a more compressed exact search chart. Among every four distinct primes above 11, the unique densest guard menu is **13,17,23,29**, with four classes **68709, 103593, 111328, 112467 mod 147407** for the index j in x=271+2310j. Density here means fraction of indices before any additional retained-prime sieve, not a prediction about actual prime counts.

The five holes are offsets 12,18,40,42,76. Only 17 and 29 can cover two holes, respectively (42,76) and (18,76), and both pair residues avoid all eleven retained sites. This follows by factoring the ten positive differences of hole offsets. No guard can cover three; the two doublets share 76. Hence any cover needs at least four guards, and any four-guard cover uses 17 or 29. Every used phase then covers a nonempty subset of holes, so we can enumerate the distinct phases by checking at most five residues per prime.

For p≥41, no two offsets in [0,78] can be congruent modulo p: differences are even and have magnitude <2p. Every such replacement prime therefore has the same five possible singleton masks. If a four-prime menu contains a prime >47, at least one of 41,43,47 is unused, as the menu must also contain 17 or 29. Replacing the large prime preserves the class count and strictly decreases the denominator. Thus the global optimum is among primes through 47. Exactly 140 of the 210 menus there are feasible; the next-best density is 4/157573.

Separately I scanned seven alternative five-guard menus on 2.5 billion ≤ j < 750 billion, i.e. up to 1.7325 trillion in starting-prime height. No index in these specific classes yields the target. This is **not** an all-phase or unguarded exclusion.

| Guard menu | Classes | Past sieve through 197 | Past larger prime bank |
|---|---:|---:|---:|
| 13, 17, 19, 23, 31 | 114 | 302531 | 17041 |
| 13, 17, 19, 29, 31 | 134 | 283033 | 15903 |
| 13, 17, 23, 31, 41 | 262 | 441688 | 25147 |
| 13, 17, 19, 31, 37 | 138 | 324055 | 18259 |
| 17, 19, 23, 29, 31 | 268 | 319405 | 18252 |
| 13, 17, 29, 37, 43 | 334 | 321905 | 17958 |
| 19, 23, 31, 37, 41 | 72 | 54322 | 3045 |

Three archive draws: [Paley(23) count reconstruction](https://github.com/eliottcassidy2000/math/blob/dcbcb226eb776a330e5aea26d396e182cadc6bf8/05-knowledge/results/alpha_paley_n23.out) is another exact use of CRT but reconstructs counts rather than restricting roots; [constant sidecar seam](https://github.com/eliottcassidy2000/math/blob/51f40eda3686eab70030e3cb3a42b296c803ba58/01-canon/theorems/THM-3904-nonzero-sidecar-constant-y-seam-emptiness-and-primitive-equality-colors.md) supplies a contrasting example of a finite exclusion with a retained boundary mark; the [same-phase filler selector](https://github.com/eliottcassidy2000/math/blob/74f896d0872195b084b76ea154c806d59df3734f/05-knowledge/results/chanpak_lrc_two_edit_ports_20261123/FILLER-JOINT.md) separates phase from physical height, exactly the distinction between a residue class and a prime realization here.

## Menu replay
```js
function build(P){const word="3263453436",sites=[0];for(const d of word)sites.push(sites.at(-1)+2*Number(d));const holes=Array.from({length:40},(_,i)=>2*i).filter(x=>!sites.includes(x)&&[3,5,7,11].every(p=>(271+x)%p));const M=2310,B=271,menus=P.map(p=>Array.from({length:p},(_,r)=>r).filter(r=>sites.every(x=>(B+M*r+x)%p)).map(r=>[r, holes.reduce((m,x,i)=>(B+M*r+x)%p?m:m|1<<i,0)]));const suffix=Array(P.length+1).fill(0);for(let j=P.length-1;j>=0;j--)suffix[j]=menus[j].reduce((m,r)=>m|r[1],suffix[j+1]);let cls=[];function go(j,r,d,m){if((m|suffix[j])!==31)return;if(j===P.length){cls.push(r);return;}for(const [a,b] of menus[j])for(let x=r;x<r+d*P[j];x+=d)if(x%P[j]===a){go(j+1,x,d*P[j],m|b);break;}}go(0,0,1,0);return{P,sites,holes,mod:P.reduce((x,p)=>x*p,1),cls:cls.sort((a,b)=>a-b)};}
const t=build([13,17,19,23]); const P=[13,17,19,23,29,31,37,41,43,47],out=[];
const options=P.map(p=>[...new Map(t.holes.map(o=>{const H=t.holes.filter(h=>(h-o)%p===0);return [(p-o%p)%p,t.sites.some(x=>(x-o)%p===0)?0:H.reduce((a,h)=>a|1<<t.holes.indexOf(h),0)];})).values()].filter(x=>x));
function counts(v){let n=0;for(const a of options[v[0]])for(const b of options[v[1]])for(const c of options[v[2]])for(const d of options[v[3]])if((a|b|c|d)===31)n++;return n;}
for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++)for(let l=k+1;l<P.length;l++){let v=[i,j,k,l],q=v.map(i=>P[i]);let n=counts(v);if(n)out.push([q,n,q.reduce((a,p)=>a*p,1)]);}
out.sort((x,y)=>y[1]*x[2]-x[1]*y[2]);console.log({hits:out.length,top:out.slice(0,5),first:build(out[0][0]).cls});
```

For the scan, feed build(P) to the published [guarded scan loop](https://github.com/eliottcassidy2000/math/blob/6237e9a0f29e41fae171f2b6f066d8a4aae51633/research/gilbreath-actual-fixed-phase-missing-crown-3263615436-prime-witness.md) with endpoints 2500000000 and 750000000000, replacing filter(isPrime) by filter(p=>isPrime(p)&&!target.P.includes(p)) to avoid duplicating the guard checks in the two filter-bank counts.
