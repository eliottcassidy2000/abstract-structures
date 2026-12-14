# The next opposite-endpoint bit is a sum of marked folds

The [dyadic endpoint swap](https://github.com/eliottcassidy2000/math/blob/52d493ce71e6b6f59d527729803d20d09a787f31/research/gilbreath_dyadic_tolls_swap_endpoints_20261214.md) gives the full left rib toll modulo 2. The next bit modulo 4 also has an exact sparse formula, but now comparison orientation matters.

Let A_r(j) be the nonnegative difference triangle on an integer top a_0,...,a_(n−1) with n=2^k≥2. Let W_L be the sum of the n cells at j=0, including the top. Mark an update (r,j) when A_r(j)>A_r(j+1) and the two parents have opposite parity. Let C be the parity of marked updates with

    j+1 a nonempty bitwise subset of n−1−r,  0≤r≤n−2.

Then

    W_L ≡ a_(n−1)+2[a_(n−2)+a_(n/2−1)+C] (mod 4).

For the right edge, reverse the top and run exactly the same marked read. In a tape with one common residue modulo Q, apply the formula to the divided tape after subtracting that residue; rescale by Q and add back the residue to get the original toll modulo 4Q.

## Proof

Use the formal shift S, right minus left. Each row satisfies A_(r+1)=(S−1)A_r+2e_r where e_r(j)=max(A_r(j)−A_r(j+1),0). Modulo two, e_r is exactly the marked fold. Sum all rows against the left endpoint. The top term has polynomial ∑_(t=0)^(n−1)(S−1)^t. Modulo 4 this is S^(n−1)+2S^(n−2)+2S^(n/2−1): the numerator (S−1)^n−1 reduces to S^n+2S^(n/2), using v2(binomial(2^k,u))=k−v2(u) for 0<u<2^k. Multiplying the displayed answer by S−2 gives that numerator modulo 4. Multiplication by the monic polynomial S−2 is injective, even modulo 4. For a row-r fold, the coefficient after removing the factor two is ∑_(t=0)^(n−2−r)(1+S)^t mod 2. Its monomials are S^(u−1) for nonempty binary subsets u of n−1−r. Both claims include n=2, where two of the top terms cancel modulo 4.

The four-vertex XOR chart tells whether the parent parities differ. The missing register is the direction of the comparison, needed only at that eligible XOR output. No higher heights or signs need be stored at updates outside the stated subset of the cone for this readout. This is a modular statement about an existing triangle, not a claim that prime gaps force its fold sum to vanish. It was also replayed on 300 integer tapes at each of n=2,4,8,16.
