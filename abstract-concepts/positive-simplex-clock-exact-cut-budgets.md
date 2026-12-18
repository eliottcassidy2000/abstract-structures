# Positive simplex clocks: an exact directional budget region

**Inputs.** The [two-axis multiscale clock](https://github.com/eliottcassidy2000/math/blob/0cde797014ea2bb82bda2ce4c2c78d035f30bc01/research/integer-valued-triangle-artin-multiscale-gap-budget.md) tests each input axis. The [sparse exception charging card](../concepts/sparse-exception-charging/README.md) suggests looking for the exact quantity charged to multiple requests. For a cubic triangle there is a third two-level ray that changes the answer: the two input frequencies can be equal while the output differs.

**Carrier and statement.** Take a joint positive integer law on the simplex A₁+⋯+Aᵣ=N. A law on A₁+⋯+Aᵣ₋₁≤N has this representation by naming the slack as Aᵣ. For each nonempty proper subset S define U_S=∑_{i∈S}Aᵢ and F_S(t)=E exp(itU_S). On the quotient of frequency vectors by a common translation this is a two-level cut; S and Sᶜ give the same modulus. Define the integrated rejection budget
```
J_S = (1/(2π)) ∫₋π^π [−log|F_S(t)|]/(1−cos t) dt.
```
Nonnegative requests c_S can all be met (J_S≥c_S) **if and only if** some probability vector q on the r ports obeys c_S≤N min(q(S),1−q(S)) for every requested cut. This characterizes integrated budgets, not pointwise spectra. With mesh 1/M, divide J_S and N by M for physical units.

**Exact proof.** For U supported on 0,…,N, let f(z)=E z^U. Factoring its interior zeros a with multiplicity as normalized disk Blaschke factors B_a(z)=(z−a)/(1−āz), disk [Poisson–Jensen](https://webusers.imj-prg.fr/~antoine.chambert-loir/enseignement/2011-12/tngd/tngd.pdf#page=39) gives the Poisson integral of log|f| as log|f(ρ)|−∑ log|B_a(ρ)| for 0<ρ<1. Divide its negative by 1−ρ and let ρ↑1. The normalized kernel tends to 1/(1−cos t); near zero log|f(e^{it})|=O(t²) and elsewhere boundary-root logarithms are integrable. Thus
```
J = E U − ∑_{|a|<1} (1−|a|²)/|1−a|².
```
All interior roots, including 0, are counted. Applying the same formula to N−U gives J≤min(E U,N−E U). Necessity follows with qᵢ=E Aᵢ/N (N=0 is immediate). For sufficiency, allocate each of N independent unit ticks to a port with probabilities qᵢ. Then f_S(z)=(1−q(S)+q(S)z)^N. If q(S)≤1/2 this polynomial has no interior zero; for q(S)≥1/2 reverse it. Thus the single categorical clock simultaneously attains every cut bound exactly, even for overlapping cuts. Independence is a construction, not a lower-bound hypothesis. Numerical replay on 80 independently integrated binomial and dilated-binomial cases agreed to less than 4×10⁻¹³; the proof handles unit-circle zeros too.

**Cubic consequence.** For clocks X,Y with X+Y≤N, the rays (v,0),(0,v),(v,v) correspond to X,Y,Z=N−X−Y. A uniform integrated guarantee on all three is at most N/3 and the equally weighted categorical clock attains it. If suppression is at least exp(−bⱼ) on both signs of disjoint bands Iⱼ=[δⱼ,2δⱼ]⊂(0,π] on each ray, then
```
∑ⱼ (bⱼ/π)[cot(δⱼ/2)−cot(δⱼ)] ≤ N/3.
```
At small δ this is ∑ bⱼ/δⱼ≤πN/3 to leading order, improving the two-axis πN/2 bound only when all three rays are required. More generally the feasible integrated demands are a linear program in q, via both c_S≤Nq(S) and c_S≤N(1−q(S)). Unlike independent per-cut budgets, this detects simultaneous competition between different cuts.

**What is forgotten.** Log-integral optimality is not box-band optimality. The equal three-port categorical clock has near-zero log suppression Nt²/9+O(Nt⁴), not an N|t| law. For a multiscale rate, each step can instead independently split L−1 mesh ticks uniformly across each unordered pair of ports and add the results. The modulus factors over port pairs. In the no-alias range, if any pair has difference at least δ and all differences are bounded by Ω≤π, L=ceil(2π/δ) makes that pair factor at most 1/2 by sin(t/2)≥|t|/π for |t|≤π. The whole step costs C(r,2)(L−1) ticks, so allocating wⱼ of the shared time to each scale yields exp(−Ωᵣ(Nwⱼδⱼ)) up to an absolute rounding prefactor, with no new port. This does not identify the sharp leading pointwise constant or prove an arithmetic divisor statement.
