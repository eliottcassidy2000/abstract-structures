# Powered divisor boards with named corners, Zeckendorf steps, and the 2–4–8 flanks

Start from the [floor-sum divisor quotient](https://github.com/eliottcassidy2000/abstract-structures/blob/92f5fc68b8936e0a1365d89fcaedcac42caae5dc/abstract-concepts/cubic-floor-complement-and-divisor-balance-orbits.md), the [Zeckendorf/box atlas](https://github.com/eliottcassidy2000/math/blob/8038a74e4e85f31fdb57dfd71ae78df2f31290d7/05-knowledge/results/simplex_tournament_mod18_20261205/INTEGER-REPRESENTATION-ATLAS.md), and [the 2–4–8 twin-sandwich chart](https://github.com/eliottcassidy2000/math/blob/8038a74e4e85f31fdb57dfd71ae78df2f31290d7/05-knowledge/results/prime_hexagon_duality_square_twin_wheel_20261208.md).

## Exact rank after any of the four endpoint deletions

For n=product p_l^e_l and positive integers a,b, the powered zero-product board on gcd classes has local entries 1[a i+b j>=e] with 0<=i,j<=e. The unit and zero labels are the bottom and top valuation vectors. The local rank is r_e=1+ceil(e/max(a,b)). Indeed, if a>=b the positive row thresholds ceil((e-ai)/b) strictly decrease, then reach zero. There are r_e distinct rows, and each threshold is a column at which the next row type is first reached. If b>a transpose. After merging equal rows and columns and reversing the column index, the local matrix is the zeta matrix of a chain of length r_e. Thus the full compressed matrix Z is the zeta matrix of a product of chains, of size R=product r_e. Deleting duplicate rows/columns is integral elimination.

Deleting the unit or the zero residue removes its **entire compressed class** only if that valuation vector was its sole representative. On the row side the unit is unique iff a>(e_l-1) mod b for every l; this follows by checking whether valuation 1 already drops the positive threshold in each slot. The zero is unique iff a=1 or all e_l=1, by checking when ceil(e_l/a)=e_l. The column tests swap a and b.

Here is the exact rule after applying those uniqueness tests. Eliminate the R-2 interior labels using their unit-triangular zeta matrix. What remains is the selected submatrix of

    [ 1  0 ]
    [ k  1 ],    k=-mu(0,1) for the product of chains,

where the marked corner rows are (unit,zero), and corner columns are (zero,unit). Count R-2 unit pivots plus the rank of that submatrix. To see the off-diagonal entry, write the unreduced bottom-left coefficient after interior elimination as 1-1^t Z_int^(-1) 1; this is minus the bottom-to-top Möbius value by the inverse zeta block formula. Thus k=0 unless every local chain has length 2, in which case k=+/-1. In all cases no nonunit Smith factor occurs. This detail can restore one pivot when the only surviving corner is the zero-row/zero-column entry. Tested on 4,000 cases spanning ten exponent vectors, a,b in [1,5], and all sixteen deletion choices.

Deleting zero only and deleting both zero and units genuinely differ. For p³ with a=b=2, deleting zero only leaves rank 3, but deleting units too leaves rank 1. For p²qr with a=b=2 those ranks are 8 and 7, respectively: without the Möbius corner term the latter would incorrectly be 6.

## The Zeckendorf address really reads a staircase

Choose a=F_k,b=F_(k+1) with k>=2, and e divisible by b. For 0<=i<b the untruncated row threshold is e/b-floor(i a/b), clipped below at zero. The convergent bound |a/b-1/phi|<1/b² implies floor(i a/b)=floor(i/phi) throughout this range, because for 0<i<b the rational argument stays at least 1/b from every integer. If i=sum_(j in S) F_j is its Zeckendorf address with j>=2, then for i>0

    floor(i/phi) = sum_(j in S) F_(j-1) - 1[min(S) even].

In fact F_j/phi=F_(j-1)+(-1)^(j-1) phi^(-j). Nonadjacent digits make the remaining tail's absolute weight strictly smaller than the first occupied digit's error, and the full error has magnitude below one. Thus the first Fibonacci mark decides whether the shifted Ferrers threshold needs one correction. It reads the true row length, which a rank count cannot recover on a run of repeated thresholds.

## What survives at the sandwich flanks

At centers 2,4,8 the flank moduli are (1,3), (3,5), and (7,9). For a=b=2 the full compressed rank sees both 7 and 9 as rank 2. Delete just zero and it sees rank 0 at prime 7 but rank 2 at square 9: nonzero multiples of 3 in the 9-board still produce the zero-type row and column. At 4 both prime flanks have rank zero after deleting zero; at 2 the modulus-one flank has no nonzero residue at all, not a hidden prime. These are checks of the three specified flanks, not a twin-prime test beyond the small examples. The literal transfer is the difference between a rank shadow and a marked staircase or boundary.

### All dyadic centers

At center 2^k, the flank 2^k-(-1)^k has 3-adic depth exactly 1+v_3(k). This follows from LTE on (-2)^k-1, since (-2)-1=-3. Thus for a,b>=2 its local 3-primary zero-deleted board has rank 0 if 3 does not divide k, and 1+ceil((1+v_3(k))/max(a,b)) otherwise, by the corner rule. The distinction is between a single hit at 3 and a surviving nonzero 3-primary class; it is not a test that the opposite flank is prime.

It does prove the complete dyadic two-prime cutoff: at k=1 the other flank is 1; at k=2 the flanks are 3 and 5; at k>=3 the indicated multiple of 3 exceeds 3 and is composite. Hence 4 is the only power of two that is the center of a twin-prime pair. No conclusion about centers that are multiples of 6 follows.
