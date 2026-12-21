# One composite read across the two overlapping Gilbreath panels

[Earlier prime-only budget](https://github.com/eliottcassidy2000/abstract-structures/blob/ce3eff96fc6cc5531a1b14325806c647caaf986b/abstract-concepts/gilbreath-ten-mixed-reads-sharp-prime-cutoff.md): in the 100-panel test there are ten ambiguous panels after all unanchored wheels, and the overlapping pair needs two prime reads. Count physical locations instead, allowing a composite-modulus read at a site.

**Exactly nine physical sites suffice, and nine are necessary.** Use one mod-3 read in each of the eight isolated panels. For the overlapping pair the unique smallest modulus for a single common site is **24769 = 17·31·47**, at **435679**. This replaces the two reads at 435679 mod 19 and 435733 mod 31. It saves a physical location, not precision: a unit residue modulo 24769 has 22080 possibilities, requiring 15 fixed bits, versus 10 fixed bits for the explicit two-prime pair.

## Proof
A read at common site i specifies the candidate start phase S_i−A_i modulo m, for a tape with offsets A_j. A prime q dividing m rejects that tape iff q divides one of S_i−A_i+A_j. This rejection condition depends only on the prime q, not on its power in m. If none of the anchored primes rejects, all other prime phases can still be chosen by admissibility and glued by CRT. Thus at a fixed site the task is a weighted set cover: a prime covers its rejected tape classes and the product of chosen primes is the modulus to minimize. A missing prime cannot help by contributing a larger exponent.

For each common site, the replay computes all effective prime factors of the shifted candidate sites, then branches on an uncovered tape and tries every prime that rejects it. After a solution is found, only branches already exceeding its prime product are pruned. Primes at least 185543 are unnecessary to enumerate because any modulus containing one already exceeds the displayed optimum. The eight isolated panels have disjoint sites and do not meet the overlap; every one of the nine disjoint blocks needs at least one read. These facts give both sharpness claims within the finite certificate model.

The precision/location trade follows the atlas separation between exact recovery under coarse observations, additional information, and the cost of reading it. No claim is made that this proves a prime recurrence or the general conjecture.

## Replay
Use the [wheel replay](https://github.com/eliottcassidy2000/abstract-structures/blob/cddc82af41df3d90f5a4efa8be0ed2d84247a434/abstract-concepts/gilbreath-wheel-optimum-and-admissible-opposite-apex-tapes.md) through the end of function wheel, then append:

```js

const tr=primes.filter(p=>p<=1500), top=185543;
const f=n=>{let F=[];for(const q of tr){if(q*q>n)break;if(n%q===0){F.push(q);while(n%q===0)n/=q;}}if(n>1&&n<top)F.push(n);return F;};
const rows=[], saved=[];
for(const [d,p,S] of out){
 const tar=apex(S.slice(1).map((v,i)=>(v-S[i])/2)),comps=new Map();
 wheel(S,1155,false,(t,k)=>{if(k!==tar)comps.set(t.join(),t.slice());});
 const bad=[];
 for(const t of comps.values()){const O=[0];for(const x of t)O.push(O.at(-1)+2*x);
 if([13,17,19,23,29,31,37,41,43].some(q=>new Set(O.map(x=>x%q)).size===q))continue;
 bad.push(O);}
 if(!bad.length)continue;
 const m=new Map();for(let i=0;i<S.length;i++){
  const tmp=new Map();for(let j=0;j<bad.length;j++){
   const O=bad[j],b=S[i]-O[i], F=new Set(O.flatMap(x=>f(b+x)));
   for(const q of F)tmp.set(q,(tmp.get(q)??0n)|(1n<<BigInt(j)));
  }
  m.set(S[i],tmp);
 }
 rows.push([p,bad.length,S,m,bad]);
}

const A=rows.find(x=>x[0]===435817),B2=rows.find(x=>x[0]===435859),N2=A[1]+B2[1],mask=(1n<<BigInt(N2))-1n;
let best=null,sols=[],missing=[];
for(const i of A[2])if(B2[3].has(i)){
 const U=A[3].get(i),V=B2[3].get(i),L=[...new Set([...U.keys(),...V.keys()])].sort((a,b)=>a-b).map(q=>[BigInt(q),(U.get(q)??0n)|((V.get(q)??0n)<<BigInt(A[1]))]);
 const coverage=L.reduce((s,[q,b])=>s|b,0n);
 if(coverage!==mask){missing.push([i,N2-coverage.toString(2).replace(/0/g,"").length]);continue;}
 const eps=Array.from({length:N2},(_,j)=>1n<<BigInt(j)).map(b=>L.filter(([q,m])=>b&m));
 let loc=null, charts=new Map();
 function go(z,prod,chosen){
  if(best!==null&&prod>best)return;
  if(z===mask){const k=chosen.slice().sort((a,b)=>Number(a-b)).join();if(loc===null||prod<loc){loc=prod;charts.clear()}if(prod===loc)charts.set(k,[i,String(prod),k]);if(best===null||prod<best){best=prod;sols=[];}return;}
  let opts=null;for(let j=0;j<N2;j++)if(!(z&(1n<<BigInt(j)))){const C=eps[j].filter(([q,m])=>best===null||q*prod<=best);if(!C.length)return;if(opts===null||C.length<opts.length)opts=C;}
  for(const [q,m] of opts)go(z|m,prod*q,[...chosen,q]);
 }
 go(0n,1n,[]);if(loc===best)sols.push(...charts.values());
}
if(best!==24769n||sols.length!==1||String(sols[0])!=="435679,24769,17,31,47")throw Error("cutoff");
```
