# The entire cap-30 wall quotient: 112 double fibers and one sharp seam tap

The [128-gap cap-30 family](https://github.com/eliottcassidy2000/math/blob/72961010d0055cf52469acb25fa738f4bbec7f66/research/littlewood-gilbreath-wheel128-exact-wall-alias-and-third-moment.md) has 25 independent adjacent swaps. Its unedited wall has a unique seam and 14 free swaps. That statement about the reference fiber does not extend to every wall.

Over the whole family there are **2,048 distinct seam traces and 1,936 distinct wall traces**. Exactly **112 walls have two possible seams**; the remaining 1,824 have one. In all 112 cases the two seam assignments differ on exactly the parity-changing swaps at zero-based positions **103 and 105**. The two actual seam traces differ at depths **104, 108, 120, 124** and nowhere else. Therefore, given the entire wall, one exact driver tap at any of those four depths reconstructs the seam for every tape. These are the only fixed single taps that work. The underlying parity-neutral edits are not recovered.

## Why the difference is invisible

Once the driver is binary, its possibilities are 2 and 4. At a time when two drivers differ, they give the same next wall value from the same current wall value w precisely when |w−2|=|w−4|, i.e. w=3. Thus for an arbitrary pair of binary continuations with matching early wall, equality of the full wall is equivalent to **every differing driver's time lying at height 3 in one wall**. The condition is necessary and also sufficient by induction. Here all 112 pairs pass this condition on the same four depths. The reference wall is only 1 at depths 120 and 124, which explains why it does not share the ambiguity.

The source verifies a common binary interior cutoff of 34 by enumerating the short local cones, and that the 32 early configurations have driver 2 or 4 there. After cutoff the integer interior updates exactly by XOR and a tap of 1 toggles the seam. Therefore the eight relevant late swaps can be superposed on each of the 32 early cases; parity-neutral late swaps cannot affect either report. By cyclic dyadic nilpotence the interior is zero at row 128. A constant driver 2 or 4 makes the remainder of the wall determined by the finite record, so the census below checks entire infinite traces, not only a plotted prefix.

```js
function census(){
const W=[..."12122122111225515212521112212152521511211122121151525111212221211515252555515252555515255551555515555152525555155255515555155555"].map(Number),N=128,T=34;
let pos=23;const S=[];for(let i=0;i<N;i++){if(i>0&&i+1<N&&W[i]!==W[i+1]&&[5,7,11].every(p=>(pos+W[i+1])%p))S.push(i);pos+=W[i];}
const E=S.filter(i=>i<T), L=S.filter(i=>i>=T&&((W[i]^W[i+1])&1));
function edit(I){let x=W.slice();for(const i of I)[x[i],x[i+1]]=[x[i+1],x[i]];return x;}
function run(h){let a=4,w=1,X=[],A=[];for(let i=0;i<=N+2;i++){X.push(w);A.push(a);w=Math.abs(w-a);a=Math.abs(a-6*h[0]);h=h.map((x,j)=>Math.abs(x-h[(j+1)%N]));}return {X,A};}
const Q=run(W),D=L.map(j=>run(edit([j])).A.map((x,i)=>+(x!==Q.A[i]))), WA=new Map, AW=new Map, prefix=E.map((_,i)=>1<<i);
const tag=(X,M,K,V)=>{if(!M.has(K))M.set(K,new Map);M.get(K).set(X,V);};

for(let m=0;m<1<<E.length;m++){const I=E.filter((_,i)=>m>>i&1),b=run(edit(I));
 for(let n=0;n<1<<L.length;n++){
 const J=[...I,...L.filter((_,i)=>n>>i&1)],A=b.A.map((x,t)=>t<T?x:2+2*(D.reduce((a,R,i)=>a^((n>>i&1)*R[t]),+(x===4))));
 let w=1,X=[];for(const a of A){X.push(w);w=Math.abs(w-a);}
 // w eventually is constant 1 or alternating 1/3, last two values fix the tail.
 let ak=A.join(),wk=X.join();tag(ak,WA,wk,J);tag(wk,AW,ak,J);

 }
}
return {WA,AW};
}
const {WA,AW}=census();
if(WA.size!==1936||AW.size!==2048||[...AW.values()].some(v=>v.size!==1))throw Error("counts");
let two=0;
for(const [w,v] of WA){
 if(v.size===1)continue;
 if(v.size!==2)throw Error("fiber");
 two++;
 const [[a,I],[b,J]]=[...v];
 const delta=[...new Set([...I,...J])].filter(i=>I.includes(i)!==J.includes(i)).sort((x,y)=>x-y);
 const aa=a.split(","),bb=b.split(","),ww=w.split(",");
 const D=aa.flatMap((x,i)=>x===bb[i]?[]:[i]);
 if(delta.join()!=="103,105"||D.join()!=="104,108,120,124"||D.some(i=>ww[i]!=="3"))throw Error("collision");
}
if(two!==112)throw Error("two");
```

Archive transfers: [graceful exchange fibers](https://github.com/eliottcassidy2000/math/blob/3370ddb75f7edc0fddf0ad69e33d9b3f3a63f07a/05-knowledge/results/graceful_fiber_obstructions_20261019.md) suggest classifying *all* fibers rather than trusting a reference fiber. [Marked Fourier response](https://github.com/eliottcassidy2000/math/blob/3370ddb75f7edc0fddf0ad69e33d9b3f3a63f07a/05-knowledge/results/even_graph_response_merge_20261104/exact.py) separates the ordinary report from a named extra coordinate, here the exact seam tap. [Sparse Hopf pairings](https://github.com/eliottcassidy2000/math/blob/3370ddb75f7edc0fddf0ad69e33d9b3f3a63f07a/05-knowledge/results/hopf_rank_two_three_weight_sheet_odd_ring_lefschetz_20261211.md) suggest locating the few degrees where an interaction is possible; here the exact absolute-value identity produces four such addresses for the only collision direction. These are methodological comparisons, not implications. The result is for a synthetic finite-wheel model, not consecutive primes or Gilbreath's conjecture.
