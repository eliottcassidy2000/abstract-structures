# Rank-one seam: sharp failure counts in the bordered-field probe bank

[Littlewood's seven-probe rank-four construction](https://github.com/eliottcassidy2000/math/blob/398a2fc0cf76de228d5fa047d04d3b7c00e569e6/research/littlewood-tower-seven-uniform-probes-bank-rank-four.md) uses a bordered multiplication bank A(v) over F_64. This works at rank four, but **no choice of rank-one seam can make that same bank work at rank five or six**. At rank five at least four of the 31 nonzero bank vectors fail the seam-one test, uniformly over all 63 hyperplanes and all 16,129 nonzero seam choices. At rank six at least sixteen of 63 fail. Both minima are attained. This does not rule out seven probes outside this family.

The binary determinant lemma gives det(A(v)+z f)=1+f(A(v)^(-1)z). For v nonzero the inverse exists by the Schur complement in the cited construction. Encode the field in the polynomial basis modulo t^6+t+1, and concatenate its six bits with the border bit. At rank six the minimum is attained at z=1,f=32 (the binary dot functional); at rank five use the same z,f and the hyperplane with normal mask 26. The following independent self-contained replay verifies the inverse against the original matrix and checks all cases (execute in JavaScript):

```js
(() => {
const mul=(a,b)=>{let r=0;while(b){if(b&1)r^=a;b>>=1;a<<=1;if(a&64)a^=67;}return r};
const pw=(a,n)=>{let r=1;for(;n;n>>=1,a=mul(a,a))if(n&1)r=mul(r,a);return r};
const tr=a=>{let x=0;for(let i=0;i<6;i++,a=mul(a,a))x^=a;return x};
const parity=i=>{let b=0;for(;i;i&=i-1)b^=1;return b;};
const inv=[];
for(let v=1;v<64;v++){
  const vi=pw(v,62), b=pw(v,32); if(mul(v,vi)!==1)throw Error("not a field");
  inv[v]=[];
  for(let z=1;z<128;z++){
    const y=mul(vi,z&63), l=(z>>6)^tr(mul(32,mul(b,y)));
    const x=y^(l?mul(vi,b):0);
    if(((mul(v,x)^(l?b:0))+(tr(mul(32,mul(b,x)))<<6))!==z)throw Error("bad inverse");
    inv[v][z]=x+(l<<6);
  }
}
let full=[64],hyp=[64];
for(let z=1;z<128;z++)for(let f=1;f<128;f++){
  const bad=[];for(let v=1;v<64;v++)if(parity(inv[v][z]&f))bad.push(v);
  if(bad.length<full[0])full=[bad.length,z,f];
  for(let n=1;n<64;n++){
    let k=0;for(const v of bad)if(!parity(v&n))k++;
    if(k<hyp[0])hyp=[k,z,f,n];
  }
}
return {full,hyp};})();
// {full:[16,1,32], hyp:[4,1,32,26]}
```

## Structural no-go for a linear null partner

Use arbitrary A(v), linear in v, and choose bases with the rank-one seam in a corner. Its complementary (6×6) block B(v) must have determinant zero whenever the marked bank works at v: the determinant change is this complementary minor. Suppose the design provides a linear parameter map L such that L(v) is a nonzero null vector of B(v) for every v≠0. The corresponding kernel candidate (L(v),0) can only be separated from zero by the bordering row. Its measured bit is then a Boolean polynomial q(v) of degree at most two, vanishing at zero. For invertibility q(v) must be one. A nonzero degree-at-most-two polynomial on m bits has weight at least 2^(m-2): write p=p0+x_m p1 and induct, using that every one of p1 forces one of p0 and p0+p1 to be one; the independent-last-bit case doubles the smaller weight. Apply this to 1+q. At least 2^(m-2)-1 nonzero v make A(v) singular. In particular this blocks rank five and six designs with a linear null partner, including the obvious diagonal-zero cross product v x²+v²x when L is identity. This is a second, separate no-go, not a characterization of all possible banks.

## Three independent archive connections
- [Golden frieze cuts](https://github.com/eliottcassidy2000/math/blob/7fb518380d3fa6385e71b935e97d7408f59408de/05-knowledge/results/signed_frieze_cut_necklaces_20261206/README.md): the ranked cut and its rotation class are distinct; likewise a rank-four bank cannot be extrapolated from an unmarked invertible family without retaining the seam.
- [Chowla parity and its square exceptions](https://github.com/eliottcassidy2000/math/blob/a5a94232e75d8a07123dfadb2c7fc90109b50b0c/05-knowledge/results/ogg_triangular_chowla_20260927.md): an exact exceptional set is more informative than averaged successful cases; here failure means a specified inverse vector lies off the named hyperplane.
- [Palindromic tiling defect](https://github.com/eliottcassidy2000/math/blob/375e1df7071c6e41c8be7dd0b218616d12a47d7e/04-computation/palindromic_landscape_n5.py): measure distance to structural success rather than only yes/no. The four and sixteen failures above are exact distance measures for this particular seam-extension family.
