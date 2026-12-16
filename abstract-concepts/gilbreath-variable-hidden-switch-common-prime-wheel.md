# Variable hidden switches avoid the uniform-dilation prime wheel

[Weil's uniform-dilation obstruction](https://github.com/eliottcassidy2000/math/blob/369f65d8b1a38b7370814ea5eb5a63308e5758ad/research/weil-gilbreath-hidden-swaps-prime-residue-dilation.md) prices exactly one particular hidden-switch cube. If heights may vary *between* switches, but stay fixed *across* each binary choice, both overlap records still agree. The union of every possible prime position can then be made admissible in subexponential span. This is a common residue wheel, not unconditional primality and not a result about the actual prime-2 wall.

## Same records without the common stride

Fix odd h and for switch j put the two variable half-gaps (a_j,a_j+h) or (a_j+h,a_j) between two fixed h gaps on either side, with a_j≥2h. Locally the first folds are
```
(0,a_j−h,h,a_j,0) or (0,a_j,h,a_j−h,0).
```
Both have the same total, ordered endpoints, and adjacent minima (0,h,h,0); the same statements hold in the seed layer. This uses h≤a_j−h. The shared fixed h gaps glue identical local records; any overlap edge crossing a join has a zero on the first fold, or two h's on the seed. In the [original switch geometry](https://github.com/eliottcassidy2000/math/blob/8f3271477172fb130b48d677656ccb98f467cf72/research/gilbreath-two-layer-overlap-independent-swap-cube.md) at depth 2^k−3, the switches still each flip one apex bit because h is odd and exactly one position in each pair is a marked Lucas address. Any seed interval touches the binary choice of at most two pairs. We give up the original height-three cap, not the hidden parity or query obstruction.

## A simultaneous admissible union by choosing one stride at a time

Take h=105, write H=2h and a_j=h v_j for integers v_j≥2. Starting from a known pair-start site S, as v varies the union of new raw prime candidates in a gadget consists of
```
S+H v, S+H(v+1), S+H(2v+1), S+H(2v+2), S+H(2v+3).
```
The last address is the next pair start. At the final gadget add S+H(2v+4), S+H(2v+5), S+H(2v+6) for the three terminal unit gaps. With the four initial addresses z,z+H,z+2H,z+3H, the union for M switches has 5M+7 sites. Set Y=max(11,5M+7). Choose an initial z by CRT so all four initial sites are nonzero modulo each prime ≤Y, including 2,3,5,7 (where the four offsets coincide). No upper bound on this translation z is needed to bound the span of the **offsets**.

At every step keep the at-most-eight new sites nonzero modulo all primes ≤Y. For primes ≤7 they are automatically units, since H is divisible by them. At every other p the coefficient of v is invertible in each form, so at most eight classes of v are forbidden; this is fewer than p. After all steps the union omits a residue at every p≤Y by construction. For p>Y cardinality already suffices. This also gives the same permissible starting residue for **all** switch words at each prime.

### Elementary quantitative bound

For p≥11 write ν_p≤8 for the forbidden count, δ=∏(1−ν_p/p), λ=∑ν_p/p over primes up to Y. Taking s=1+1/log Y, the Euler product gives ∑_(p≤Y)1/p≤e log ζ(s)≤e log(1+log Y). Thus λ=O(log log Y) and δ≥(1+log Y)^(-C) for an absolute C, using −log(1−ν_p/p)≤(88/3)/p.

The first K terms of inclusion-exclusion, for K odd, give a lower bound on the number of permitted consecutive integers v in an interval of length X. The normalized main term differs from δ by at most ∑_(r>K)λ^r/r!, since the elementary symmetric sums are bounded by λ^r/r!. Choose K=O(log log Y) with a sufficiently large absolute constant so this tail is at most δ/2. CRT gives error at most 8^r per prime subset of size r, hence total counting error at most (8Y)^(K+1). Take X>4δ^(-1)(8Y)^(K+1) and search starting at 2. This works at every step, uniformly in S, since only the per-prime counts entered. The actual raw span is therefore exp(O(log M log log M)), not exponential in M. This is an existence bound, not an optimization.

## Depth 61 example and scope

Take z=1 solely as the common residue witness, not as a prime. A smallest-available-v scan gives
```
v=100,37,65,3,19,25,13,15,19,31,30,15,24,535.
```
The 77-site union lies in raw span **401,100** and avoids zero modulo each prime ≤77. Directly checking all 16,384 switch choices verified both full overlap records and the apex-parity toggle. For comparison, even one uniformly scaled original tape at this depth needs scale 3,457,939,485 before primality is considered. That lower bound remains valid for its original constant-stride hypothesis.

Each fixed switch word conditionally gives actual consecutive primes by the omitted-offset CRT and Dickson argument in Weil's note. Different words would occur at different starting primes. No result here supplies even one large exact prime lift unconditionally, nor a wall failure at prime 2.

## Independent archive pulls

- [Mahler real/adic carry separation](https://github.com/eliottcassidy2000/math/blob/4253f06c096e81ad5e33c0bc68868080498e4fc5/05-knowledge/results/mahler_waring_pillai_carry_separation_20261130/README.md): retaining the symbolic word while changing its arithmetic realization can radically change which constraints it meets. Here both exact local records survive a change from constant to variable stride; the prime wheel does not.
- [Base-42 Egyptian fraction archive](https://github.com/eliottcassidy2000/math/blob/4253f06c096e81ad5e33c0bc68868080498e4fc5/07-reflections/base42-erdos-straus.md): its exact factorization (3b−N)(3c−N)=N² illustrates exposing the local congruence in a different variable. We use only that algebraic template, not the source's residue coverage or any claim to solve Erdős–Straus.
- [Seven-sector road-coloring atlas](https://github.com/eliottcassidy2000/math/blob/4253f06c096e81ad5e33c0bc68868080498e4fc5/04-computation/lrc14_road_coloring_sync_opus_s3.py): the source explicitly distinguishes a free symbolic itinerary from a rotation-constrained one. The role of the common arithmetic stride here is analogous; dropping it restores design freedom while keeping the two local output records.
