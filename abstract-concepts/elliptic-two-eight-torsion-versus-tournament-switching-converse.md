# Elliptic 2-by-8 torsion cannot act faithfully on a tournament seam

[Dujella's examples](https://web.math.pmf.unizg.hr/~duje/tors/z2z8.html) give a group C₂×C₈ of translations. The group cannot act faithfully on any tournament up to cut-switching, **even if global converse is allowed**. Its largest faithful image there has order eight, achievable on eight labels. More broadly, an abelian 2-group embeds in the relabelings of some such quotient exactly when it is cyclic or Klein four. [Babai–Cameron](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v7i1r38) provide the classical switching-only theorem. The argument here also includes the converse character used by the four-arc seam observer.

## Square of a signed lift

Write A(i,j)=-A(j,i) in {+1,-1}. If a permutation g preserves the cut-switching/converse class, write
```
A(g i,g j)=(-1)^e(g) s_g(i)s_g(j) A(i,j).
```
On at least three labels, the triangle product cancels the s factors and determines e(g) uniquely. Under composition e is additive. The s function is unique up to a common sign, giving a central double cover of the permutation group, with central sign c. Multiply lifts as signed permutations.

An involution g that moves a label i exchanges i with g i. The equation on that pair gives s_g(i)s_g(g i)=(-1)^(1+e(g)). Since the square of a lift of g is a central sign, it equals c^(1+e(g)) on the entire signed cover.

Now suppose commuting x,y generate C_(2^k)×C₂ with k≥2. Put u=x^(2^(k-1)). The lifts of x and y commute up to a central sign, so the lift of u obtained from the indicated even power commutes with the lift of y. Both are involutions downstairs, and uy is a third. Their squared lifts must then satisfy
```
q(uy)=q(u)+q(y),     q(v)=1+e(v) for every nonidentity involution v.
```
But e is additive, so these disagree by one, independently of the converse signs. There is no faithful action.

For an elementary abelian subgroup, q is quadratic: q(u+v)+q(u)+q(v) is the central commutator, hence bilinear in u,v. The lift-square rule says this pairing is one on every distinct pair of nonzero vectors. With three independent elements a,b,d it gives both b(a,b+d)=1 and b(a,b)+b(a,d)=0. Thus rank at most two. The abelian 2-group classification now follows from its cyclic-factor decomposition and the examples below.

## Realizations and the exact order-eight quotient

For a cyclic 2-group of order m, select representatives 0,…,m−1 in C_(2m) with antipodal sign flip. On distinct residues mod m, declare signed orientation positive when j−i mod 2m lies in 1,…,m−1 and negative when it lies in m+1,…,2m−1. This produces a tournament on the chosen representatives; translation on the double cover preserves the rule exactly and produces cut-switching as representatives are changed. For Klein four use Q₈/{±1}; choose an odd sign function on {±i,±j,±k} and orient representatives by the sign of x⁻¹y. Inversion negates signs, and left translation gives the required switch action. Thus the quotient of C₂×C₈ onto C₈ realizes eight symmetries, while a larger image would be faithful and is impossible. A permutation of order eight needs at least eight labels.

## A finite elliptic benchmark

On the first curve in Dujella's table reduce mod 11 and complete the square with v=y+x/2. The curve is
```
v²=x³+3x²+6x+1=(x−1)(x−2)(x−5) mod 11.
```
The roots are distinct, and the affine fiber counts in x order are (2,1,1,0,2,1,2,2,2,2,0). With infinity there are 16 points. Doubling successively sends (0,1) to (6,3) to (5,0) to infinity, so the group has an order-eight point. The independent two-torsion at (1,0) proves it is C₂×C₈ and not cyclic. Thus the entire 16-point translation group of this specific finite curve hits the obstruction, even though its cyclic quotient acts on the explicit eight-label switch class.

## Algorithmic reading

This is a small certificate about group relations, not a lattice algorithm or a runtime claim about finding switches. The [deterministic IP preprint](https://hexagonmath.org/2612.01866v1) uses a rank-reduction certificate and a separate cost analysis; [Big O Speedrun](https://bigospeedrun.com/) distinguishes claimed, reviewed and formally checked bounds. Here a one-bit commutator calculation eliminates the entire faithful-action search before any complexity question arises. The construction makes no assertion about smooth 4-manifolds or a tournament model for higher-rank elliptic arithmetic.
