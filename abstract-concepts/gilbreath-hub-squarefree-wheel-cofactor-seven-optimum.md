# One extra seven-adic digit improves the two-word Gilbreath hub

Among **all 32 squarefree divisors (s) of 10010** and the [16 leading-rate-tied two-word alphabets](https://github.com/eliottcassidy2000/abstract-structures/blob/b31ed421b7d910dcf2a7f77e8bfc9926ba537ee2/abstract-concepts/gilbreath-periodic-hub-optimal-two-word-alphabet.md), the exact winner is **(s=7), words {32,75}**. Its normalized surcharge (s C_s) is 7.846689115066709… versus 8.069460991812861… for the best prime-period alphabet {11,96}, a **2.76% reduction**. The next-best cofactor after separately optimizing its alphabet is 154 at 7.861635903186272… . This compares the leading reciprocal-period surcharge for large prime (q) in periods (s q), not actual consecutive-prime runs, not all smooth cofactors, and not a settlement of Gilbreath.

## Why the seven-adic digit helps

The [composite cofactor law](https://github.com/eliottcassidy2000/math/blob/f3c019ad7441be8acb544064815415938b9e9cac/research/hardy-gilbreath-periodic-hub-fixed-composite-cofactor-law.md) retains the integer rational key (e b_o-n o), and then the divided carry modulo (s). Fix a base unit (A) modulo the squarefree wheel (M=10010), write (u=A+M j), and consider two points with the same rational key and (o-o'=e k). Equality modulo (pmid s) of their divided carries is equivalent to (p^2mid k(eu-n)).
 
* If (pmid eA-n), then (e) is a unit at (p). Exactly one choice of (j) modulo (p) gives valuation at least two: all those pairs stay locked in that choice; in the other (p-1) choices only the pairs with (pmid k) stay locked.
* If (p
mid eA-n), all (p) lifts behave identically; only pairs with (p^2mid k) stay locked.

For one prime divisor (p) of the wheel, the root-compatible class cannot improve the normalized surcharge: its one full-lock lift already pays the original contribution, and all other contributions are nonnegative. Any gain must come from the other class. For {32,75} and (p=7), the root-compatible part rises by about 0.6461; the incompatible part falls by about 0.9640. Those numbers use the exact two-bin floor sums below. This explains why adding a prime factor is not simply a density penalty.

For several primes the root/nonroot choices combine independently with multiplicities (1) and (p-1); incompatible primes have multiplicity (p). For two words only pairs with opposite forbidden labels cause conflicts; the replay checks the longest interval with no active conflicting interior pair. If a slope already admits the longest mandatory gap at (s=1), splitting its groups cannot create a deficit. The replay uses this pruning while testing every divisor in a single pass.

## Exact census

A row's normalized value is enclosed by its floor sum divided by (2880\cdot10^{15}) and the same expression with its positive-term count added to the numerator, since (φ(sM)=sφ(M)=2880s). The floor is taken separately per physical lift. All 32 within-cofactor winners and the overall winner are separated by their enclosures.

| Cofactor | Best pair | Positive terms | Floor sum |
|---:|---|---:|---:|
| 1 | 11, 96 | 5652 | 23240047656421038856 |
| 2 | 35, 72 | 5816 | 23954071372470452700 |
| 5 | 26, 81 | 5758 | 23382201985682380224 |
| 7 | 32, 75 | 5594 | 22598464651392124926 |
| 10 | 32, 75 | 5658 | 25048717442590837708 |
| 11 | 32, 75 | 5796 | 23094284779614457300 |
| 13 | 11, 96 | 5758 | 24406776375597463654 |
| 14 | 27, 80 | 5706 | 23235303094945986596 |
| 22 | 32, 75 | 5742 | 23220777461143819940 |
| 26 | 11, 96 | 5920 | 25809677795506674870 |
| 35 | 32, 75 | 5490 | 23163957188641867956 |
| 55 | 32, 75 | 5710 | 24230525844806415502 |
| 65 | 26, 81 | 5740 | 24032067759329047114 |
| 70 | 3, 104 | 5612 | 24289415883659021486 |
| 77 | 8, 99 | 5922 | 23330546350935967960 |
| 91 | 32, 75 | 5778 | 23521481354182539272 |
| 110 | 32, 75 | 5638 | 24145474008866599568 |
| 130 | 26, 81 | 5962 | 26653493890018193902 |
| 143 | 32, 75 | 5980 | 24060290641011191624 |
| 154 | 32, 75 | 5564 | 22641511401176462250 |
| 182 | 32, 75 | 5968 | 25038287358828078476 |
| 286 | 32, 75 | 6080 | 25028611560982832432 |
| 385 | 3, 104 | 5750 | 24594132854356334134 |
| 455 | 26, 81 | 5600 | 23964734886454164314 |
| 715 | 26, 81 | 5788 | 25178896580713043080 |
| 770 | 3, 104 | 5684 | 23831978962790809826 |
| 910 | 3, 104 | 5808 | 26560588046030343646 |
| 1001 | 8, 99 | 6066 | 24005678631835122256 |
| 1430 | 32, 75 | 5916 | 26140769627317391020 |
| 2002 | 32, 75 | 5904 | 24359965697552789678 |
| 5005 | 8, 99 | 6036 | 25613404212613000744 |
| 10010 | 3, 104 | 5882 | 26111040780334545778 |

For {32,75}, the compatible/incompatible numerators at base (s=1) are 20566130314953013804 and 2947752791927743576, and at (s=7) are 22427031624987243580 and 171433026404881346. The raw lift scorer independently agrees with the compressed total at (s=7).

## Three archive draws

- [July lonely-runner free-rider witnesses](https://github.com/eliottcassidy2000/math/blob/ff37ce6f3355d60a839fe7d5fccfb1ed8986c1c9/00-navigation/SESSION-LOG.md): lifting one base witness creates a counted cloud of residues, not extra independent time choices. Here one distinguished lift and its (p-1) alternatives also have unequal roles.
- [October Collatz local carry content](https://github.com/eliottcassidy2000/math/blob/4a7883035673b83149b68c3e833be043996d98b4/05-knowledge/results/collatz_local_prime_power_gates_20261020/LOCAL_CARRY_AND_PRIME_POWER_GATES.md): a prime-power test retains the valuation of the carry, not just its prime support. Here one extra digit distinguishes (pmid k) from (p^2mid k) in incompatible chambers.
- [Projective Krawtchouk shell aliases](https://github.com/eliottcassidy2000/math/blob/cd9feff71332939604bd05a1ba3b3acdff23fa6b/research/krawtchouk-projective-three-degree-shell-classification.md): the coarse read can leave multiple addresses and a marked channel separates them. The mathematical analogue here is the rational slope key followed by a divided carry, not a transfer of the Krawtchouk formulas.

## Replay

```js


function shortest(a,b,H,x0,ps){
 const d=Math.floor((H-b-x0)/a)+1,W=ps.reduce((n,p)=>n*p),N=d*W,ok=new Uint8Array(W);
 const m=(z)=>(z%W+W)%W;for(let r=0;r<W;r++)ok[r]=ps.every(p=>r%p);
 // Solve one parity chart; reversed, negated visits give the twin chart.
 const A=Array.from({length:N},()=>[]),B=Array.from({length:N},()=>[]);
 for(let j=0;j<d;j++)for(let r=0;r<W;r++){
  const x=x0+a*j,e=j%2;if(!ok[m(r-2*x)]||!ok[m(r+2*b*e)]||!ok[m(r+2*x+2*b)])continue;
  for(const k of [j-1,j+1])if(k>=0&&k<d){
   const y=x0+a*k,z=m(r+2*(x+y)+2*b),ee=k%2;
   if(!ok[m(z-2*y)]||!ok[m(z+2*b*ee)]||!ok[m(z+2*y+2*b)])continue;
   const s=j*W+r,t=k*W+z;A[s].push(t);B[t].push(s);
  }
 }
 const order=[],seen=new Uint8Array(N);
 function forest(s){seen[s]=1;for(const u of A[s])if(!seen[u])forest(u);order.push(s);}
 for(let s=0;s<N;s++)if(!seen[s])forest(s);
 const label=new Int32Array(N).fill(-1),comps=[];
 for(let i=order.length-1;i>=0;i--){const s=order[i];if(label[s]>=0)continue;const stack=[s];label[s]=comps.length;for(const u of stack)for(const v of B[u])if(label[v]<0){label[v]=comps.length;stack.push(v);}comps.push(stack);}
 let best=1e9,cert=null,starts=0;const stamp=new Uint32Array(N),dist=new Uint16Array(N),pre=new Int32Array(N),Q=new Int32Array(N);
 for(const C of comps)if(C.length>1)for(const s of C){starts++;
  let qh=0,qt=0;Q[qt++]=s;stamp[s]=starts;dist[s]=0;
  while(qh<qt){const u=Q[qh++],D=dist[u]+1;if(D>=best)break;
   for(const v of A[u])if(label[u]===label[v]){
    if(v===s){best=D;cert=[];let x=u;while(x!==s){cert.push(x);x=pre[x];}cert.push(s);cert.reverse();break;}
    if(stamp[v]!==starts){stamp[v]=starts;dist[v]=D;pre[v]=u;Q[qt++]=v;}
   }
  }
 }
 const j=cert?.map(n=>Math.floor(n/W)),x=j?.map(j=>x0+a*j);
 const gaps=x?.flatMap((y,i)=>j[i]%2?[y+b,y]:[y,y+b]);
 return {A,all:comps,d,W,starts,comps:comps.filter(c=>c.length>1).map(x=>x.length),best:cert?best:null,startsAt:cert?.[0],gaps,advance:gaps?.reduce((s,h)=>s+2*h,0)};
}

const {A,all:components,W}=shortest(15,162,291,9,[7,11,13]);
const C=new Set(components.find(c=>c.length>1)),r=5092,x=u=>9+15*Math.floor(u/W),e=u=>Math.floor(u/W)%2;
const words=[];function go(u,S){for(const t of A[u])if(C.has(t)){if(t===r)words.push(S.slice());else go(t,[...S,t]);}}go(r,[r]);
const marks=words[0].filter(t=>words.every(w=>w.includes(t)));
const blocks=[];
for(let i=0;i<marks.length;i++){
 const choices=new Set;let base=0;
 for(const w of words){
  const l=w.indexOf(marks[i]),h=i+1<marks.length?w.indexOf(marks[i+1]):w.length;
  base=w.slice(0,l).reduce((n,u)=>n+4*x(u)+324,0);choices.add(w.slice(l,h).join(","));
 }
 blocks.push([...choices].map(q=>{let P=base;const O=[P];for(const n of q.split(",").map(Number)){
   O.push(P+2*(x(n)+162*e(n)));P+=4*x(n)+324;O.push(P);
 }return O;}));
}
if(words.length!==108||marks.length!==69||blocks.filter(B=>B.length>1).map(B=>B.length).join()!=="3,3,2,2,3")throw Error("factor");

const O=blocks.reduce((S,B)=>S.flatMap(s=>B.map(x=>Array.from(new Set([...s,...x])))),[[]]);
function gen(m){const all=[],P=[];for(let p=2;p<=180*m+1;p++)if(P.every(q=>p%q)){P.push(p);if(p<17)continue;const R=Array.from({length:p},()=>[]);O.forEach((w,i)=>{const bad=new Uint8Array(p);for(const o of w)bad[(p-o%p)%p]=1;for(let r=0;r<p;r++)if(!bad[r])R[r].push(i);}); const H=R.map((_,r)=>Array.from({length:m},(_,j)=>R[(r+60060*j)%p])).filter(h=>h.every(q=>q.length));if(H.length)all.push({p,H,n:H.reduce((s,h)=>s+h.reduce((z,q)=>z*q.length,1),0)});}return all.sort((a,b)=>a.n-b.n||a.p-b.p);}



const M=10010,PS=[2,5,7,11,13], gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const SW=Array.from({length:32},(_,m)=>PS.reduce((s,p,k)=>s*((m>>k&1)?p:1),1));
const WO=Array.from({length:32},(_,m)=>PS.reduce((s,p,k)=>s*((m>>k&1)?p-1:1),1));
const pairs=[[0,107],[2,105],[3,104],[5,102],[6,101],[8,99],[9,98],[11,96],[24,83],[26,81],[27,80],[29,78],[30,77],[32,75],[33,74],[35,72]];
function audit(a0,a1){
 const S=O[a0].map(o=>o/6),T=O[a1].map(o=>o/6),ts=new Set(T),ss=new Set(S);
 const C=S.filter(o=>ts.has(o)),U=[...S.filter(o=>!ts.has(o)),...T.filter(o=>!ss.has(o))];const mark=S.length-C.length;
 const totals=Array.from({length:32},()=>new Map());
 for(let a=1;a<M;a++)if(gcd(a,M)===1){
  const b=U.map(o=>a*o%M);
  const B=C.map(o=>o===M?M:a*o%M).sort((x,y)=>x-y);
  const G=B.slice(1).map((p,i)=>({lo:B[i],hi:p,P:[]})).sort((a,b)=>(b.hi-b.lo)-(a.hi-a.lo));
  for(let i=0;i<b.length;i++)G.find(g=>g.lo<b[i]&&b[i]<g.hi).P.push(i);for(const x of G)x.P.sort((i,j)=>b[i]-b[j]);
  const d=G[0].hi-G[0].lo,slopes=new Map();
  for(const i of G[0].P)for(const j of G[0].P)if(i<j&&(i<mark)!==(j<mark)){
   let n=b[i]-b[j],e=U[i]-U[j],v=gcd(n,e);if(e<0)v=-v;n/=v;e/=v;slopes.set(n+"/"+e,[n,e]);
  }
  for(const [n,e] of slopes.values()){
   const phase=e*a-n;let H=0;for(let z=0;z<5;z++)if(phase%PS[z]===0)H|=1<<z;
   const A=G.map(g=>{
    const E=Array.from({length:g.P.length},()=>[]);
    for(let j=1;j<g.P.length;j++)for(let i=0;i<j;i++){
     const v=g.P[i],w=g.P[j];if((v<mark)===(w<mark)||e*(b[v]-b[w])!==n*(U[v]-U[w]))continue;
     const k=(U[v]-U[w])/e;let Z=0,R=0;
     for(let z=0;z<5;z++){const p=PS[z],bit=1<<z;if((H&bit)?k%p!==0:k%(p*p)!==0){if(H&bit)R|=bit;else Z|=bit;}}
     E[j].push([i+1,Z,R]);
    }
    return {x:[g.lo,...g.P.map(i=>b[i]),g.hi],E,len:g.hi-g.lo};
   });
   function best(m,r){
    let l=0;
    for(const {x,E,len} of A){
     if(len<=l)break;
     let L=0;
     for(let j=0;j<=E.length;j++){
      if(j)for(const [i,Z,R] of E[j-1])if(!(m&Z)&&!(m&R&~r))L=Math.max(L,i);
      l=Math.max(l,x[j+1]-x[L]);
     }
     if(l===d)break;
    }
    return l;
   }
   const first=best(0,0);if(first===d)continue;
   for(let m=0;m<32;m++){
    const J=m&H,F=SW[m&~H];
    for(let r=J;;r=(r-1)&J){
     const v=m?best(m,r):first;
     if(v<d){const q=d*16384+v,K=totals[m];K.set(q,(K.get(q)??0)+F*WO[J^r]);}
     if(!r)break;
    }
   }
  }
 }
 return totals.map(K=>{let sum=0n,num=0;for(const [q,c] of K){const d=BigInt(Math.floor(q/16384)),g=BigInt(q%16384);sum+=BigInt(c)*(10n**15n*10010n*(d-g)/(d*g));num+=c;}return [a0,a1,num,String(sum)];});
}
const results=pairs.map(([i,j])=>audit(i,j));
const result=SW.map((s,m)=>[s,results.map(r=>r[m]).sort((x,y)=>BigInt(x[3])<BigInt(y[3])?-1:1).slice(0,2)]).sort((a,b)=>a[0]-b[0]);

for (const [s,[a,b]] of result)if(BigInt(a[3])+BigInt(a[2])>=BigInt(b[3]))throw Error("cofactor tie "+s);
const rank=result.slice().sort((x,y)=>BigInt(x[1][0][3])<BigInt(y[1][0][3])?-1:1);
if(rank[0][0]!==7||rank[1][0]!==154||rank[0][1][0].join()!=="32,75,5594,22598464651392124926"||BigInt(rank[0][1][0][3])+5594n>=BigInt(rank[1][1][0][3]))throw Error("global test");
console.log(result);
```
