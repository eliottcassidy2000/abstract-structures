# Odd Moore eigenleg: at least 79 sites in characteristic at least five

Assume a degree-57 Moore graph exists. A nonzero vector x with (A+8I)x=0 over a prime field of characteristic at least five has support at least **79**, improving [the initial 77 bound](https://github.com/eliottcassidy2000/math/blob/ac5b19ea0da6fc6f6c85122d917279b68651bb8a/research/lagrange-moore-odd-prime-eigenleg-support-76-77.md). Characteristic three retains the 76 bound. No vector attaining either bound is asserted.

## Near equality makes the sign shores nearly constant

Split the s support values into sign shores by choosing one representative of each {a,−a}. Write n≥k for their sizes, h=s−58, C=115−s, d(v) for the support degree, d0(v) for the same-shore degree, and I(v)=Σ_(w~v, w in support)(d(w)−1). In the prior slot count, an opposite mark is recognized if it is an immediate opposite-shore neighbor or it is the only receipt in an exterior slot. Those recognized marks are distinct. If ε(v) counts the unrecognized opposite marks, the exact slack inequality is

    ε(v) ≤ opposite_size − C + d0(v) − I(v).

Summing over the larger shore gives D=Σ ε(v)≤n(k−C+1): keep just internal neighbors in the I sum and use 2d0−d0²≤1. Hence k≥C−1. Summing over both shores, without dropping terms of I, gives

    Σ_v (d(v)−1)² + 2·(# cross-shore support edges) ≤ E=s−(Cs−2nk).

Any cross-shore pair whose coefficients are not negatives is either unrecognized or is an immediate support edge: a recognized exterior slot has cancellation from just two inputs. Therefore at most M=D_bound+floor(E/2) cross pairs fail coefficient opposition. If the largest coefficient class on the larger shore has size n−u, then each of the k opposite marks fails at least u comparisons. Consequently u≤floor(M/k). Call the largest class the pure set.

## Pure slots

At a pure vertex v, discard the d(v) internal slots and all exterior slots with exactly one receipt. The latter are at most k−(d(v)−d0(v)) because their opposite marks are distinct from immediate opposite-shore neighbors. At least 57−k−d0(v) exterior slots remain. Among these at most ε(v)+u can receive an opposite mark or a same-shore outlier: each mark occupies just one slot. The other slots, including the input v, have all support coefficients equal. In characteristic ≥5 they each need at least five total inputs, hence consume at least three of the h excess receipts. It suffices to find a pure v with

    3(57−k−d0(v)−ε(v)−u)>h.

For s=77, k=37,38, the triples (E,u_bound,d_bound) are (111,1,2), (115,2,2). For s=78, k=36,37,38 they are (216,3,3), (226,4,3), (232,5,3). A pure v with d≤d_bound exists because n−u_bound>E/d_bound². Using ε≤k−C+d0 then leaves respectively at least 16,13,13,10,7 pure exterior slots. In the last case 7·3=21>20; the others have more margin.

The balanced s=78 case has n=k=39, ε≤2+d0−I, E=234 and u≤6. If no pure v has d0+ε≤5, then any pure v with d≤3 has a same-shore support neighbor of degree one: for d0=2 the inequality d0+ε≥6 forces I=0; for d0=3 it forces I≤2, and d0≤1 cannot occur. A degree-one neighbor would itself have d0+ε≤4 and thus must be an outlier. These neighbors are distinct, so at most u≤6 pure vertices can have d≤3. At least 39−2u≥27 pure vertices then have degree at least four, using 243>234 of the squared budget. This contradiction provides a pure vertex with d0+ε≤5, leaving at least 57−39−5−6=7 pure slots, again impossible. Together with the earlier equality analysis at s=76, this proves the bound.

## Three archive comparisons

- [Square-sum forced endpoints](https://github.com/eliottcassidy2000/math/blob/cdd1d59640afc802a0ba9ae0ab3351b04564ea4f/01-canon/theorems/THM-4505-small-graphs-encoding-arithmetic-square-sum-zigzag-fences-collatz-alphabet.md): the degree-one vertices at the first Hamilton path threshold are forced, not generic. In the balanced Moore count, every low-degree pure vertex likewise needs its *own* exceptional degree-one neighbor. This is an injection, not an average.
- [Golay/Dynkin tripling notebook](https://github.com/eliottcassidy2000/math/blob/52900edf798a83f10987e0b5393d6213c379481b/05-knowledge/results/golay_dynkin_chain.out): the triple register is useful only with its coefficient law kept visible. A monochromatic triple disappears mod 3 but not mod 5, explaining why the same geometric pairing need not carry both residues. No identification with the Golay code is used.
- [Golden-shadow continued-fraction probes](https://github.com/eliottcassidy2000/math/blob/c1e2ba433718c69f44d8b9aa54aa3839f26d1bb6/05-knowledge/results/golden_shadow_extended_s90p.out): a long common prefix can hide a late exceptional entry. The analogous budget here is exact rather than asymptotic: at most six exceptional values can hide among the 39 addresses, and they cannot absorb all forced neighbors.
