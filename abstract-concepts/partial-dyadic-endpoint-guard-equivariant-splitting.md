# The endpoint trace guard splits equivariantly exactly for even radicands

Take the [partial binary scaled guard](https://github.com/eliottcassidy2000/math/blob/39b0631c6bdc8aa7cb6a87f70b5b872411b74bb5/research/hodge-mumford-partial-binary-scaled-trace-guard-six-type-law.md) at its largest thickness s=2e+1, e≥2. Let E=Z₂[t], t²=d, and G=(Z₂×E)×/(1+J), J=2^e ker(Tr/3)+2^s Z₂. The rational subgroup R consists of classes of (x,1), with R ≅ (Z/2^s)×. Projection onto the quadratic unit mod 2^e gives an exact sequence R→G→(E/2^eE)× with R embedded. The quadratic conjugation σ is trivial on R.

## An explicit retraction for every d

Write L(B+Ct)=B+dC. The logarithm of a quadratic unit lies in E: its fourth power lies in 1+4E, and divide the convergent logarithm by four. Then
[
 (x,y)\longmapsto x N_E(y)\,5^{2^{e-2}L(\log y)} \pmod {2^{2e+1}}
]
is a homomorphism restricting to the identity on R and descending to G. In fact a guard unit has x=1+A, y=1+B+Ct, with A,B,C in 2^e Z₂ and A+2B=0 mod 2^s. Its uncorrected norm is 1+2^{2e}(b+dc) mod 2^s, with b=B/2^e,c=C/2^e reduced mod 2; all mixed A terms are of higher valuation because A is divisible by 2^{e+1}. Also log y=B+Ct mod 2^{e+1}E. Since 5 has v₂(5^{2^n}−1)=n+2, the correction has exactly the same top bit and cancels it. Together with y mod 2^e the retraction gives an explicit direct-product isomorphism.

## The marked distinction

For even d, an equivariant retraction requiring no logarithms is
[
 (x,y)\longmapsto x N_E(y)^{1+2^{e-1}}\pmod {2^{2e+1}}.
]
On a guard unit the added power supplies precisely 2^{2e}b, cancelling the entire ordinary norm carry. It is conjugation invariant because the norm is.

For odd d no conjugation-invariant retraction to R exists. Take y=1+2^{e-1}t and z=σ(y)/y=1+B+Ct. The exact formulas are B=2d a²/(1−da²), C=−2a/(1−da²), with a=2^{e−1}. Thus B is exactly 2^{2e−1} times an odd unit and C is divisible by 2^e. The class (1,z) is a conjugation displacement and also equals (1+2B,1) in G: their ratio has scalar coordinate 1−2B modulo 2^s and hence lies in 1+J. This is the nontrivial top bit of R. A retraction invariant under σ would have to both kill and retain that bit.

More precisely R∩(σ−1)G is exactly that order-two group for odd d, and is zero for even d. Any displacement that projects to 1 modulo 2^e is of the form (1,z) with N_E(z)=1 and B,C divisible by 2^e; the norm equation forces 2B≡dC²−B² modulo 2^s, which is at worst the top bit. Modding out the top rational bit gives exactly the interior guard at s=2e, where the uncorrected norm retraction works. The abstract group does not see this obstruction; the marked rational subgroup and its named conjugation do. This is a coefficient-order statement, not a geometric cycle comparison.
