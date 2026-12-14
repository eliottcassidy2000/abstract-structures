# Exact physical switch cost for an affine XOR bonus

Apply [the one-prime copy-budget formula](https://github.com/eliottcassidy2000/math/commit/cb371bf61d2e575994eadd91a9b8ef9a9c65540c) to W(x)=b+t[Hx=s], over the binary cube, with b,t positive integers and a nonempty proper affine solution set C. Let I be the nonzero columns of H. Write C_I for the projection onto those active coordinates and N=|C_I|. The inactive coordinates are completely free. For each i in I let N_i^v count the words of C_I with coordinate i equal to v.

When the permanent-hole term is pinned to b, the exact physical switch cost is

    t Σ_(i in I) max(N_i^0,N_i^1).

To see this, a decomposition can take constant term b, since W attains its minimum b. If a decomposition starts with a smaller constant, restricting below as in the next paragraph handles that possibility too. With constant b all bonus subcubes must lie in C. A bonus cube therefore fixes every active coordinate: varying it alone adds a nonzero column of H. The whole inactive cube over each assignment in C_I, repeated t times, attains the formula.

For the lower bound even when the chosen constant is smaller, freeze the inactive coordinates. For each active i, pair each x in C_I with its neighbor obtained by flipping i; that neighbor is outside C_I. Difference of the two table entries is t. Any subcube not specifying i contributes equally to both, and among subcubes specifying i the total number on the C_I side must exceed the other side by t. Taken over x with a prescribed bit v these required copies are distinct only if their cubes are forced to be singleton on C_I; in general, a subcube not contained in C_I can cover several of them. Thus the formula above is asserted only with constant term pinned at b, or when one imposes that every bonus residue is vacant solely on C. Without that condition the following parity argument still gives the unrestricted exact cost.

## Unrestricted optimum for the parity table

Let C be even parity on d>=2 bits. Any subcube with one free bit contains equally many even and odd inputs, so contributes zero to total even-minus-odd weight. To bound each literal list separately, restrict to x_i=v. If a subcube specifies i and has another free coordinate, its alternating sum within that half cube is again zero. If it does not specify i, its *difference* between the two half-cube alternating sums (using parity on the remaining coordinates in each half) is zero. For the table W, those two alternating sums differ by t·2^(d−1). Only singleton cubes specifying i contribute to this difference, each by at most one. Thus n_i^0+n_i^1>=t·2^(d−1), and max(n_i^0,n_i^1)>=t·2^(d−2). The singleton construction with constant b attains that bound for all i simultaneously. Hence an exact parity bonus needs **t d 2^(d−2)** moves in the tied one-prime model, even though the XOR relation itself computes by d−1 two-input gates.

The gap distinguishes a circuit representation from a representation as a count of available residues. It does not give a lower bound for multiple varying primes or a different physical switch model.


## Rigidity at the parity optimum

At equality, each variable has exactly t·2^(d−2) demands of each sign. Indeed its two counts have sum at least t·2^(d−1), and neither can exceed the bound at equality. The alternating-sum proof then spends the whole demand budget on singleton bonuses of the correct Fourier sign. No non-singleton, nonconstant subcube can remain: it would consume a demand for at least one of the variables without contributing to the top Fourier coefficient. Nor can any odd singleton remain, since it contributes with the wrong sign. Thus every optimal decomposition has exactly its b permanent holes and exactly t copies of each even singleton.

For physically attaining that optimum in the model, each variable's two literal lists must be paired bijectively. Once holes are labelled, there are ((t·2^(d−2))!)^d such independent pairing plans, before geometric placement. This is a wiring count, not a count of inequivalent switch banks or prime tuples. It makes the arrangement-versus-count distinction explicit even at the optimum.
