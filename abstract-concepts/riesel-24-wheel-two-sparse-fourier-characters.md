# Two sparse characters see the 241 hole

Gauss's [period-24 signed test](https://github.com/eliottcassidy2000/math/blob/39069f92aa32c3dea310cec7fe2a60faa5058ece/research/gauss-riesel-wheel-seven-positive-frobenius-moment-controls.md) showed that seven consecutive characters miss the hole created by deleting 241, and eight see it. **Among arbitrary character subsets, two suffice and are necessary.** The successful unordered pairs are precisely the 24 pairs separated by ±8 modulo 24. The result is unchanged by the reciprocal obstinate transfer, i.e. exponent reflection, or by phase rotation.

Use the normal form in that note: unit masses at S={0,3,6,9,12,18,19,21}, and −1 at h=23. For z=e^(2πi/24) write m_d=Σ_(r in S) z^(dr) − z^(dh). A one-character quadratic test has value m_0=7. For a pair at spacing d, the quadratic form is the two-by-two Hermitian matrix with diagonal 7 and off-diagonal m_d and its conjugate. It detects the hole iff |m_d|²>49. For d=1,…,12 the exact squared moduli are:

    0, 4, 9, 4, 0, 1, 0, 52, 9, 4, 0, 1.

Conjugation gives the other spacings. At d=8 the projection of the positive mass to the three residue classes mod 3 is (7,1,0), and the negative mass is in class 2. The determinant with −λ in place of −1 is 21−24λ. Thus these two characters detect exactly when λ>7/8. No other pair detects at a smaller λ: at zero and at one their forms are positive semidefinite, and the intervening forms are affine combinations. For any positive weight, three characters {0,8,16} isolate the missing mod-3 class exactly.

The magnitude 52 is not a failure of all low-rank tests; it is a failure of consecutive mode choice. This refines the earlier one-sided covering calculation, not the elliptic RH preprint's global height comparison. Likewise an abstract tower must retain the named mod-3 quotient to identify the test; abstract group orders alone do not determine a signed measure. The [period-24 marked tower comparison](https://github.com/eliottcassidy2000/math/blob/498318ddf6a7dff92a27a91e6f9360ce73728c8c/research/cauchy-riesel-obstinate-marked-affine-normalizer-tower.md) distinguishes marked normalizers from the abstract tower.

## Exact replay

```js
const S=[0,3,6,9,12,18,19,21,23], w=j=>j===23?-1:1;
const K=Array.from({length:24},(_,j)=>{
  let p=Array(j+1).fill(0); p[j]=1;
  for(let k=j;k>=8;k--){p[k-4]+=p[k];p[k-8]-=p[k];}
  return Array.from({length:8},(_,i)=>p[i]??0);
});
const M=Array.from({length:13},(_,d)=>{
  let a=Array(8).fill(0);
  for(const x of S)for(const y of S){
    const b=K[((d*(x-y))%24+24)%24];
    a=a.map((v,i)=>v+w(x)*w(y)*b[i]);
  }
  if(a.slice(1).some(Boolean))throw Error(String(a));
  return a[0];
});
if(M.join()!=="49,0,4,9,4,0,1,0,52,9,4,0,1")throw Error(String(M));
```

## Crosswalks

- [De Bruijn tape mesh](https://github.com/eliottcassidy2000/math/blob/28811c86e56ac22849fa5a538f3623dc6efa503d/research/euler-gilbreath-finite-tape-debruijn-mesh.md): test occupation in a deliberate cyclic order; here a deliberate nonconsecutive sample finds the missing class.
- [Short-arc homology](https://github.com/eliottcassidy2000/math/blob/56bb228a68bb4d677685427f65c2b47f2666ccdd/research/erdos-project11-interdyadic-short-arc-homology.md): a coarsely sampled size filtration misses a specific intermediate class; the period-3 quotient names the order where this signal lives.
- [Marked Frobenius stopping times](https://github.com/eliottcassidy2000/math/blob/49bcc074594193571d4bef575638be24097c541e/research/frobenius-hull-stopping-time-stability-under-marked-edits.md): preserving a final hull does not preserve its named entry times, just as preserving the number of readings does not preserve their ability to detect a hole.
