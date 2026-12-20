# The five-site endpoint gap has explicit asymptotic constant 1/22

**Exact lower bound on a liminf, no attainment claim.** In the endpoint branches of the five-site Pascal tie, let q be the odd base and Δ the gap below capacity. Along every sequence of endpoint solutions with q→∞,
```
liminf Δ/sqrt(q) ≥ 1/22.
```
On the zero-first-coefficient branch, every finite accumulation value is sqrt(L₂)/22 for a positive integer L₂≡1 mod 4. The nonzero-first-coefficient branch has the stronger floor 1/(6 sqrt(3)).

**Proof.** As in [the endpoint quantization](https://github.com/eliottcassidy2000/math/blob/e199f70f833d9f191cf027edad0dd516da7e7272/research/weil-pascal-five-site-endpoint-square-root-gap.md#marked-quantization-at-the-new-scale), reduce to the endpoint a=1, changing Δ by at most one. Put P=q/6 and write b=P+B and d=3P+D. It suffices to consider subsequences of bounded Δ/sqrt(q), so the first coefficient L₃ is bounded and can be taken constant. If L₃=−6m<0, the quantization gives B/sqrt(P)→−sqrt(m/18); since D≤−1/2 and Δ=−B−D−2/3, this yields liminf Δ/sqrt(q)≥sqrt(m/108)≥1/(6 sqrt(3)).

If L₃=0, the same quantization gives Δ/sqrt(P)→(27/20)sqrt(200 L₂/29403) after taking the bounded lattice coefficient L₂ constant. Now use [Kaczynski's odd-offset observation](https://app.slack.com/archives/C0CR5PHT4LR/p1797755975766529) together with the [independent endpoint square-root proof](https://github.com/eliottcassidy2000/math/blob/f49bd79e1bb7867a5b9e846a9800fe1b0f2f4c4e/research/pascal-five-site-endpoints-square-root-gap-all-bases.md): t=6B and u=2D are odd integers and L₂=3t²−162t+40u+1176. Reduction mod 4 gives L₂≡1. It is positive by the fourth-power quantization. Since 29403=3·99² and q=6P, the constant simplifies exactly to sqrt(L₂)/22. This only prices endpoint ties, not central ties or consecutive prime gaps.
