# Twenty-four pinned tapes certify five sharp guard/read frontiers

[Hadamard's startup disjoint groups](https://github.com/eliottcassidy2000/math/blob/068d7c88e3c656a755998fbae00f9a8a8294b837/research/hadamard-gilbreath-absolute-thirty-disjoint-clique-certificate.md) and [Erdős's terminal-only certificate](https://github.com/eliottcassidy2000/math/blob/779f882b54d6e3839d2931826d023f798a7dd144/research/erdos-gilbreath-terminal-19-guards-29-pinned-witnesses.md) use disjoint groups to prove lower bounds without trusting the optimizer. The entire [span-129 guard/read frontier](https://github.com/eliottcassidy2000/abstract-structures/blob/fef195b2f099a2e749e2ec1b402404bb7f896ea9/concepts/marked-path-jet-comparison/gilbreath-three-gap-full-guard-width-frontier.md) admits a smaller proof of this kind: one catalog of **24 exact-span bad tapes** gives all lower bounds, on five menus and all widths 161 through 218, by pairwise disjoint rejection sets. No clique or optimization is needed to *check* the certificate.

The setting is prime 20,831,299 with baseline wheel {3,5,7}. Each witness sums to 129 and ends at the observed third prime. At width 161 we need 11 named composites, 10 global primes, 11 ranked primes, 11 for ranked primes plus absolute exclusions, and 10 for global primes plus absolute exclusions. At width 185, three disjoint tapes already force at least three guards in either hybrid menu. From width 199 through 217 the respective lower bounds are 2 for all five menus; at 218 no extra guard is needed. The cut test uses [Weil's observation that a binary exit diagonal stays binary under any unread binary suffix](https://github.com/eliottcassidy2000/math/blob/8b0114214271e1106387a898f2ed0789f6bc6fbf/research/weil-gilbreath-empty-cut-is-universal-binary-suffix.md). Thus a failing tape at width w also fails the universal test at earlier cuts from 161 onward. A disjoint list at the largest width of each constant-cost interval proves the whole interval. The old edge's binary onset at 161 was independently verified in the cited frontier note.

The catalog is the common piece between the Ferrers span slice, the literal Young staircase exit, and a marked hitting-set dual certificate. Pinning the endpoint does not change these optima: the lower witnesses are all pinned, while the upper banks in the frontier note were checked on the larger capped simplex. Nothing here proves the infinite conjecture.

## Verification, no optimization

Each row in the table contains the largest width to which the listed witnesses apply and the zero-based indices of those witnesses. The same tape can reject different guard labels under different menus; for both hybrid menus the rejection sets include both types of predicates explicitly.

```js
const p=20831299,seq=[];
function prime(x){
 if(x<2||x%2===0)return x===2;
 for(let d=3;d*d<=x;d+=2)if(x%d===0)return false;
 return true;
}
for(let x=p-7000;x<=p+270;x++)if(prime(x))seq.push(x);
const j=seq.indexOf(p),e=[];
for(let i=1;i<=j;i++){
 let h=(seq[i]-seq[i-1])/2;
 for(let k=0;k<e.length;k++){const a=e[k];e[k]=h;h=Math.abs(a-h);}
 e.push(h);
}
const S=(seq[j+3]-p)/2;


const table={"tapes":[[2,115,12],[5,7,117],[6,111,12],[12,5,112],[12,9,108],[12,107,10],[12,108,9],[12,110,7],[12,113,4],[12,114,3],[9,5,115],[9,6,114],[5,117,7],[5,4,120],[125,1,3],[2,7,120],[6,9,114],[5,120,4],[5,121,3],[2,3,124],[6,3,120],[2,117,10],[2,123,4],[5,1,123]],"curves":{"abs":[[162,[0,1,2,3,4,5,6,7,8,9,10]],[167,[0,1,2,3,4,6,7,8,9,10]],[169,[0,1,2,3,4,7,8,9,11]],[170,[0,1,2,3,4,8,9,11]],[172,[0,2,4,8,9,12,11]],[173,[0,2,4,9,12,11]],[177,[0,2,4,13,14]],[179,[15,12,16,14]],[185,[15,18,16]],[217,[19,20]],[218,[]]],"prime":[[162,[0,1,2,3,4,5,6,8,9,7]],[167,[0,1,2,3,4,6,8,9,7]],[169,[0,1,2,3,4,8,9,7]],[170,[0,1,2,3,4,8,9]],[172,[0,2,4,8,9,12]],[177,[0,2,4,14,12]],[179,[21,16,14,12]],[185,[22,18,16]],[217,[19,20]],[218,[]]],"rank":[[162,[0,1,2,3,4,5,6,8,9,7,10]],[167,[0,1,2,3,4,6,8,9,7,10]],[169,[0,1,2,3,4,8,9,7,11]],[170,[0,1,2,3,4,8,9,11]],[172,[0,2,4,8,9,23,11]],[173,[0,2,4,9,23,11]],[177,[0,2,4,23,14]],[179,[19,23,16,14]],[198,[19,23,20]],[217,[19,20]],[218,[]]],"hybridRank":[[162,[0,1,2,3,4,5,6,8,9,7,10]],[167,[0,1,2,3,4,6,8,9,7,10]],[169,[0,1,2,3,4,8,9,7,11]],[170,[0,1,2,3,4,8,9,11]],[172,[0,2,4,8,9,12,11]],[173,[0,2,4,9,17,11]],[177,[0,2,4,14,12]],[179,[21,16,14,12]],[185,[22,18,16]],[217,[19,20]],[218,[]]],"hybridPrime":[[162,[0,1,2,3,4,5,6,8,9,7]],[167,[0,1,2,3,4,6,8,9,7]],[169,[0,1,2,3,4,8,9,7]],[170,[0,1,2,3,4,8,9]],[172,[0,2,4,8,9,12]],[177,[0,2,4,14,12]],[179,[21,16,14,12]],[185,[22,18,16]],[217,[19,20]],[218,[]]]}};
const P0=p;
function factors(n){
 let q=[],x=n;
 for(let d=3;d*d<=x;d+=2)if(x%d===0){q.push(d);while(x%d===0)x/=d;}
 if(x>1&&x!==n)q.push(x);return q;
}
function masks(t){
 let x=P0;const M=t.map(g=>{x+=2*g;return [x,factors(x)]});
 if(M.some(([n,d])=>d.some(q=>[3,5,7].includes(q))))throw Error("baseline");
 const abs=M.flatMap(([n,d])=>d.length?["N"+n]:[]);
 const prime=[...new Set(M.flatMap(([n,d])=>d.map(q=>"P"+q)))];
 const rank=M.flatMap(([n,d],j)=>d.map(q=>q+":"+(j+1)));
 return {abs,prime,rank,hybridRank:[...rank,...abs],hybridPrime:[...prime,...abs]};
}
function fails(t,w){
 let [x,y,z]=t;
 for(let i=0;i<w;i++)[x,y,z]=[Math.abs(x-e[i]),Math.abs(y-x),Math.abs(z-y)];
 return Math.max(x,Math.abs(x-y),Math.abs(Math.abs(x-y)-Math.abs(y-z)))>1;
}
const W={abs:[218,218,186,180,178,174,173,171,170,168,163,161],
 prime:[218,218,186,180,178,173,171,170,168,163,161],
 rank:[218,218,199,180,178,174,173,171,170,168,163,161]};
W.hybridRank=W.abs;W.hybridPrime=W.prime;
for(const [kind,rows] of Object.entries(table.curves)){
 let lo=161;
 for(const [hi,ids] of rows){
   let seen=new Set();
   for(const i of ids){
     const t=table.tapes[i],labs=masks(t)[kind];
     if(t.reduce((a,b)=>a+b)!==129||!fails(t,hi)||!labs.length||labs.some(j=>seen.has(j)))
       throw Error([kind,hi,i]);
     for(const j of labs)seen.add(j);
   }
   for(let w=lo;w<=hi;w++)if(W[kind].findIndex(z=>z<=w)!==ids.length)throw Error([kind,w]);
   lo=hi+1;
 }
 if(lo!==219)throw Error("coverage");
}
console.log("24 pinned tapes, all five sharp lower curves");
```
