# Missing bit on a Gilbreath chart: one linear checksum needs eight taps

**Object.** The [cap-14 deepest 58-label chart](https://github.com/eliottcassidy2000/math/blob/f8f11a8a0a881a9be6399adcaabb5c44816fc4f1/research/heraclitus_gilbreath_cap14_mixed_bit_single_erasure_20261214.md): a trusted seven-cell parity block (depth 44, offset 3), 20 doubleton shape fibers, raw taps indexed by 3i+b for bit b of half-gap i. One tapped bit is erased and its address is known before encoding. The earlier exact minimum is six taps for an arbitrary one-bit function. If the surviving samples must enter through **one XOR**, the exact minimum is **eight**, even allowing a different fixed XOR for each erasure.

**Upper certificate, with no graph coloring needed.** Read taps from the two disjoint groups

    A = {4, 166, 80, 51},   B = {3, 165, 169, 104}.

Each group's XOR separates all 20 doubletons. Use A unless it contains the erased tap, then use B. In the cited replay's pair order, their difference columns in hex are (c01eb,e3f,3c0c3,30e8) and (c2000,1014,28,3cfc3). Each quartet XORs to fffff.

**Lower certificate.** Define column C_j∈F₂^20 by the 20 pair differences at tap j. A surviving XOR separates all doubletons iff its columns sum to the all-ones vector. Accordingly a support T works iff each C_e can be dropped from T without losing the all-ones vector from the span. Equivalently, the intersection of all subsets of T with XOR equal to the all-ones vector is empty, provided there is at least one such subset. For each tap e the subsets that omit e are precisely the available check choices after that erasure. This is a column-span problem, not the arbitrary map on distinct visible readings allowed by the nonlinear decoder.

Two full difference supports {3,4}, {165,166} force all four taps, since each pair must still be seen after either individual bit is erased. The property is upward monotone: for an erased new tap use any old check, and for an erased old tap use its old repair. So it suffices to exclude supports of size exactly seven containing those four taps. All 762355 possible triples of additional distinct taps fail. The previously optimal nonlinear six-tap support also fails the linear test. The following literal span replay is appended to the shape enumeration in the cited proof, after its arrays X, E have been formed for n=58.

```js
const want=(1<<20)-1;
const C=X[0].map((_,j)=>E.reduce((s,[a,b],i)=>s|((X[a][j]^X[b][j])<<i),0));
const forced=[3,4,165,166], rest=C.map((_,i)=>i).filter(i=>!forced.includes(i));
function robust(T) {
  const S=new Int32Array(1<<T.length), all=S.length-1;
  let missing=0;
  for (let u=1;u<=all;u++) {
    const bit=u&-u;
    S[u]=S[u^bit]^C[T[31-Math.clz32(bit)]];
    if (S[u]===want) missing|=all^u;
    if(missing===all) return true;
  }
  return false;
}
let ntry=0;
for(let i=0;i<rest.length;i++)for(let j=i+1;j<rest.length;j++)for(let k=j+1;k<rest.length;k++){
  ntry++;
  if(robust([...forced,rest[i],rest[j],rest[k]]))throw Error("seven suffice");
}
if(ntry!==762355||!robust([4,166,80,51,3,165,169,104]))throw Error("certificate failed");
```

**The index is a separate mark.** No single XOR with fixed coefficients on zero-filled erased input works on any support: for a pair with difference only at two compulsory taps there is also an allowed erasure outside those two. Losing either of the two forces both coefficients to be one, but the outside erasure then leaves their sum zero. The disjoint quartet scheme uses the erasure index to select one of two predetermined linear forms. Only one bit is retained.

**Scope.** This is exact for the finite relative-shape census and its trusted parity block. It proves nothing about independent erasures of whole gaps, arbitrary errors in the parity block, actual prime start positions, or the unrestricted Gilbreath wall. For a genuine wall transfer, replace the doubleton full-shape conflict set by exactly the pairs with different live decisions and recompute its column span, rather than borrowing the cost of full reconstruction.
