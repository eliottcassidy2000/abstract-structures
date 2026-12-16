# At odd Frobenius degree, withholding the penultimate rank restores the Catalan ambiguity

In the [full proper-subset ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/cd182a5b0503350674ba76db513eb2fd86c0d454/abstract-concepts/frobenius-proper-rank-parity-trade-and-catalan-price.md), the last parity digit cannot change the price at odd degree. The cutoff is exact: if one also withholds the penultimate order, the price can change. For cyclic coordinate orbits of odd degree n=2m+1>=3, two carriers with the same ambient dimension and all named ranks on <=n-2 inputs can differ in price by exactly |B| C_(m-1), with B the difference of just one (n-1)-fold meet rank up to sign. A nonzero gap requires rank at least n*binom(2m,m)/2, with equality at every odd degree n>=5; two exact degree-three orbits need rank 6.

## Rank kernel

Let p_S count axes with exact membership S. The difference of the two membership distributions is
```
delta_S = (-1)^|S| (A+B|S|).
```
Indeed all proper intersection ranks through order n-2 agree, and cyclic rotation makes all n coatom differences equal. Boolean Möbius inversion from the n coatoms and the top gives the displayed formula with integral A,B. Summing over each coatom and its only strict superset gives its rank difference as -B for odd n. Conversely this formula vanishes when summing over the free choices of any two coordinates, so every expression on at most n-2 named charts has the same rank. One coatom meet rank therefore restores the price even if the full meet is still omitted.

## Majority cost

Write f(k)=min(k,n-k). The signed cost is the alternating binomial sum of (A+Bk)f(k), divided by n. The A part cancels by complement symmetry. Using k binom(n,k)=n binom(n-1,k-1), the B part divided by B is minus the alternating sum of f(j+1) against binom(2m,j). The sum can be symmetrized in j and 2m-j: f(j+1)+f(2m-j+1) equals 2 min(j,2m-j)+1 except at j=m, where it is 2m. The even-degree tent sum is (-1)^m 2 binom(2m-2,m-1) by the single kink, and the middle correction subtracts (-1)^m binom(2m,m)/2. The result is (-1)^(m+1) C_(m-1) after accounting for the preceding minus sign. As in the proper-rank proof, a majority coordinate span is descended and minimizes even over noncoordinate competitors by the pivot-set argument.

## Sharp size and realization

The two distributions must each have total mass at least (1/2) sum_k binom(n,k)|A+Bk|, since their difference has total mass zero. For B nonzero this is minimized by |B|=1 and centering at the binomial median interval [m,m+1]; choose A=-m, B=1. The central absolute-deviation sum is n binom(2m,m), by telescoping (2k-n)binom(n,k)=n[binom(n-1,k-1)-binom(n-1,k)] on the upper half. Taking the positive and negative parts realizes equality. The label multiplicities are constant on cyclic rotations, so the standard permuted coordinate blocks give genuine Frobenius charts over any degree-n finite-field extension. For odd n>=5 both sides have a label with full rotation orbit: the coatom layer is positive and the layer of subsets missing two adjacent labels is negative. Both layers have nonzero coefficients. For n=3 the side with only empty/full labels at the sharp mass is a fixed chart.

At n=3, A=-1 gives support sizes 0 and 2 on one side and only size 3 on the other; A=-2 is the complement version. The latter side has a fixed chart, not orbit length three. To get two genuine orbits add one copy of all three singleton labels to both sides (or any common full-cycle block), giving rank 6. More economically there is an alternative integral trade A=0,B=1: the size-one and size-two labels are on opposite sides, and each side has mass 6, giving the same rank 6. To see no rank 4 or 5 works, for |B|=1 only A in {-2,-1} gives trade mass below 6; the fixed side needs a common nonconstant cyclic block of at least three axes. For |B|>=2 mass is at least 6. Thus the exact minimum for two genuine odd orbits is 6 at n=3 and the stated rank for n>=5.

In particular the first larger odd examples are degree 5, rank 15, price gap 1; degree 7, rank 70, gap 2; degree 9, rank 315, gap 5. This is a same-prime coordinate result. The distinction is between cancelling the top interaction and retaining the first lower interaction, not a change to the actual Frobenius map.
