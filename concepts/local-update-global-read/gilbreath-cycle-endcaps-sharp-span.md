# Gilbreath cycle endcaps: exact wheel and sharp span

This sharpens the [arbitrary-cycle construction](https://github.com/eliottcassidy2000/math/blob/e955d8b01b601152b8056f6f596439ccb6e20ef8/research/riemann-gilbreath-winner-graphs-realize-every-cycle.md) with the [marked prime-wheel method](./gilbreath-one-pulse-two-plateau-exact-wheel.md). The result concerns the raised-endcap family, not all winner graphs or the Gilbreath conjecture.

For n≥4, put B_n=product of odd primes ≤n−1. Consider n positive half-gaps (b+u,b,…,b,b+v), with u,v positive integers. Center on the second prime and divide offsets by 2: the interior set is 0,b,…,(n−2)b, with endcaps −b−u and (n−1)b+v. The actual offsets are the doubles of these integers. The wheel is admissible exactly under these tests:

- B_n divides b. Indeed, any odd p≤n−1 not dividing b sees all residues in the interior progression.
- The endcap residues −u,0,v modulo 3 do not fill the wheel. Equivalently, u and v are not equal and nonzero modulo 3. For odd primes p≥5 dividing b there are at most three occupied residues, so none rejects.
- If p=n is prime, neither cap may cover the unique missing residue p−1 in the chart divided by b: when p does not divide b require p∤u and p∤v.
- If p=n+1 is prime and does not divide b, the two missing residues in the chart divided by b are p−2,p−1. They are both covered exactly if (u,v)≡(0,0) or (b,b) modulo p. Indeed, either the caps occupy their unperturbed locations or exchange them.
- Parity is automatic. Larger primes cannot be filled by n+1 points.

Hence (u,v)=(1,2), or its reverse, works for *every* multiple of B_n. Its half-gap range 2 is optimal: range 1 means (u,v)=(1,1), which fills the mod-3 wheel. Also u+v≥3, and b≥B_n, so the exact minimum wheel-admissible span is 2(n B_n+3). The same is a lower bound for actual prime blocks starting above n+1, since then none of their primes can itself be a wheel prime.

The first difference row (u,0,…,0,v) retains two named endpoints. Each further row shortens the zero run until the two endpoints compare. The first row of comparisons gives the path on n labels and the final comparison closes C_n; there are no other positive-positive comparisons or loops. Thus for odd n this needs three chart lines despite having no triangle when n≥5. For n=5 actual consecutive primes 6301,6311,6317,6323,6329,6337 have reversed optimal half-gaps (5,3,3,3,4). Rows after the half-gap tape are (2,0,0,1), (2,0,1), (2,1), (1). The span 36 is sharp in this template above 6. Trial division of every integer in the interval suffices to check the witness.

Conditional on Dickson’s prime-tuples conjecture this minimum span is attained infinitely often for every n≥4: for each undesired intermediate offset choose a distinct larger prime, fix the starting point by CRT so that offset is composite, and choose avoiding residues at the small wheel primes. In the resulting progression the desired forms have no fixed prime divisor. The auxiliary primes exceed the span and cannot also kill a desired offset. Apply Dickson to the resulting forms and take starts beyond the auxiliary primes. This is conditional, not an existence argument for every n. The local tests were independently compared with direct residue sets on 172,800 quadruples, n=4…21, b=1…150, u,v=1…8.

## Three archive translations

- [Disconnected-low physical pair floor](https://github.com/eliottcassidy2000/math/blob/e6ff79f962b82a8824067a17e252ece1ebaf1c44/07-reflections/LRC14-disconnected-low-pair-floor-two-axis-compression-kps-S170.md): keep the high/low channel tag; here the n−1 interior positions and the two caps give distinct constraints. Counting caps alone misses the forced primorial.
- [Zeckendorf nonadjacent fibers](https://github.com/eliottcassidy2000/math/blob/0f10438203d4ceb6eba986cabfb23ccddcd7b976/04-computation/experiments/reset_20260926_colours.py): ordinary versus tagged encodings of the same total can differ. Here (1,1) and (1,2) have the same uncolored endpoint-support shape, but only the second fills the blank graph edge without also closing the mod-3 wheel.
- [Tournament two-bin path covers](https://github.com/eliottcassidy2000/math/blob/fa0a643acebf35322cc42d8051a18c26bd7028a3/05-knowledge/results/session158_creative_20261103/carrier/extension.md): keep an ordered two-port state rather than a scalar count. At p=n+1 the two missing slots can be hit in two orders, giving exactly two forbidden joint states.
