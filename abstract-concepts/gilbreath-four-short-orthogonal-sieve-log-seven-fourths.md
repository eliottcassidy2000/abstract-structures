# Four equal short gaps bring the wheel upper coefficient below 0.374

Let the dyadic depth be D=4M and consider the gap word
     
    (A B^(M−1))^3 A B^M,       0<A<B, both even.
     
It has D+1 gaps and hot apex B−A (only its two endpoints are seen at dyadic depth). For the smallest possible B in this fixed layout, the primorial lower coefficient is 1/4 relative to D. The upper coefficient satisfies
     
    limsup log B_min / D ≤ (2/3) log(7/4) = 0.3730771919… .
     
This improves on the [three-short bound log(3/2)](https://github.com/eliottcassidy2000/math/blob/81dc08534a2c9cd6674c37eeaf27894c13b756c1/research/lagrange-gilbreath-three-short-orthogonal-sieve-log-three-halves.md) if one allows four equal short gaps instead. It asserts admissibility at all prime wheels, not an occurrence on consecutive primes or a leading-wall certificate.

## Exact limiting wheel density

The final full long run forces all primes through M+1 to divide B. Pick B the primorial through bM, with b>1. At primes dividing B, impose A≡0 mod 30 to avoid filling the wheels through 5; above 5 there are only five possible offsets. At primes not dividing B put c=A/B mod p. The four long-run arcs start at c+j(c+M−1) mod p for j=0,1,2,3, the first three of width M (number of residues), the last of width M+1. There is also the origin singleton. When c=−(M−1), the arcs nest and include 0 in at most M+1 residues.

For p on any fixed fractional scale x=p/M>1, let u=(c+M−1)/p mod 1. Up to sign and rotation the four starts are 0,u,2u,3u; use 0≤u≤1/2 and double the measure. For 0≤u≤1/3 the circular gaps are u,u,u,1−3u. The first region that fills the wheel at continuum width 1/x has length
     
    max(0,min(1/3,1/x)−(1−1/x)/3).
     
For 1/3≤u≤1/2 the sorted order is 0,3u−1,u,2u, and the largest gap is u (the other gaps are 3u−1 and twice 1−2u). Its allowed length is max(0,min(1/2,1/x)−1/3). Thus for 2≤x≤4 the forbidden fraction is r(x)=(8/x−2)/3 in the continuum. The discrete fraction differs by O(1/p) uniformly: a largest integer gap ≤M guarantees a cover, whereas a gap >M+2 cannot be covered even with the longer interval and the singleton. In each of the two order regions the largest gap is piecewise affine with nonzero slopes, so these two cutoffs change only O(1) residue choices. Beyond 4M+2 there are not enough offsets to fill the wheel. A direct count at 95 tail primes for M=8,16,32,64,128 had maximum count error 8/3 relative to p r(p/M).

## Orthogonal transfer

Set α=16/7 and align c=−(M−1) at unforced primes through αM. The progression of candidate A in (0,B) has exp((2b−α+o(1))M) terms by the prime number theorem. At remaining primes the bad-flag sum in the independent model has mean (I+o(1))M/log M, where
     
    I=∫_α^4 r(x)dx = (8/3) log(4/α)−(2/3)(4−α).
     
The [orthogonal lower sieve](https://github.com/eliottcassidy2000/math/blob/81dc08534a2c9cd6674c37eeaf27894c13b756c1/research/lagrange-gilbreath-three-short-orthogonal-sieve-log-three-halves.md) uses degree 2d+1 with d=(I+ε)M/log M. Its coefficient norm is exp(O(M/log M)), and the independent lower expectation is asymptotic to the probability that no bad flag is set. On the actual finite progression a degree-j monomial incurs rounding at most (4M+2)^j, since it is a union of CRT classes. Consequently the wheel has a survivor when 2b−α>2I+2ε. Plugging α=16/7 cancels the linear terms, giving α/2+I=(8/3)log(7/4). Let ε tend to zero and divide by D/M=4. The alignment point is where the actual forbidden fraction crosses 1/2; simply using a worst-prime fraction would miss this optimization.

## Historical moves

- [Pollock crossing bounds from circular spacings](https://github.com/eliottcassidy2000/math/blob/23ede89cee36f40d247bef029b79a26f4046fb3c/05-knowledge/results/pollock_gauss_circle_gap_spectrum_20261129/CROSSINGS-PENTAGON-SANDWICH.md): replace an overall point count by ordered gaps; here the change in ordering at 1/3 determines the second piece of the bad-phase measure.
- [Lonely Runner signed combs](https://github.com/eliottcassidy2000/math/blob/23ede89cee36f40d247bef029b79a26f4046fb3c/01-canon/theorems/THM-4382-lrc14-signed-one-four-one-comb-exact-measure-and-sharp-maximum.md): do not substitute an average gap for the measure of the forbidden phases. The proof takes the measure of the exact piecewise affine admissibility inequalities and transfers their count with a boundary error.
- [Polygonal k-nacci run registers](https://github.com/eliottcassidy2000/math/blob/23ede89cee36f40d247bef029b79a26f4046fb3c/04-computation/polygon_helix_knacci_s90.py): use the run length, not the total number of marks, as the forcing statistic. A single long run dictates the small-prime primorial, while the order of all four runs determines the large-prime sieve.
