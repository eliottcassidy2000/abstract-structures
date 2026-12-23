# Ferrers depth versus area in a physical tournament flip clock

[S221 proof](https://github.com/eliottcassidy2000/each-problem/commit/3d1fc84cac64531e2bccabce23667d10a607ab1e): one-apex tournament tape's legal adjacent 10→01 physical reversals implement Rule184. Label particles, d_i=zeros right of particle i. The time-optimal parallel schedule has T=max_{d_i>0}(d_i+i) with zero-based index, while total flips=sum d_i. The min-plus recurrence p_i(t+1)=min(p_i(t)+1,p_(i+1)(t)-1) preserves the named particle order and dominates every legal partial schedule. Hence one Ferrers diagram carries two inequivalent resources: anti-diagonal reach versus area.

Marked random tapes give a precise continuous correspondence: fair iid time centered n/2 and scaled sqrt(n) tends to chi_3/2, versus Brownian-bridge maximum when the particle count is fixed. This is a literal discrete-to-continuous spectrum with different boundary clocks, not a Rule30 or Collatz convergence theorem.

Related: Gilbreath's Young first-hit boundary, S217 run-defect compression, S214 positive deletion increment, and previous simplex/polygonal interpretations of staircase dimensions.