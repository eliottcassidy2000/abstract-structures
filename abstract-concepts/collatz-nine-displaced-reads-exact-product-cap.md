# Exact minimum product cap for the nine-read displaced repair

For the unchanged T=1373 minus board and its original fourteen reads, the least possible largest product of a nine-read two-error repair is **287593994427270674130**. This independently refines both the [nine-read factor bank](https://github.com/eliottcassidy2000/abstract-structures/blob/84e7c339e1c6fa6b0420a326f3cd2a66fe50446e/abstract-concepts/collatz-displaced-two-error-bank-sharp-nine-repair.md) and the [7611-phase construction](https://github.com/eliottcassidy2000/math/blob/2105faea1ba14316105cb9ce5071135eaccadd3e/research/heraclitus_collatz_nine_displaced_reads_sharp_physical_two_error_20261216.md). The ceiling-phase label is exactly 7611. This minimizes product, not factor side or independent phase cost.

Every nine-read repair must use only words joining exactly two of the first nine twin labels, because their required demand is 18. Projecting to these labels, the nine words must make a multigraph of degree two at every vertex. The replay below scans all quotient-word intervals and searches this degree-two constraint together with the 27 actual pair deficits. At a vertex needing one edge it branches on one incident edge; at a vertex needing two it takes an unordered pair of incident edges, allowing repetition to relax physical distinctness. Memoize the two degree masks and the two pair-demand masks. This exhaustive relaxation excludes every cap below **287593994427270674121**. It is feasible at that threshold, where a new word enters.

The remaining physical obstruction is nine consecutive integers long: the nine products beginning at that threshold are each unsplittable in the square. Recursive Lucas certificates and exhaustive divisor checks establish this. At offset +9 the entering word has the literal factors 17394824655 and 16533308046. The other eight reads of the independent bank are smaller and preserve distance five. This is a sharp finite product census, not a statement about Collatz descent.

```js
const a=[164n,184n,84n,124n,94n,144n,104n,129n,59n,64n];
const v=6144n*1373n+1n,R=2124n*v-895n,N=v*R;
const M=a.map(c=>(c*N-(c*1229n-4n*1227n+6144n)%6144n)/4n);
M.push(...M.map(x=>x+12n));
const base=[[3612,0],[4032,0],[5704,0],[6016,-376],[6136,0],[6192,-387],[7176,0],[7224,0],[7316,0],[7316,-165],[7488,0],[7544,0],[7708,0],[7708,25]].map(([y,d])=>BigInt(y)*N/4n+BigInt(d));
const pairs=[
 [17394824655n,16533308046n],[10424440310n,13092816634n],
 [12705512990n,16493990936n],[11572287599n,15960631465n],
 [15844304676n,12124684534n],[16516891523n,17258834099n],
 [15665436797n,13758627063n],[17875977587n,15828294610n],
 [9791031852n,15560736583n]
];
const add=pairs.map(([x,y])=>{if(x<1n||y<1n||x>R||y>R)throw Error('square');return x*y;});
const all=base.concat(add);
if(new Set(all).size!==23)throw Error('freshness');
const G=Array.from({length:9},()=>[]);
for(const p of add){
 const I=Array.from({length:9},(_,i)=>i).filter(i=>(p/M[i]^p/M[i+10])&1n);
 if(I.length!==2)throw Error('two ports');
 const [i,j]=I;G[i].push(j);G[j].push(i);
}
if(G.some(x=>x.length!==2))throw Error('degree');
const trace=[], seen=new Set();
for(let i=0;i<9;i++)if(!seen.has(i)){
 let u=i,p=-1, L=[];
 while(!seen.has(u)){L.push(u);seen.add(u);const t=G[u].find(j=>j!==p);p=u;u=t;}
 trace.push(L);
}
let d=23,hist={};
for(let i=0;i<20;i++)for(let j=0;j<i;j++){
 const w=all.filter(p=>(p/M[i]^p/M[j])&1n).length;
 d=Math.min(d,w);hist[w]=(hist[w]??0)+1;
}
if(d!==5)throw Error('distance');
if(trace.map(x=>x.join(',')).join(';')!=='0,3,1;2,7,8,4,6,5'||hist[5]!==11)throw Error('witness fingerprint');


const E=[];
for(let i=0;i<20;i++)for(let j=0;j<i;j++){
 const w=base.filter(p=>(p/M[i]^p/M[j])&1n).length;
 if(w<5)E.push([i,j,w]);
}
const sup=(b,E)=>E.reduce((m,[i,j,h],k)=>m|(((b>>i^b>>j)&1)<<k),0);
const size=x=>{let k=0;for(;x;x&=x-1)k++;return k};
const intervals=[];
for(let p=1n;p<=R*R;){
 const b=M.reduce((s,m,i)=>s|(Number(p/m&1n)<<i),0);
 intervals.push({lo:p,b});
 p=M.reduce((next,d)=>{const z=(p/d+1n)*d;return z<next?z:next;},R*R+1n);
}
const full=[];
for(const o of intervals){const old=(o.b^(o.b>>10))&511;if(size(old)===2)full.push({...o,old,m:sup(o.b,E),e:[...Array(9).keys()].filter(i=>old>>i&1)});}
const u0=(1<<E.length)-1,v0=E.reduce((m,e,k)=>m|(e[2]===3?1<<k:0),0);
function opt(cap){
const D=full.filter(o=>o.lo<=cap),memo=new Set(),by=Array.from({length:9},(_,i)=>D.map((o,j)=>o.old>>i&1?j:-1).filter(j=>j>=0));
function go(X,Y,u,v){
if(X===511)return u?null:[];
const key=[X,Y,u,v].join(",");if(memo.has(key))return null;
let A=null,k=-1;
for(let i=0;i<9;i++)if(!(X>>i&1)){
 const L=by[i].filter(j=>!(D[j].old&X));if(!L.length)return null;
 let n=L.length*(Y>>i&1?1:L.length);
 if(A===null||n<A.length*(Y>>k&1?1:A.length)){A=L;k=i;}
}
const one=(j,x,y,u,v)=>{const m=D[j].old, n=D[j].m;return [x|(y&m),y|m,(u&~n)|(v&n),v&~n];};
for(let z=0;z<A.length;z++){
const j=A[z],V=one(j,X,Y,u,v);
if(Y>>k&1){const w=go(...V);if(w)return [j,...w];}
else for(let zz=z;zz<A.length;zz++){const l=A[zz];if(D[l].old&V[0])continue;const w=go(...one(l,...V));if(w)return [j,l,...w];}
}
memo.add(key);return null;
}
const w=go(0,0,u0,v0);return w?.map(j=>D[j])??null;
}

const C=287593994427270674121n;
if(intervals.filter(({lo})=>lo>=C&&lo<C+9n).map(({lo})=>lo).join()!==String(C)||opt(C-1n)||!opt(C)||add.reduce((p,q)=>p>q?p:q)!==C+9n)throw Error('crop');
const factors=[["3","3","11","59","49237115977961081"],["2","7","37","241","15287","150699129937"],["17","19","29","929791","33021283859"],["2","2","3","43","5113","8467","12874333609"],["5","5","5","613","1153","2657","1225147741"],["2","337","13807","15797","1956347381"],["3","89797","1067570907815297"],["2","2","2","2","1409","29082551","438648187"],["7","53","271","397","344371","20922787"]];
const cert={"1074691":["15",["2","3","3","5","11941"]],"1150867":["2",["2","3","3","17","3761"]],"1289711":["11",["2","5","128971"]],"15444941":["2",["2","2","5","7","110321"]],"20922787":["3",["2","3","3","3","3","3","43051"]],"29082551":["7",["2","5","5","7","83093"]],"101276297":["3",["2","2","2","11","1150867"]],"438648187":["2",["2","3","9293","7867"]],"1225147741":["2",["2","2","3","5","19","1074691"]],"1956347381":["3",["2","2","5","13","13","31","18671"]],"49237115977961081":["3",["2","2","2","5","13","61","1552241991739"]],"1552241991739":["3",["2","3","29","6917","1289711"]],"150699129937":["10",["2","2","2","2","3","31","101276297"]],"33021283859":["2",["2","1069","15444941"]],"12874333609":["17",["2","2","2","3","3","191","936179"]],"1067570907815297":["3",["2","2","2","2","2","2","2","23","47","7715446547"]],"7715446547":["2",["2","19","283","717449"]]};
const gcd=(a,b)=>b?gcd(b,a%b):a;
function pow(u,e,m){let z=1n;for(;e;e>>=1n,u=u*u%m)if(e&1n)z=z*u%m;return z;}
function prime(p){
 if(p<1000000n){if(p<2n)return false;for(let d=2n;d*d<=p;d++)if(p%d===0n)return false;return true;}
 if(!cert[p])return false;
 const [a,L]=cert[p],F=L.map(BigInt),w=BigInt(a);
 return F.reduce((q,t)=>q*t,1n)===p-1n&&pow(w,p-1n,p)===1n&&
 F.every(q=>prime(q)&&gcd(pow(w,(p-1n)/q,p)+p-1n,p)===1n);
}
for(let i=0;i<9;i++){
 const k=C+BigInt(i), L=factors[i].map(BigInt),D=[1n];
 if(L.reduce((q,p)=>q*p,1n)!==k||!L.every(prime))throw Error('factor cert');
 for(const p of L)D.push(...D.map(q=>p*q));
 if(D.some(q=>q<=R&&k/q<=R))throw Error('earlier physical point');
}
```
