# Exact testing law for finitely many surviving Gilbreath wheel primes

The [one-packet boundary calculation](https://github.com/eliottcassidy2000/math/blob/84a7af156b66bd7f857290ddcb1c5812a93b8621/research/gilbreath-wheel-one-packet-boundary-layer-exact-overlap.md) treats one alternating two-phase wheel prime. The [four-phase interval law](https://github.com/eliottcassidy2000/abstract-structures/blob/8dfb598f163a0bc7ea0d056f2d02a7b66f4c626e/concepts/guarded-computation/gilbreath-four-phase-autocorrelation-and-exact-start-moments.md) and [partial-length histogram](https://github.com/eliottcassidy2000/abstract-structures/blob/0a96328189c7dd81c9bd783efa85bc7febcbbfa6/concepts/guarded-computation/gilbreath-four-phase-partial-interval-amplitude-inverse.md) have the same distributional shape, but a different transition at p near n/3. The following joint-testing law works for either shape, with any fixed number of surviving packets, including mixtures of bounded and diverging local widths. This concerns CRT residue data, not actual consecutive primes.

## Two observations and an exact finite check

At each prime, let w(g)>0 be the count of starts for an accepted gap label. In the relevant middle ranges the weights are one singular p−2 and two copies of each of 1,...,L−1, with one L when e=0 and no L when e=1. Omit deterministic primes, which affect neither gap law. Let U be uniform on the global accepted gap labels, and J be the marginal gap law from a uniform accepted pair (gap,start). CRT makes both product laws. With N_j the positive-weight count and W_j their sum, and N and W the products of those counts, their exact overlap is

    O=1−TV(U,J) = (NW)^(−1) sum_(g_1,...,g_q) min(W, N product_j w_j(g_j)).

The optimal equal-prior testing error is O/2. For the four-phase 24-vertex, amplitude-one rail at p=11 and 13, the weight multisets are (9,2,1,1) and (11,4,3,3,2,2,1,1). The overlap is 5783/11232, not the product of the local overlaps. Exact check:

```js
const a=[9,2,1,1], b=[11,4,3,3,2,2,1,1];
const N=a.length*b.length, W=a.reduce((s,x)=>s+x)*b.reduce((s,x)=>s+x);
const numerator=a.flatMap(x=>b.map(y=>Math.min(W,N*x*y))).reduce((s,x)=>s+x);
if(numerator!==5783 || N*W!==11232) throw Error([numerator,N,W]);
```

## Closed limiting law, even with small packets

Consider any family with a fixed number of selected wheel primes tending to infinity. On the bounded-width packets, pass to a subsequence with fixed positive-weight counts N_j and put B=product of those counts (B=1 if none). On the q remaining packets, assume L_j→∞ and p_j/L_j²→R_j in the extended nonnegative reals. Set C=product_(j=1)^q 2/(1+R_j), with empty product 1. Then

    O → (1/B) E[min(1, B C U_1...U_q)],  U_j independent uniform on [0,1].

**Proof.** Under U, each bounded packet has uniform gap probability 1/N_j on its singular label. Its local likelihood ratio tends to N_j there and zero everywhere else, since p_j−2 tends to infinity and dominates the bounded other weights. Each growing packet puts vanishing U-probability on the singular label. On its complement, w/L_j converges under U to uniform [0,1]. The local ratio N_j w/W_j thus converges to (2/(1+R_j))U_j, with the zero convention if R_j=∞. The exceptional singular labels from growing packets affect the expectation of the *bounded* function min(1,likelihood ratio) by at most their vanishing U-probability. Independence now yields the formula. It is valid along any such permitted prime sequence; it does not posit primes in shrinking prescribed intervals.

Write A=B C. For A<=1 the expectation is A/2^q. If A>1 and q>=1, write F_q for the CDF of a Gamma(q,1), i.e. F_q(x)=1−exp(−x) sum_(k=0)^(q−1) x^k/k! for x>=0. The expectation is

    F_q(log A) + (A/2^q) [1−F_q(2 log A)].

Indeed −sum log U_j has that Gamma law; split its integral at log A and rescale the remaining density by doubling the rate. For q=0 use min(1,A) instead. For two bulk surviving packets (R_1=R_2=0, B=1), the total variation tends to 3/16+log(4)/8, not 1−(3/4)^2. For two transition packets with R_1=R_2=1, it tends to 3/4. For the four-phase rail L=(3p−n)/4+O(1), so the square-root transition is measured from n/3, keeping the actual starting phase fixed. No new assertion on minimum centers or prime frequencies is needed.

## Three archive views

- [Two-level Gordian principal-ray thresholds](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/01-canon/theorems/THM-2251-two-level-principal-ray-threshold-and-exposed-geodesic-face.md): a single admissibility threshold can arise without determining how the result changes when contexts combine. Here the threshold acts on the product of local likelihoods, not on separate local decisions.
- [Joint Loewy depth of an Artin carrier](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/05-knowledge/results/absolute_shtuka_artin_carrier_axis_blind_loewy_20261210.md): every single axis can hide the joint invariant. The two-prime finite overlap is a small, explicit marked-observer analogue, not a statement about Artin carriers.
- [Burnside core-tail enumeration](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/04-computation/a000568_core_tail_ladder_codex.py): extract a sufficient kernel before combining the tail. Here the sufficient local packet is its positive-weight histogram plus the singular weight, not merely the number of surviving gap labels.
