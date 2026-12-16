# Glued multiplication tables for signed Collatz: first hits and later joins

## One outgoing table per signed integer

Let the graph on Z use F(n)=n/2 for even n and F(n)=3n+1 for odd n. The directed arc out of n carries the table of modulus |4n+1|. Thus the arc labels are distinct: n=0 gives mod 1 and the zero loop; n=h>0 gives 4h+1; n=−h<0 gives 4h−1. On the negative side, read magnitudes, giving 3h−1 at odd h. There are no nonzero sign-changing edges. Equal magnitudes are a drawing correspondence, not an edge or an identification of signed vertices.

On the negative side start 1→2, 2→1, 3→8, 4→2 with moduli 3,7,11,15, as requested. On the known positive cycle 1→4→2→1 the primary panels are 5,17,9. Their paired smaller panels have moduli 3,15,7. In particular 3,7,15 are the three reflected companion labels of the known positive cycle, not its primary labels if distinct 1-mod-4 labels are used on the positive side. This description does not assert there are no other positive cycles.

Here is the precise overlap, using centered representatives throughout. At height h, overlay the tables m_±=4h±1 along their coordinate axes. On their common domain |i|,|j|≤N=2h−1 the two cells agree **exactly when |ij|≤N**, and there they both read the actual product. Indeed equal centered outputs r require m_+m_- to divide ij−r (the moduli are coprime), while |ij−r|≤N²+N<m_+m_-. Thus the common cells are the full hyperbolic core, with exact size
```
4N+1 + 4 sum_{i=1}^N floor(N/i).
```
The positive quadrant is a Ferrers diagram of row lengths floor(N/i); the four quadrants and axes are nested as h increases. Identify only these unchanged integer product cells across all panels. Keep other cells tagged by modulus so a wrapped alias never creates a false gluing. This is maximal equality on the aligned common domain of each paired table, not an optimization over independent coordinate permutations.

The directed edge can be read in the panel. At even h the centered table entry for 2^(-1)h is h/2. At odd h on side σ=±1 the centered entry of 3h is −h−σ mod (4h+σ); adding the modulus and then σ gives 3h+σ. Coordinates used to read entries are reduced modulo the panel modulus, including the small panel at 3.

## The first hit can occur immediately before a triple ascent

Use shortcut time for the next statements: O_σ(x)=(3x+σ)/2 on odd positive magnitudes and E(x)=x/2 on evens. An odd block continues for at least k steps exactly when 2^k divides x+σ, from O_σ(x)+σ=3(x+σ)/2. In particular the triple gate is x≡−σ mod 8 (the fixed minus shortcut at 1 is included).

Suppose the height just before e consecutive even steps is y=(An+B)/D and there has been no earlier descent below the positive source n. The first strict crossing inside that block is the first j≤e with (2^jD−A)n>B. On the plus side, slope eligibility requires 2^jD>A; that is only the first test. Continued halving makes the height comparison monotone. An ensuing odd run cannot create a first crossing because O_σ(x)≥x. Thus the exact gate for crossing **before** the triple is (2^eD−A)n>B along with y/2^e≡−σ mod 8. The congruence alone does not force a crossing. For example on the plus rail 27 first reaches the triple gate at 31 while still above 27. This uses the same distinction as the Gilbreath staircase: a marked later pattern does not locate the first boundary hit.

There is an infinite explicit family where the first hit is exactly at a triple entrance. On the +27 packet the shortcut steps 57 through 62 read 92,46,23,35,53,80. First strict descent and first coefficient crossing both occur at step 59, with 37 odd steps. Steps 60–62 are odd. This holds on the entire cylinder n=27 mod 2^62, because all earlier slopes are at least one and the first contracting map has value 23 at the least positive seed. Its terminal affine slope is 3^37/2^59<1. Bits beyond step 62 are unnecessary for this result. On the minus rail, 27→40→20→10; first descent is at step 2. On the plus rail, 10 is reached at step 65, not when the first crossing occurs.

## Long joins below both starting points

A parity packet of length k with o odd steps takes n=r+2^k t to y=s+3^o t, with r the least positive representative and s its output. On either rail, two packets have a shared magnitude iff their target residues agree modulo 3^min(o_1,o_2). The first eligible meeting is the first point on the common finer progression above the two output lower bounds (and any extra lower bounds imposed by descent guards). This is a ternary prefix-tree join; the target 3-adic address, not just the depth, is essential. On opposite signs, after each packet's last odd step and e remaining halvings the terminal residue mod 3 is σ·2^(−1−e). Hence if both have an odd step, a cross-sign magnitude join needs opposite parity of the two trailing even lengths. This is only the first ternary digit of the test.

For the longer +27 packet of 65 steps, o=40, and the three-step −27 packet, o=1. Independent sources
```
 n_+ = 27 + 2^65 t,         n_- = 27 + 8·3^39 t     (t≥0)
```
meet at the common magnitude 10+3^40 t, strictly below both starts. For these two packets, insisting on the *same* source leaves just 27: their two slopes are different so at most one intersection is possible on a common source cylinder. Equal magnitudes across signs are not merges of signed orbits. On the same sign, equal outputs of course merge all future steps.

Exact replay for the special positive packet: the bits, in time order, are
```
11011111010110111011110100111011011111100111100010101000100111000
```
Read them with x=27 and O_+,E. To certify the slope assertion at each prefix compare the integer 3^o with 2^k. The previous [affine threshold wedge](collatz-marked-tournament-motif-blindness-and-composable-wedge.md) composes these guards for other packets without interpolating the intervening heights.

## Archive transfers

- [Marked Zeckendorf–Ferrers split-line cube](https://github.com/eliottcassidy2000/math/blob/7760b5b795ff60d6657f6b7aaf068307ef8d6c2e/research/eight-plane-zeckendorf-ferrers-marked-split-line-cube.md): the scalar layer forgets which address carried the choice. Here the common Ferrers shape retains raw integer cells, but wrapped cells need their named panel.
- [Gilbreath Young staircase](https://github.com/eliottcassidy2000/math/blob/abb8532e6beb30d3a2fa867ce825a5ab98f33051/05-knowledge/results/nim39_fraction_dynamics_20261210/GILBREATH-STAIRCASE-COLLATZ.md): keep the first comparison and its witness distinct from a later large cell. On this rail that means a separate inequality for the first hit and a congruence for the subsequent run.
- [Ternary metric and guarded three-odd packet](https://github.com/eliottcassidy2000/math/blob/004f837eb437bc8aeb548775c8ef870b224cbf08/05-knowledge/results/ternary_27_metric_frobenius_parallel_20261209/PARALLEL.md): a branch mark and an arithmetic eligibility guard answer different questions. The longer arrival test requires an entire shared ternary prefix, not just the first branch.
