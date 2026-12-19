# The affine-axis Pell construction works in class 11 as well as 25

This starts with [Gauss's root-52 Pell family](https://github.com/eliottcassidy2000/math/commit/de978b7a70b3d70dd563f03ce2fedeecb70ac1f8) and the [two-affine-axis obstruction](https://github.com/eliottcassidy2000/abstract-structures/blob/fe5961def81ebaa2e4f990c9d46f1e2401a91672/abstract-concepts/pollock-unit-shift-no-two-affine-axes.md). In the unit-shift tetrahedral chart keep total index 5m and singleton m+d, d=±1. Set a=4m−d and use the doubled integer axis coordinates x,y,z. Then
     
    a(x²+y²+z²)+2xyz = b,   12b=a³+3da²+23a−39d.

## Rigidity of one affine axis and one constant difference

Take x affine rational in a, fix integer r=y−z, and let D=y+z vary. Then
     
    (a+x)D² = 2b−2ax²−(a−x)r².

For infinitely many positive roots the slope of a+x is nonzero, by |x|≤a/3 in the [inner box](https://github.com/eliottcassidy2000/abstract-structures/blob/d4e0bc3929efd3b70cbd562de11bc41bebd1f9ab/abstract-concepts/pollock-fcc-normalized-shell-unit-repair-and-octahedral.md). A nonzero remainder on division of the cubic by a+x gives a nonzero proper rational tail, so the quotient cannot take integer values at infinitely many integer a. This follows by clearing the fixed denominator of the polynomial part and taking a large enough a that the remaining tail is smaller than one unit in that denominator. Thus the rational zero t of a+x must cancel the numerator. Substituting x=−t gives
     
    11t³−3dt²+(12r²−23)t+39d = 0.

The rational-root candidates t=n/q have n a signed divisor of 39 and q∈{1,11}. For each d=±1 the only candidate giving an integer-square r² is t=−d, r²=4. Exact check: for n∈{±1,±3,±13,±39}, compare (23q²n−11n³+3dn²q−39dq³)/(12q²n) with the nonnegative integer squares. Thus every infinite chart of this type has |y−z|=2 and x=k m+d for a fixed rational k. This specifies a necessary form, not a sufficient one for every k.

With k=p/q in lowest terms, the resulting equation is
     
    3q(4q+p)D² =
       8(4q²−3p²)m² + 6dp(p−8q)m + 8q(3p−4q).

For q=1,p=1,d=1 this recovers the class-25 construction.

## A second formerly blocked class has an infinite family

Take p=4,q=19,d=−1. Then 285D²=698m²+222m−608. Therefore with X=698m+111 one gets
     
    X²−198930D²=436705.

Start at m=5168 (class 11 mod 27), D=8088, X=3607375. Its positive distinct tetrahedral indices, in increasing order, are (3418,4896,4897,5167,7462), summing in shifted indices to 5m and in tetrahedral values to m³. The singleton is m−1.

Because 198930 is nonsquare, a positive integral Pell unit exists. Its norm-one matrix is invertible modulo M=698·108·19, so take a positive power that is identity modulo M. Acting repeatedly on the seed preserves X modulo 698·108·19 and D modulo 4. Thus m returns modulo 108·19, preserving class 11, the denominator 19, and the quartet integrality conditions. The shifts remain strictly positive and distinct for all sufficiently large iterates: the limiting slope of D/m is √(698/285), which lies between 1.5 and 1.6, and the four index slopes are (4+k±√(698/285))/4 and (4−k)/4 twice, with k=4/19. The repeated slope corresponds to indices differing exactly by one; the singleton slope 1 is distinct from the other three slopes. This proves infinitely many actual packets in class 11, not coverage of the entire class or of arbitrary targets.
