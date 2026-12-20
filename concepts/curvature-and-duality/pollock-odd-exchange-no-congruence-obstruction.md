# Odd four-slot Pollock exchanges have no fixed congruence obstruction, even with six distinct axes

The [odd-axis exchange dictionary](https://github.com/eliottcassidy2000/math/blob/dde9835a98c0ca0cd7b198c1fe60ae45a2fa92db/research/pollock-four-slot-odd-spectrum-axis-products.md) describes an odd tetrahedral correction as half the product difference of two equal-norm triples of odd axes. Odd primes and prime squares cannot occur if an absolute axis is shared. This is an **exact-value** obstruction, not a congruence obstruction, even if all absolute axes of the two triples must be pairwise distinct.

For every \(M\ge1\) and every class modulo \(M\) containing an odd integer, there is a positive odd four-slot tetrahedral correction in that class with **all six absolute axes pairwise distinct**. The four integer indices on each side are positive and distinct, with the same first and second moments. The construction gives maximum index \(O(M^5)\) uniformly in the class; that bounds an index realizing *some* correction in the class, not the least prescribed correction.

## Two rational plane rotations with one denominator

Choose an odd \(N\ge3\) in the given class, with \(N\le2M+3\). Let \(u=2M\), \(s=1+8MN\), and put
\[
 D=s^2+u^2,\qquad C=s^2-u^2,\qquad S=2su.
\]
The rational rotation has cosine \(c=C/D\) and sine \(e=S/D\), with \(u/s<1/(4N)\). Rotate the first two coordinates of \((1,1,N)\) and the last two coordinates of \((-1,1,N)\) by that same angle. Clearing the common denominator gives
\[
 X=(C-S,\ C+S,\ ND),\qquad
 Y=(-D,\ C-NS,\ NC+S).
\]
Both have squared norm \(D^2(N^2+2)\), since \(C^2+S^2=D^2\). The six coordinate magnitudes, before multiplying by \(D\), occur in the strict order
\[
 0<c-Ne<c-e<1<c+e<N<Nc+e .
\]
Indeed \(c-Ne>0\) follows from \(1-(u/s)^2-2N(u/s)>0\); \(Nc+e>N\) reduces to \(N(u/s)<1\). The other inequalities follow from \(N>1\), \(0<u/s<1\), and \(c+e\le\sqrt2\). Thus there is no shared absolute axis and no repeated index within a tuple.

The quantities \(D,C\) are 1 modulo \(2M\) and \(S\) is 0 modulo \(2M\). All six axes are odd, and the two products are congruent to \(N\) and \(-N\), respectively, modulo \(2M\). Thus half their difference is congruent to \(N\) modulo \(M\) and is positive by the sign of the axis products. It is also odd: use the same calculation modulo 4, where \(D,C\equiv1\) and \(S\equiv0\).

Choose a sufficiently large odd \(T\) for the common center parameter in the four-slot dictionary; the four indices are \((T\pm X_1\pm X_2\pm X_3)/2\) or the analogous four for \(Y\), with the even-sign combinations. The odd axes ensure integral indices, and disjoint absolute axes ensure each four-tuple is distinct. A center of order \(ND=O(M^5)\) suffices. The first and second moments agree, so the resulting octahedral correction is four times the tetrahedral one.

## Example

For \(M=1,N=3\), the recipe gives \(s=25,D=629,C=621,S=100\). The two triples are \((521,721,1887)\) and \((-629,321,1963)\). This is intentionally a congruence construction rather than a search for small odd corrections.

Compare the [half-lattice axis-target spectrum](pollock-half-lattice-pythagorean-correction-spectrum.md), where the coset does impose a genuine restriction because one endpoint is required to have a zero axis. Here both rotations can be chosen congruent to the identity while breaking every real shared-axis equality. This does not show that every positive odd integer occurs exactly, nor supply a Pollock five- or seven-term representation proof.
