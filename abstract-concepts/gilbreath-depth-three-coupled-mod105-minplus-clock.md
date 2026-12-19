# Strict coupling gain in all 105 depth-three wheel phases

Reuse the increasing-seam reduction in the [15-wheel note](https://github.com/eliottcassidy2000/math/blob/497943c7a3c8d18920387aa82158768edc30b8e8/research/gilbreath-shift-three-mod15-exact-minplus-clock.md). For consecutive marked starts separated by three half-gaps, write the successive anchor heights as a>d≥1, their drop D=a−d, and the two rising differences as P=B−x and Q=P+z. The exact seam condition is x≥0 and x+|z|≤D−1. The half-gaps on that seam are a, a+P, a+P+Q. This is the depth-three chain model with row zero counted and threshold B. The terminal mark is counted.

Let s_W(b) be the asymptotic marks per unit B for the wheel W in residue class b. The joint wheel gives a strictly lower ceiling slope than either projection in **all 105 classes**. Precisely,
```
2/105 ≤ min(s_15(b mod 15), s_21(b mod 21)) − s_105(b) ≤ 13/105.
```
The minimum occurs at b=40,47 and the maximum at b=31,61,91,101. Separate wheels can each extend an optimal path, but those paths need not be the same. All 105 triples also independently replay the [complete 105-wheel census](https://github.com/eliottcassidy2000/math/blob/d71d886f90434f1301e88a9e76b7c90899b21bf5/research/hardy-gilbreath-shift-three-mod105-complete-wheel-periods.md), using a different seam-preparation transform that keeps less memory per threshold.

## Two cyclic distance transforms

Fix the odd squarefree wheel W=105. A state is (p,a mod W) with p and p+2a units; the second check includes the end of the final anchor gap. The middle and destination prime addresses on a seam are p+2(2a+B−x) and p'=p+2(3a+3(B−x)+z). For fixed (p,a) and arrival residue p', minimize c=1+x+|z| subject to the middle address being a unit and z≡s+3x (mod W), with s=(p'−p)/2−3a−3B. It suffices to consider 0≤x<W. Plant cost x at address −3x on the cyclic address space for each allowed x and take the minimum of cost plus undirected cyclic distance to s. A forward and backward scan, each over two laps, gives all these minima at once.

For any destination anchor residue d the cheapest drop is then c+(a−d−c mod W), with the mod expression taken in 0,…,W−1. Choosing a larger c cannot improve it. For the next-step height vector F set
```
X[p'](y) = min_d (F[p',d] + (y−d mod W)).
Fnext[p,a] = min_{p'} (c[p,a,p'] + X[p'](a−c[p,a,p'])).
```
The first line is a single directed cyclic distance transform: update the running value by min(previous+1, F[p',y]), for two laps, and read the second lap. The base is the least positive integer in the anchor residue or infinity at invalid states. There are φ(W)² states; precomputation takes O(Wφ(W)²) operations, and a step takes O(Wφ(W)+φ(W)³), without all state pairs. This develops the [independent two-phase 105-wheel computation](https://github.com/eliottcassidy2000/math/blob/4f7cf8096a6cbac809a880e1e04078a57b45a868/research/gilbreath-shift-three-mod105-two-certified-phases.md) into a full residue classification.

The minimum after k steps is the smallest starting height for k seams. For B≥104, if this minimum is ≤B, backtracking gives positive decreasing anchors, and x+|z|≤D−1 ensures P,Q≥0, P≤B and |P−Q|≤B. There is no need to impose Q≤B. At the final anchor use P,Q in 0,…,104 to choose the next two unit addresses in turn. The terminal comparisons P and |P−Q| are cold, and the final gap can be increased in its residue class to make the terminal depth-three height hot. Thus the ceiling is sharp for this wheel. If the first failing k is at least 1, it equals the maximum number of marks, not the maximum number of seams. This is a wheel theorem, not actual consecutive-prime realization.

## Full residue classification and replay

For each b=B mod 105 below, the three entries are the first repeated normalized vector's preperiod, period, and additive rise. Normalization subtracts the minimum from the entire valid vector. Translation equivariance proves the repetition forever. The asymptotic mark count is (period/rise) B+O(1) along the class.

```text
105-wheel triples in order:
[[11,44,105],[9,53,105],[23,53,105],[20,45,105],[12,49,105],[56,51,105],[35,42,105],[12,49,105],[32,58,105],[47,46,105],[34,45,105],[45,53,105],[14,48,105],[17,54,105],[27,52,105],[44,43,105],[35,51,105],[10,52,105],[51,46,105],[6,50,105],[21,50,105],[12,83,210],[20,50,105],[17,58,105],[7,45,105],[16,45,105],[37,51,105],[14,47,105],[8,53,105],[19,52,105],[29,44,105],[14,50,105],[13,52,105],[10,46,105],[18,50,105],[15,51,105],[17,42,105],[24,49,105],[18,55,105],[22,45,105],[41,47,105],[19,52,105],[23,46,105],[16,57,105],[52,52,105],[8,42,105],[11,51,105],[30,54,105],[17,45,105],[19,50,105],[54,49,105],[9,85,210],[31,50,105],[13,55,105],[15,48,105],[31,45,105],[22,51,105],[16,47,105],[39,54,105],[59,50,105],[17,44,105],[14,50,105],[35,52,105],[53,45,105],[8,51,105],[17,50,105],[29,42,105],[54,49,105],[34,58,105],[22,48,105],[33,45,105],[27,53,105],[22,45,105],[18,51,105],[10,52,105],[32,45,105],[18,52,105],[40,53,105],[20,45,105],[19,50,105],[9,97,210],[21,43,105],[21,51,105],[33,56,105],[15,47,105],[53,44,105],[34,51,105],[23,46,105],[13,53,105],[41,52,105],[5,43,105],[17,50,105],[45,52,105],[12,45,105],[25,48,105],[26,50,105],[35,44,105],[25,49,105],[33,55,105],[21,46,105],[42,45,105],[15,50,105],[14,46,105],[16,55,105],[30,53,105]]
15-wheel triples in order:
[[6,7,15],[4,9,15],[2,8,15],[7,7,15],[1,8,15],[7,8,15],[3,7,15],[3,8,15],[4,9,15],[4,8,15],[4,7,15],[9,9,15],[3,8,15],[1,9,15],[7,8,15]]
21-wheel triples in order:
[[5,12,21],[4,14,21],[9,13,21],[7,12,21],[4,13,21],[7,13,21],[9,12,21],[8,13,21],[9,14,21],[11,11,21],[10,13,21],[32,13,21],[8,12,21],[1,13,21],[18,13,21],[3,12,21],[14,13,21],[5,27,42],[5,23,42],[20,13,21],[6,13,21]]
210 times the joint gain in order:
[10,20,6,8,14,10,14,14,10,18,8,20,16,18,8,12,24,8,6,12,12,15,12,10,22,8,24,18,20,8,10,26,8,6,12,10,14,14,16,22,4,22,20,12,8,14,24,4,8,12,14,13,12,16,16,8,24,18,18,12,10,26,8,8,10,12,14,14,10,16,8,20,20,24,8,8,22,6,8,12,15,12,10,14,18,10,24,20,20,8,12,26,8,8,16,12,10,14,16,20,8,26,20,16,6]
```

Sample ceilings for B=1000,…,1006: 430, 488, 451, 518, 480, 423, 481.

## Archive inputs

* [Tournament heat kernel](https://github.com/eliottcassidy2000/math/blob/0ee5fbc58b56dbe9afd0a73a8ddb4067eb55a11b/04-computation/heat_kernel_exact_s116n.py): the exact Walsh calculation avoids materializing pair kernels. Here two min-plus cyclic transforms avoid the analogous all-state-pairs matrix; the algebras are different.
* [Two-component cubeclass gluing](https://github.com/eliottcassidy2000/math/blob/dc79115e1371a413165442de8b814ab13818ddaf/01-canon/theorems/THM-3818-scaled-inert-cubeclass-support-two-pair-packet.md): keep a common congruence fiber, not separate compatible counts. Here this means 105-wheel states retain one shared path, instead of combining independently optimal 15 and 21 paths.
* [Primitive binary necklaces](https://github.com/eliottcassidy2000/math/blob/73f66e160bc93af05bd1ea77d22e7061e2602a50/05-knowledge/results/lagrange_erdos1209_primitive_layers_binary_necklaces_order_profiles_20261212.md): a scalar can recur before the marked object does. Here full-vector recurrence, not the scalar minimum alone, certifies each period.

```js
function wheel(B,W,K=360){
 const gcd=(a,b)=>b?gcd(b,a%b):a, M=x=>(x%W+W)%W;
 const U=Array.from({length:W},(_,x)=>x).filter(x=>gcd(x,W)===1),H=U.length, inv=(W+1)>>1;
 const P=U.map(p=>Array.from({length:W},(_,a)=>gcd(M(p+2*a),W)===1));
 const COST=[];
 for(let i=0;i<H;i++){let p=U[i];for(let a=0;a<W;a++)if(P[i][a]){
  const A=new Int32Array(W).fill(10000), c=new Int16Array(H);
  for(let x=0;x<W;x++)if(gcd(M(p+2*(2*a+B-x)),W)===1){
   const y=M(-3*x);if(x<A[y])A[y]=x;
  }
  const V=new Int32Array(W);let v=10000;
  for(let n=0;n<2*W;n++){const h=n%W;v=Math.min(v+1,A[h]);if(n>=W)V[h]=v;}
  v=10000;for(let n=2*W-1;n>=0;n--){const h=n%W;v=Math.min(v+1,A[h]);if(n<W)V[h]=Math.min(V[h],v);}
  const ix=new Uint16Array(H);
  let p0=M(p+2*(3*a+3*B));for(let j=0;j<H;j++){c[j]=1+V[M((U[j]-p0)*inv)];ix[j]=M(a-c[j]);}
  COST.push([i,a,c,ix]);
 }}
 let D=P.map(row=>row.map((v,a)=>v?(a||W):1e8)),seen=new Map(),out=[];
 for(let k=0;k<=K;k++){
  let low=Infinity;for(const [i,a] of COST)low=Math.min(low,D[i][a]);out.push(low);
  const key=COST.map(([i,a])=>D[i][a]-low).join();if(seen.has(key)){const [j,d]=seen.get(key);return [j,k-j,low-d,out];}seen.set(key,[k,low]);
  const X=D.map(row=>{const a=new Int32Array(W);let c=1e8;for(let j=0;j<2*W;j++){let h=j%W;c=Math.min(c+1,row[h]);if(j>=W)a[h]=c;}return a;});
  const T=P.map(()=>new Int32Array(W).fill(1e8));
  for(const [i,a,c,ix] of COST){let z=1e8;for(let j=0;j<H;j++)if(c[j]<10000)z=Math.min(z,c[j]+X[j][ix[j]]);T[i][a]=z;}
  D=T;
 }
 return [null,null,null,out];
}
const C = Object.fromEntries([15,21,105].map(w => [w,
 Array.from({length:w},(_,b)=>wheel(b,w).slice(0,3))]));
const num = (w,b) => {
 const [j,p,r]=C[w][b%w];
 if(j===null || (210*p)%r!==0) throw Error("invalid period");
 return 210*p/r;
};
const gain=C[105].map((_,b)=>Math.min(num(15,b),num(21,b))-num(105,b));
console.log(Math.min(...gain),Math.max(...gain)); // 4, 26
console.log(gain.flatMap((x,b)=>x===4?[b]:[])); // 40,47
console.log(gain.flatMap((x,b)=>x===26?[b]:[])); // 31,61,91,101
```
