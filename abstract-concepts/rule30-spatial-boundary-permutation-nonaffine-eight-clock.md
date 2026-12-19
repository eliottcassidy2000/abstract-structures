# An odd factor in the eight-phase Rule 30 seam permutation

[Rowland's left-diagonal periodicity](https://www.complex-systems.com/abstracts/v16_i03_a04/) supplies the background. The [spatial transfer already used in the folded-tournament work](https://app.slack.com/archives/C0CR5PHT4LR/p1796968230229459) provides a finite seam model. This note concerns that model on all periodic words, not the physical single-seed center or the actual choice at a zero left diagonal.

Use time-phase words in F₂^P with forward shift (Rw)_t=w_(t+1), and write the Rule 30 left-register equation Rw = u XOR (v OR w) for three consecutive spatial words. For v≠0 any bit v_t=1 resets the old w_t, determining w_(t+1); then sweep the cyclic time word. Conversely u is always uniquely read from (v,w). Hence the spatial steps form a partial bijection from pairs with second word nonzero to pairs with first word nonzero. Starting at (0,z) for z≠0 must reach a unique (u,0): a finite path from a vertex without predecessor cannot enter a cycle. Define Γ_P(z)=u and Γ_P(0)=0. Γ_P is a permutation and commutes with phase rotation. If d|P, repetition of a d-word commutes with both the steps and the first zero encounter; Γ_P restricts to Γ_d on these words.

The complete exact cycle counts (length: multiplicity, counting zero) are:

| P | cycles |
|---|---|
| 1 | 1:2 |
| 2 | 1:4 |
| 4 | 1:8, 2:4 |
| 8 | 1:16, 2:4, 8:1, 56:4 |

Thus Γ_8 has order 56. No rotation-equivariant change of labels can turn it into a rotation-equivariant affine map of these eight bits. Indeed the linear part of any affine map commuting with rotation is circulant: the image of one coordinate vector determines all its translates. Over F₂ its unit ring is F₂[X]/((X+1)^8), so an invertible part has form I+N with N^8=0. Its eighth power is identity. The affine translation can at most double the order, so no such map can have a factor 7. This obstruction extends to all P divisible by 8, by restriction to the points fixed by R^8, which any rotation-equivariant change of labels preserves. It is not a claim about non-equivariant encodings or Rule 30 center-column complexity.

A direct replay, solving each step by enumerating the output word and using the unique backward expression:

```js
function cycleHistogram(P) {
  const n=1<<P, R=w=>(w>>>1)|((w&1)<<(P-1));
  const next=Array.from({length:n},()=>new Int16Array(n).fill(-1));
  for(let v=1;v<n;v++) for(let w=0;w<n;w++){
    const u=R(w)^(v|w);
    if(next[v][u]!==-1) throw Error("not unique");
    next[v][u]=w;
  }
  const G=new Int16Array(n);
  for(let z=1;z<n;z++){
    let u=0,v=z,j=0;
    while(v){
      const w=next[v][u];
      if(w<0 || ++j>n*n) throw Error("not a path");
      [u,v]=[v,w];
    }
    G[z]=u;
  }
  if(new Set(G).size!==n) throw Error("not a permutation");
  const H={},seen=new Set();
  for(let z=0;z<n;z++) if(!seen.has(z)){
    let u=z,d=0;
    do{seen.add(u);u=G[u];d++;}while(u!==z);
    H[d]=(H[d]||0)+1;
  }
  return H;
}
```

Independent replay by resetting at a one bit and sweeping time gave matching counts. At P=8 the orbit of the singleton phase has prefix 1,249,232,88,141 in least-significant-bit-first encoding and returns after 56 seams.
