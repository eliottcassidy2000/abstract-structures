# The two smallest sheets determine the first fractional mixed-prime cost

In the bounded-core model for mixed-prime cycle trades, let the finite bank contain at least two primes and let (p<q) be its two smallest. Then its **first nonintegral normalized least padded degree** is exactly
```
p+q+1/2.
```
There is exactly one oriented footprint and its negative, obtained by binary alternating extension in the other directions. There is no prime-separation condition and no restriction on the rest of the bank. A one-prime bank has only integer normalized costs. This concerns exact cycle-trade padding, not the Erdős #600 book-gap problem or a global comparison theorem for shtukas.

Source conventions: [the exact bounded-core norm](https://github.com/eliottcassidy2000/math/blob/2a81371237324e1d6fa82df80b324b6c36b2b44f/research/mixed_prime_collision_finite_quotient_third_threshold_20261214.md) indexes zero-line arrays by exponent tuples in separate prime-free (b)-blocks. We use its divisibility marks: at exponent (ege2) for a sheet (s), entries are divisible by (s^{e-1}). The normalized block cost is (b2^{-t}) times the sum, at each site, of the maximum over directions of the incoming and outgoing absolute prefixes. The [previous fresh-sheet and separated-pair proofs](https://github.com/eliottcassidy2000/math/blob/dd550e1a240bd6adcc95c94b70977b881a98d327/research/mixed_prime_fresh_sheet_invariance_and_separated_first_fraction_20261214.md) give the footprint and the lower-bound strategy in the separated case.

## An improved fresh-sheet bijection

Add a fresh prime (rge3) to a nonempty bank whose least prime is (p_0). The entire oriented spectrum, including counts at every exact rational cost, is preserved below
```
r+min(r,p₀).
```
Take any budget (K) strictly below that endpoint. Since (K<2r), the old (b=r) is the only prime-free block that can disappear, and it can contain only a unit checkerboard up to sign. On the new side, any nonzero high (r)-slice must occur in (b=1) at exponent two, by the slice lower bound. For (k) old axes write its three slices as (A_0,A_1,A_2). Its (r)-axis cost is ((|A_0|_1+|A_2|_1)/2^k).

Now (A_2/r) itself is a legal zero-line array on the old axes **with their divisibility intact**, because (r) is coprime to all old primes. If it used any high old level, its absolute mass divided by (2^k) would be at least (p_0), by the same slice bound applied internally. This would cost at least (r p_0ge2r), impossible. Thus it is binary, and it must be a unit alternating checkerboard up to sign, since two units would cost (2r). Likewise (A_0) has normalized absolute mass (<p_0), so it is binary too, but it may be any integer multiple of the checkerboard within the spare budget. Since (A_1=-A_0-A_2), all old directions now contribute only pointwise absolute weights, and the exact cost really is (|A_0|_1/2^k+r).

Replace the old (b=r) sign by (A_2/r) and the old (b=1) checkerboard coefficient by (A_0); preserve each other block by a binary alternating extension. In the absence of the disappearing block merely extend every block. These two cases invert by inspecting (A_2) and give the claimed full spectrum bijection. The key improvement over a generic support-gap estimate is to apply the high-coordinate bound *within* a slice after dividing its fresh prime.

## The two-axis threshold

Take (K=p+q+1/2<2q). Blocks (bge2) cannot use a high (q)-level. With only one nonbinary axis the divided norm is always integral: the sum of incoming plus outgoing absolute prefixes is twice the sum of absolute outgoing prefixes; the omitted binary axis just doubles the numerator and the normalization. Thus a fractional contribution at this budget comes from (b=1) with a nonzero exponent-two (q)-column. By the internal slice argument this column is, after orienting, (A_2=(q,-q,0,ldots)), **even if the two primes are close**.

A fractional trade must also have a high (p)-entry in (A_0). Its mass cost (|A_0|_1/2) is at least (p), out of a budget of (p+1/2); because the mass cost is integral, it equals (p). The overall cost has denominator at most two, since every sitewise candidate is congruent to that site's weight modulo two and the signed weights sum to zero. No fractional cost below (p+q+1/2) can therefore occur.

At equality (A_0=(x,y,z)), (z=pm p), (x+y=-z), with (x,y) of the same weak sign. Higher (p)-exponents cannot fit (they require (p^2) in this column). Set (a=|x|). Compared with the (q)-direction budget (p+q), the (p)-direction adds (a/2) in column zero, and adds zero in column one if (z=p), or (a/2) if (z=-p); these follow by taking the higher prefix cost at the middle (p)-row. Column two adds nothing. Thus excess (1/2) forces (z=p,x=-1,y=1-p). No other block fits alongside it. The exact footprint is
```
−1       1−q        q
1−p      p+q−1     −q
 p       −p         0
```
and its negative. Lists of costs only count discrepancies at their least realizable degree; any extra common padding is not part of the count.

## Arbitrary banks

For every additional sheet (r>q), (K<r+min(r,p)=r+p), so remove it by the bijection at this same (K). At the first fractional footprint the special high-(r) branch is never used: its inverse would require a nonzero separate old (b=r) block costing (r), with remaining budget less than (p), hence all remaining costs integral. This leaves exactly the binary extension of the displayed footprint and its negative, even in banks that have three-axis quarter costs at larger budgets.

## Finite cross-check and archive analogues

The replay directly enumerates the only potentially nonintegral block for nine prime pairs including (2,3), (3,5), and (17,19), using the elementary row-prefix bound and the left-over column sums. Exact integer padding scores recover two orientations at the asserted cost in each case.

```js
const replay=(p,q)=>{
 const K=p+q+0.5, cap=4*K, h=1+Math.floor(Math.log(K)/Math.log(p)), n=h+1;
 const rows=[];for(let u=-cap/2;u<=cap/2;u++)for(let v=-q*Math.floor(cap/(2*q));v<=cap/2;v+=q)
   if(2*(Math.abs(u)+Math.abs(v))<=cap)rows.push([u,v-u,-v]);
 let answers=[];
 const go=(i,used,cols,A)=>{
   const d=p**Math.max(0,i-1), pool=i===n-1?[cols.map(c=>-c)]:rows;
   for(const row of pool){
     if(row.some((x,j)=>x%(d*(j===2?q:1))))continue;
     const r=2*(Math.abs(row[0])+Math.abs(row[2]));if(used+r>cap)continue;
     const cnext=cols.map((c,j)=>c+row[j]);
     if(i===n-1){
       const B=[...A,row];let cs=[0,0,0],sum=0;
       for(const z of B){let s=0;for(let j=0;j<3;j++){let t=z[j];sum+=Math.max(Math.abs(s)+Math.abs(s+t),Math.abs(cs[j])+Math.abs(cs[j]+t));s+=t;cs[j]+=t;}}
       if(sum<=cap&&sum%4)answers.push([sum,B]);
     }else go(i+1,used+r,cnext,[...A,row]);
   }
 };
 go(0,0,[0,0,0],[]);if(answers.length!==2||answers.some(([c])=>c!==cap))throw [p,q,answers];
 return [p,q,answers];
};
for(const pair of [[2,3],[2,5],[3,5],[3,7],[5,7],[7,11],[11,13],[13,17],[17,19]]) console.log(replay(...pair));
```

- [Derived arc first syzygy](https://github.com/eliottcassidy2000/math/blob/06b7a0fe91556c921576c870a9715716ffe76db2/04-computation/quantum_transfer_s44/derived_arc_curves_first_syzygy_20261018.py): an expected product law can hold exactly below the minimum cost of a genuinely mixed relation; here that threshold is proved rather than conjectured.
- [Thue–Morse contact trades](https://github.com/eliottcassidy2000/math/blob/1dd2092aa2f58e195ac782e3707a20699fcf5e5f/05-knowledge/results/moore57_quadratic_tensors_20261125/THUE-MORSE-TRADE-CUBES.md): alternating cube factors physically cancel on every marked row, as in binary extension; the padding norm detects what extending the footprint alone cannot.
- [Neutral-contact quartic](https://github.com/eliottcassidy2000/math/blob/0bfd8cf2a438baab829a63054a1bbd94e1928886/05-knowledge/results/neutral_contact_flag_interactions_20261117/README.md): independent admissible switches can still interact in the readout. Here the sitewise max, not the separately summed line costs, reads the single half-unit.
