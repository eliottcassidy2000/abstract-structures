# Exact clustered divided differences need not fit a single scalar bank

The [exact scalar residue-trie program](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dbd774261d2ea942db2f90d49175b090d5dbfffc/sources/project04-clustered-rational-tubes-exact-trie-integer-program.md) computes the exact tube values of one polynomial. For the [interior split-conductor law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c693e9f38f5c9005636982f90c471b4471d51664/sources/project04-split-conductor-clustered-two-bank-budget.md), the seam value is instead the **minimum** of the Gauss valuations of the normalized divided differences. A single scalar seam bank realizes the sharp lower-demand result. It cannot be substituted for the vector seam when prescribing exact losses at the same entry degree.

## Degree-one separation in a rank-three interior conductor

Work over Z₂. Let the conductor depth be 2, the generic branch valuation be 1, and use the branch polynomials
```
Q0=2,    Q1=2+4T,    Q2=2+4(T−2).
```
They agree modulo 4 and their generic seam shift is 1. The anchor is 1 and the two normalized differences are T and T−2, each of degree one. Take depth-two tubes centered at 0, 2, 1, in that order. Their minimum Gauss valuations are (1,1,0). The branch values remain 1 throughout.

No scalar linear polynomial a+bT over Z₂, even allowing nonprimitive polynomials, has these three exact values. For the first tube to have valuation 1 one needs v₂(a)=1, since v₂(4b)≥2. For the second one also needs v₂(a+2b)=1, so b must be even. This forces positive valuation on the third tube, contradicting the zero target. In particular no scalar degree-one seam can reproduce the rank-three data. Even at the first two tubes alone a primitive linear polynomial fails; adding the third tube rules out the nonprimitive constant 2 as well. This does not contradict the result for *at least* the prescribed values or the [scalar padding construction when a fixed minor minimizes](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4f9fba7872d0756d5ee4d05e02fdc6eb73332410/sources/project04-exact-clustered-smith-padding-over-fraction-field.md).

## Exact vector criterion at fixed degree and rank

Fix finitely many rational tubes, finite target values H_i≥0 and a degree cap D. For each subset J of targets, mark it admissible with a primitive flag if the scalar trie admits some degree-≤D polynomial meeting all lower bounds H_i and equality on J, with valuation zero before specializing. Also allow a nonprimitive flag by testing a global factor π^a: subtract a from every target, require equality only where H_i≥a, and replace any negative lower demand by zero. Only a≤max H_i matters for a polynomial attaining some equality. For an empty witness subset it suffices to allow primitive feasibility separately, since a nonprimitive witness-free polynomial can be omitted.

The vector feasibility test is a cover of all targets by at most r−1 admissible marked subsets, including at least one chosen primitive polynomial (possibly with empty subset). Necessity picks one equality witness at each target; sufficiency selects the scalar witnesses and takes their pointwise minimum. Choose Q0=π^m, Q_j=π^m(1+π^(c−δ)S_j) as in the interior law; zero differences can pad the family. Exact Gauss values can exceed c−δ, but the observable Smith shift saturates at zero, so exact tube data and the induced Smith profile must be distinguished. In the example the drops 0 and 1 are both visible.

## Scalarization over an unramified extension; a norm downstairs

For m nonzero polynomials S_j of degree at most D, a finite unramified extension of degree m provides residue-linearly-independent coefficients α_j. For any rational tube over the base, write H=min_j v_G(S_j after substitution). After dividing by π^H, some coefficient tuple is nonzero in the residue field of the base. Hence its α-linear combination is nonzero modulo π. Every coefficient still has valuation ≥H, and one attains H. The linear combination has all the desired exact minima without increasing degree, simultaneously on all base-rational tubes. Conjugates of the coefficients remain linearly independent, so taking the field norm yields a base polynomial of degree ≤mD with tube values mH. Neither claim gives unscaled minima at the original degree over the base. The minimum number of required seam polynomials can be strictly larger than one even though a single one suffices after the extension.

In the example take ζ²+ζ+1=0 in the unramified quadratic extension. The norm of T+ζ(T−2) is T²−2T+4, with exact tube values (2,2,0). On coefficient vectors in F₂² the three tubes require respectively λ₂≠0, λ₁≠0, and λ₁+λ₂≠0, so every base coefficient direction loses somewhere. The obstruction is the named leading-residue tuple, not the tube count alone.

```js
const v=x=>{if(!x)return Infinity;let n=0;while(x%2===0){x/=2;n++;}return n};
const lin=(a,b,c)=>Math.min(v(a+b*c),2+v(b));
const norm=x=>Math.min(v(x*x-2*x+4),2+v(2*x-2),4);
const eval3=f=>[0,2,1].map(f).join();
for(let a=0;a<8;a++)for(let b=0;b<8;b++)
  if(eval3(x=>lin(a,b,x))==="1,1,0")throw Error("scalar");
if(eval3(x=>Math.min(lin(0,1,x),lin(-2,1,x)))!=="1,1,0" ||
   eval3(norm)!=="2,2,0")throw Error("vector or norm");
```

Atlas mechanism: keep the named leading residues before reducing to a valuation. The local extension and norm preserve a specified minimum, with a known scale, not a common adelic bundle or a global absolute-shtuka definition.
