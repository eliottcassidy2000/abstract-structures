# Four terminal Collatz rays: exact dyadic square fibers

[The four shortest-rival rays](https://github.com/eliottcassidy2000/math/blob/e08d72d675a1d1b0e9948260515a5670e20afb4a/research/collatz-eleven-odd-terminal-29-square-rival-four-pell-rays.md) are all the 29-step square-rival solutions at the eleven-odd, six-halving chord. In contrast with the [depth-64 step-five count](https://github.com/eliottcassidy2000/math/blob/f4cf80883ac263722026b56899eb12e34de1aa8d/research/collatz-step-five-sharp-square-rival-log-count-and-third-mark-veto.md), their leading logarithmic counts **do depend** on the dyadic seed address. The dependence is exactly the square-root multiplicity modulo a power of two.

Let D=616438, P=308219, ε the least positive norm-one unit, L=442368, and t the exponent within one marked ray, so (X_t,Y_t)=(X_0,Y_0)ε^(Lt) in quadratic-ring notation. Put q=X/2^15, s=q/2. Then
```
P n + 175099 = 2^19 s² .
```

## Exact dyadic valuation

Write ε^L=a+b√D. The unit in the four-ray source satisfies ν₂(a−1)=30 and ν₂(b)=15. For independent low-bit replay, ε itself has a-coordinate 5 mod 8 and b-coordinate 2 mod 4 (compute its 818th continued-fraction convergent), and L=27·2^14. In this unit group doubling the exponent multiplies b by 2a; odd multiples preserve ν₂(b), by expansion or by summing odd terms. The norm identity and a≡1 mod 4 give ν₂(a−1)=2ν₂(b) because ν₂(D)=1. Hence for every h≠0 the coordinates of ε^(Lh) satisfy ν₂(b_h)=15+ν₂(h) and ν₂(a_h−1)=30+2ν₂(h).

Since every marked Y_t is odd and every marked X_t has ν₂(X_t)≥16, the two summands
```
X_(t+h) − X_t = (a_h−1)X_t + D b_h Y_t
```
have different valuations; the second is smaller. Dividing by 2^16 proves **ν₂(s(t+h)−s(t))=ν₂(h)**. Consequently t↦s(t) is a permutation at every finite dyadic precision, on each ray separately. The squaring map, not the Pell exponent map, causes the unequal seed fibers.

## Counts and first-drop balance

Fix n≡N mod 2^K. For K≤19 the sole compatible class is P N+175099≡0 mod 2^K, and it retains the full count. For K>19 write k=K−19. Reject unless 2^19|(P N+175099); otherwise put u=(P N+175099)/2^19 mod 2^k. Let R_k(u) count square roots mod 2^k. Exactly R_k(u) residue classes of t mod 2^k on each ray realize this seed class. For n≤B,
```
count = R_k(u)·log(B)/(221184·2^k·log ε) + O(1).
```
This follows from each of the four disjoint rays having n grow as a positive constant times ε^(2Lt); a zero root count means no seeds at all. It counts only shortest marked rivals on this named chord, not all Collatz seeds or longer arms.

Here R_k(0)=2^⌊k/2⌋. For nonzero u with valuation 2v<k the answer is 2^v times the unit-root count at precision k−2v: one at precision 1; two for a unit 1 mod 4 at precision 2; four for a unit 1 mod 8 at larger precision; otherwise zero. Odd valuation gives no roots. For example u=0,1,4 at precision 8 give 16,4,8 roots, so the three nonempty address classes have relative logarithmic coefficients 4:1:2.

The number of nonempty refined addresses is (2^(k−1)+4)/3 for even k≥2 and (2^(k−1)+5)/3 for odd k≥1, obtained by summing the disjoint even-valuation strata plus zero. Its proportion tends to **1/6** inside the compatible low-19-bit cylinder. Also y≡q²+1 mod 16, so s odd is exactly [first drop at 20](https://github.com/eliottcassidy2000/abstract-structures/blob/df0120c705a91aac71b60d3aabcc51d6f69719f5/research/collatz-eleven-odd-sharp-rivals-first-drop-20-or-21.md); even s gives step 21. For k≥3 there are exactly 2^(k−3) unit-square addresses. Thus about **three quarters** of the nonempty fine addresses carry step 20, even though only **half** the seeds counted by the logarithmic leading term drop there. Uniform clocks, uniform occupied addresses and uniform seeds are three different measures.

## Archive comparisons

- [July's order-six fork](https://github.com/eliottcassidy2000/math/blob/51745718b768251ba66e469ce18752c4057da789/07-reflections/modular-two-three-v4-order-six-fork-codex-20260727.md) separates same-size quotient actions by an extra observable. Equal four-ray counts do not make different seed fibers the same size either.
- [The 27-marked repunit handoff](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/prime_quartet_27_41_marked_1009_repunit_20261208.md) separates the unit exponent, modular label and compatible class. The explicit L=27·2^14 stride keeps these distinct here.
- [The projective Frobenius defect](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/05-knowledge/results/cauchy_tournament_dictionary_projective_frobenius_defect_20261211.md) retains signed lifts of the projective action. Here retaining the chord-root sign and valuation before squaring is what restores an exact fiber count.
