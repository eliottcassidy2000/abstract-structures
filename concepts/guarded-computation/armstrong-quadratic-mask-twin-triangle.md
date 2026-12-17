# Armstrong counts and a zero-density quadratic test for the twin-prime triangle

## Audit of the proposed sequence

The entries count **positive** Armstrong numbers in bases 2 through 16, not the numbers themselves. For k base-b digits the rule is n = sum(d_i^k). I parsed the entire [Dik Winter catalogue](https://www.deimel.org/rec_math/dik2.htm), reread each numeral in its marked radix with exact integers, checked its length and power sum, and counted 1,351 entries. This audits the published catalogue, not completeness by a fresh exhaustive search. The base-15 entry is **202**, not 203. [Myers's independent presentation of the same positive catalogue](https://oeis.org/A161952) has 202; adding zero makes 203 there but would add one in *every* base. Independently, the numeral 203 in base 4 really is Armstrong: its value is 35 = 2³+0³+3³.

Base | Positive total | Multidigit | Exactly two digits | Max listed digits | Factorization of total | Consecutive multidigit pairs
---|---|---|---|---|---|---
2 | 1 | 0 | 0 | 1 | unit | 0
3 | 5 | 3 | 2 | 3 | 5 | 0
4 | 11 | 8 | 0 | 4 | 11 | 1
5 | 17 | 13 | 2 | 14 | 17 | 1
6 | 30 | 25 | 0 | 18 | 2·3·5 | 4
7 | 59 | 53 | 4 | 23 | 59 | 4
8 | 62 | 55 | 2 | 29 | 2·31 | 4
9 | 58 | 50 | 2 | 30 | 2·29 | 10
10 | 88 | 79 | 0 | 39 | 2·2·2·11 | 8
11 | 134 | 124 | 2 | 45 | 2·67 | 10
12 | 87 | 76 | 2 | 51 | 3·29 | 6
13 | 201 | 189 | 6 | 61 | 3·67 | 12
14 | 103 | 90 | 0 | 64 | 103 | 4
15 | 202 | 188 | 2 | 67 | 2·101 | 10
16 | 293 | 278 | 0 | 73 | 293 | 19

The record bases are 2, 3, 4, 5, 6, 7, 8, 10, 11, 13 and 16. Subtracting b−1 strips off the guaranteed digits and still leaves the sharp dips at bases 9, 12, 14 and 15. The corrected totals alternate even/odd from base 7 through 16; that is an observed run, not a parity law. Base 8 has a two-digit contribution whereas base 10 has none. Total 88 also counts the self-converse tournament classes at order 7 in the [radix-carry dictionary](https://github.com/eliottcassidy2000/math/blob/553dd1014cab558bf86b8a072a21570b11cf13b1/05-knowledge/results/radix_carry_moments_and_tournament_orbit_dictionary_20261205/README.md). Its tournament derivation uses an odd partition and two twisted Burnside terms, not digits. Likewise total 59 at base 7 and the isolate example over F59 in the square-sum archive below are separate occurrences. Number coincidences do not count as transfers.

Consecutive fixed points of length k≥2 are precisely the zero/one terminal pairs. With no carry, changing the units digit a to a+1 changes the power sum by one only for a=0. With t≥1 trailing maximal digits and a previous digit a≤b−2, the change is at most (b−1)^k−(b−2)^k−t(b−1)^k≤0. At a digit-length boundary the larger number is a pure power of b and not a fixed point. This is a precise local carry law, not a model for how often fixed points exist globally.

## The square that gives the probe

For x,y the two digits of a fixed point, completing squares gives (2x−b)²+(2y−1)²=b²+1. The two-digit count is τ(b²+1)−2. Indeed all odd prime factors are 1 mod 4, so Jacobi's two-square formula gives r₂(b²+1)=4τ(the odd part). For b even retain only representations with even first coordinate, exactly half; for b odd both coordinates are already odd. Then retain positive second coordinates, exactly half again. The second coordinate is never zero, and positivity gives 1≤y≤b−1 except no issue at b=2, checked directly. Of the remaining pairs precisely (±b,1) fail 1≤x≤b−1; pairs with second coordinate −1 could only pair with ±b and supply no valid solutions. Since v₂(b²+1)=1 for odd b and 0 for even b, this gives the formula. Direct two-digit enumeration agrees at every audited base. For all lengths the basic finite bound is b^(k−1)≤k(b−1)^k; it does not explain the dips.

At h=6(b²+1), the same prime divisors p≥5 of b²+1 align both marks of {0,2,h,h+2}. Above the generic factor their gain is 1+2/(p−4). The gain sees p once while the digital count sees its valuation, via the divisor function. This difference cannot be cured by a different aggregate normalization. For example, choose v₅(b²+1)=a by Hensel lifting and require h not congruent to 0 or ±2 at all other primes 7≤p≤a. There are at most six forbidden classes, so CRT gives a positive b with log b=O(a) (use the elementary upper bound for the sum of log p). Its two-digit count is at least a−1 and tends to infinity. Meanwhile the full singular series tends to the generic product times the fixed factors for 2, 3, 5: the tail log-gain is at most O(log(h+2)/(a log a))=O(1/log a). Thus wildly different exact multiplicities can present essentially the same local prime model.

## What actually transfers: CRT square marks recover the twin triangle

Let A count twin starts ≤X; let s₂ be the twin singular series. Pick K=floor(sqrt(log log X)) for sufficiently large X, y=X^(1/K), and distinct odd primes ell_j in (2^j y,2^(j+1)y) for j=0,…,K−1 (Bertrand). Set M=product ell_j. Thus X<M<X exp(O(K²)), and ell_min≥y. At each ell accept a *difference* h exactly when h/6−1 is a nonzero square in F_ell. Let ρ=product (ell−1)/(2ell) and W(h)=1/ρ if all accept, zero otherwise. Hence the period mean of W is one and its support density is ρ∼2^(−K)→0. These are modular squares, not a claim that h itself is of the form 6(b²+1).

Write normalized Fourier coefficients with the zero mode equal to 1. At any nontrivial frequency of a local factor the magnitude is at most (sqrt(ell)+1)/(ell−1) by the complete quadratic Gauss sum (the numerator's additional 1 subtracts the zero root). By CRT every nontrivial Fourier coefficient of W is O(1/sqrt(y)); factors that are not used are exactly 1, and all used factors are ≤1. Parseval gives, for any real vector f on [1,X], extended by zero to Z/M,
    
    sum_(u,v) f(u)f(v) W(v−u)
      = (sum_u f(u))² + O(M/sqrt(y) sum_u f(u)²).
    
This uses no number-theoretic property of f. For the twin indicator, delete the diagonal (cost at most A/ρ). The weighted ordered pair count C therefore satisfies C=A²+o_R(X²/log^R X) for every fixed R. Let R_X(h) count pairs of starts separated by h>0. The unweighted identity is choose(A,2)=sum R_X(h), and now
     
    C = sum_(1≤h<X) (W(h)+W(−h)) R_X(h).
    
Both directions are kept since the translated square probe is not generally symmetric. Either sign has (ρ+o(ρ))X support in [1,X]. In fact, on any arithmetic progression of difference coprime to M and any interval of lengths up to X, the sum of W minus 1 is O(M log M/sqrt(y)). Expand W in characters and sum the geometric progressions; the step permutes frequencies, and the sum of reciprocal distances to zero is O(M log M). The union of signs thus has density zero. The same operator estimate works for two distinct vectors by Cauchy–Schwarz.

**Sieve benchmark on this very support.** Set z=(log X)/(100K), and truncate the four-form singular series S(h) to primes ≤z. Except h=0,±2, the log-tail on nonzero factors is uniformly O(1/z+log X/(z log z))=o(1): every large-prime collision divides h(h−2)(h+2), and each such factor costs O(1/p) in the logarithm. The exceptional shifts do not affect the main term, and local zeros at 2,3 are already detected. The truncated product is periodic of period P=product_(p≤z) p≤exp(O(z)), coprime to M. The absolute upper bound O((log z)^2) follows from Mertens' product bound and at least two distinct residues per large prime. On each residue class of this period apply the preceding discrepancy estimate and partial summation with weight X−h. The replacement W(±h)→1 costs O(X P (log z)^2 M log M/sqrt(y))=o(X²) (the elementary Chebyshev bound log P≤4z suffices). The unweighted period mean is the product of the squared local twin factors: averaging the start and separation modulo p gives two independent starts. Since P≪X, and the end and weighting errors are o(X²), we conclude
     
    sum_(1≤h<X) (W(h)+W(−h)) S(h)(X−h) = s₂² X² + o(X²).
    
Only a prime estimate on the accepted differences is now needed: the aggregate of (W(h)+W(−h))[R_X(h)−S(h)(X−h)/log⁴X] should be o(X²/log⁴X). A uniform absolute o(X/log⁴X) for the accepted admissible rows would suffice, with the inadmissible exceptions costing O(X) by the residue obstruction and the weight discrepancy above. This gives C∼s₂²X²/log⁴X, hence A∼s₂X/log²X and the [triangle deficit](https://github.com/eliottcassidy2000/math/blob/18b975f1572787ac7538ddfabfc41dc9b765d951/research/hardy-littlewood-triangle-deficit-from-almost-all-parallel-quadruples.md). Conversely the aggregate, not the rowwise estimate, follows from the twin asymptotic by the same identity and calibrated benchmark. This is an equivalence on a prescribed thin set of differences. It is not a proof of the prime estimate: control of modular square weights does not estimate actual joint primality.

## Gilbreath and three archival transfers

For actual consecutive odd primes in [X,2X], set f(p)=+1 or −1 by its class mod 4 and zero off the primes (translate the interval to fit). The prime number theorem in these two fixed classes gives sum f=o(X/log X) and sum f²∼X/log X. The bilinear rule shows that the same-phase minus opposite-phase count is o((X/log X)²) after normalization on the very same zero-density mask. The weighted total is ∼(X/log X)² by applying it to the ordinary prime indicator. This gives joint parity balance for a sparse arithmetic selection of real prime pairs. It does not estimate rank-aligned adjacent pairs or higher XOR panels, and gives no Gilbreath reentry proof.
    
- [Legendre frieze strips and rank-two tournament chirotopes](https://github.com/eliottcassidy2000/math/blob/2ba93dab07b14a9a816914ff86a5a73d298ff29f/01-canon/theorems/THM-4602-tournaments-as-chirotopes-pfaffian-criterion-and-legendre-frieze-strips.md): the character distinguishes square classes, but χ(−1) and the shift decide whether it is an orientation test or a directed sparse counting kernel. Here no tournament realization premise is needed.
- [Uniform triangle hypergraphs and marked returns](https://github.com/eliottcassidy2000/math/blob/0360192113ba3d05ef04d95b909136797177fad3/05-knowledge/results/session309_changing_module_returns_20261113/HYPERGRAPH_SEAMS.md): retaining a disjoint packing gives a certified contribution rather than an unmarked count. Here the retained mark is the same exact difference on all CRT coordinates; the operator proof separately certifies the lost mass.
- [Square-sum paths and finite-field character graphs](https://github.com/eliottcassidy2000/math/blob/5a7dcb431b38bd3a170a109f9a5e9d2a0e63193b/05-knowledge/results/session57_square_sum_magic_paths_20261025/README.md): modular square membership can radically change a graph, with no implied integer square. The exact transfer used here is the Gauss spectral norm, not lifting an edge to an integer square.
