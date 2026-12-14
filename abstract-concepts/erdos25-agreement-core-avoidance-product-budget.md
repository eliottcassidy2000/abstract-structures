# Independent guard subboards admit a single additive avoidance budget

A refinement for independent components of [the agreement-core guard construction](https://github.com/eliottcassidy2000/math/commit/7ad300ba20402fefeac09b843deba21961909187). Suppose the original board is a union of subboards on disjoint prime banks, with uniformly at most D agreement marks per original row within a bank. The stated packing lemma in each bank bounds finite optimum M_i by 2(D+1) log(1/q_i), where q_i is its Haar avoidance probability.

The avoidance of the full union is q=∏q_i. If q<=ε the full-space guard works. Otherwise all q_i>0 and

    Σ_i M_i <= 2(D+1) log(1/q) < 2(D+1) log(1/ε).

Thus solve and round the covers bank by bank (or exhaust finitely within each bank), and the sum of their first-stage reciprocal bills is O_D(log(1/ε)), not that bound times the number of banks. The dual rounding and diagonal exhaustion are exactly the marked compatible-cover argument. This union may have countably many components; one global assignment of each row to a covering guard is still available.

More generally the estimate holds for any components whose avoidance events are independent in Haar, whether or not they come from disjoint bank names. One can place accuracy demands before summing guards: for a guard of width w_f and any conditional error δ_f its absolute error is at most w_f δ_f. The absolute bill of its inductive cover is likewise w_f times the conditional bill. In particular a common δ=ε/(1+S) suffices for a countably infinite union, since the first-stage bill S is summable. Activation preserves the finite guard-tail bound as in the linked theorem.

This is an allocation refinement, not an improvement of the worst-case log exponent for a single unrestricted component. It exposes the additive budget −log(q) that should be preserved when combining independent proof charts; the count of charts alone overprices the operation.
