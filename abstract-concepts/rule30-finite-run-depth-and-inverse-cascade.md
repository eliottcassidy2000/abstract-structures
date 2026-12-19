# Rule 30: exact run-depth exclusions for finite rows

The [linear source normal form](https://github.com/eliottcassidy2000/abstract-structures/blob/104bdbd76cd7125d3e0a7c7acca5576f9f299cdb/abstract-concepts/rule30-nonlinear-source-linear-normal-form.md) leaves genuinely nonlinear constraints as the next option. Count occurrences of the Rule 90 split source `u_i(1+u_(i+1))` without reducing their number modulo two. Each marks the end of a one-run. For any nonzero finite input with zero exterior:

* After two Rule 30 steps there are at least two one-runs.
* After four steps there are at least three. **Every two-run row with a three-step finite ancestor** is, up to translation, `11 0 1^(6j+4)` for j≥0. No two-run row has a four-step finite ancestor.
* After eight steps there are at least four runs; after eleven at least five; after thirteen at least six. These and the individual depth minima through 14 are exact for arbitrary finite nonzero input rows, by the finite-state proof below, with no cap on input or output width.

The single-impulse orbit therefore has exactly one run only at times 0 and 1, and exactly two only at times 2 and 3. These facts do not determine the center bit or solve a Rule 30 prize.

## Direct run law

Let the k one-runs have lengths b₁,…,bₖ and the groups of zeros separating them lengths a₁,…,a_(k−1). Set aₖ=∞ for this formula. The next number of one-runs is exactly

    k+1 + #{j<k : a_j≥3} − #{j≤k : b_j=1 and a_j≥2}.

At the first 01 rise, the output starts with a pair of ones. In the next gap, index positions from the preceding last one at i. If a=1, the next pulse is just i+2. If a=2, the new ones are i+1,i+2,i+3. If a≥3, there is a singleton i+1 and the separated pair i+a,i+a+1. The last trailing zero side contributes a singleton. Pulses merge across the end of an old one-run precisely when b=1 and the next zero group has length at least two. These cases give the formula by the local rule. It was checked on all 32,768 translation-normalized nonzero input words of width at most 16.

A single output run is possible exactly when all input runs are singletons and every internal gap has length two. Its length is then 3k. Such a comb cannot have a finite predecessor, as follows from the inverse test.

## Inverse cascade, no width bound

Read the target right-to-left. To invert one step, if (x_i,x_(i+1))=(a,b) are known, the rule `y_i = x_(i−1) XOR (x_i OR x_(i+1))` gives the emitted bit `w=y_i XOR (a OR b)` and the new register (w,a). Start at (0,0) to the right of the finite target. With input 0, the register 00 stays zero and every other register eventually sticks at 11. Consequently a finite predecessor exists exactly when the register returns to 00 at the left end. Feeding a nonzero spacing-three comb reaches 10 after its first rightmost one, then 01 after its next one (if any), and stays at 01 after subsequent ones separated by two zeros. None of those end states is 00.

Cascade d copies, feeding each emitted bit into the next. The one-site shift per layer merely changes that layer's coordinate origin. The target has a finite d-step ancestor iff every register is zero at the end. This follows inductively: once a shallower layer ends in 00 it emits only zeros farther left, so the same finite-left test applies to the next layer. The forward finite-width growth is two per step, but the proof never uses a trial width.

For two runs, scan `1^b 0^g 1^a`. Enumerate full unary orbits for each of these three blocks, stopping exactly at state repetition. For depth three there are 31 possible post-gap positions counted with their right-run class and 11 distinct states there. Only a=2,g=1,b=4 modulo 6, b≥4, ends in zero. At depth four there are 53 post-gap positions and 17 states; none ends in zero. For k runs, close a set of states under one or more reads of 1, then if necessary under one or more reads of 0, and alternate. This computes minima for *all widths* because the state machine is finite and each closure checks until there is no new state.

Exact minimum runs at depths 1 through 14:

    1 2 2 3 3 3 3 4 4 4 5 5 6 6

The tempting rule `1+floor(log₂ depth)` is already false at depth 11. The initial plateau lengths are not evidence that the stationary center is aperiodic. A useful next structural question is whether the minimum over all finite inputs tends to infinity with depth, and what replaces the failed dyadic law. This is a nonlinear support constraint; the universal linear normal form above does not preclude it.

## Exact replay

States are encoded with two bits per inverse level (up to depth 14 here). The first check classifies the two-run language at depths 1–4. The second computes the minima by complete state closure.

```js
function wire(s,e,r){
 let t=0;for(let i=0;i<r;i++){
  const x=(s>>(2*i))&1,y=(s>>(2*i+1))&1,w=e^(x|y);
  t|=(w+2*x)<<(2*i);e=w;
 }return t;
}
function orbit(s,e,r){
 const ys=[],seen=new Map();
 for(let n=1;;n++){
  s=wire(s,e,r);
  if(seen.has(s))return {ys,pre:seen.get(s)-1,per:n-seen.get(s)};
  ys.push(s);seen.set(s,n);
 }
}
function classify(r){
 const B=orbit(0,1,r), rows=[];let pairs=0,seenA=new Set();
 for(let b=0;b<B.ys.length;b++){const G=orbit(B.ys[b],0,r);
  for(let g=0;g<G.ys.length;g++){
   const A=orbit(G.ys[g],1,r);seenA.add(G.ys[g]);pairs++;
   for(let a=0;a<A.ys.length;a++)if(A.ys[a]===0)
    rows.push({a:[a+1,a>=A.pre?A.per:0],g:[g+1,g>=G.pre?G.per:0],b:[b+1,b>=B.pre?B.per:0]});
  }
 }
 return {start:B,pairs,distinctStarts:seenA.size,rows};
}
console.log([1,2,3,4].map(classify));
```

```js
function wire(s,e,r){
 let t=0;for(let i=0;i<r;i++){
  const x=(s>>(2*i))&1,y=(s>>(2*i+1))&1,w=e^(x|y);
  t|=(w+2*x)<<(2*i);e=w;
 }return t;
}
function plus(start,e,r){
  const seen=new Set(),stack=[];
  function add(x){if(!seen.has(x)){seen.add(x);stack.push(x);}}
  for(const x of start)add(wire(x,e,r));
  for(let j=0;j<stack.length;j++)add(wire(stack[j],e,r));
  return seen;
}
for(let r=1;r<=14;r++){
 let s=new Set([0]),out=[];
 for(let k=1;k<=11;k++){
  s=plus(s,1,r);out.push([s.size,s.has(0)]);
  if(s.has(0)||s.size>1000000)break;
  s=plus(s,0,r);
 }
 console.log(r,out);
}
```
