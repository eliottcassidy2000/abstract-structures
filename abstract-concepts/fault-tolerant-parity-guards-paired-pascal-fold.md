# Fault-tolerant parity guards: quotas, not just dual supports

In the [ordinary parity guard](gilbreath-parity-guards-as-dual-pascal-words.md),
the zeros need one dual contradiction. With e faulty zero reads they must
force e+1 disagreements with every permitted hot word carrying the trusted
odd pin. This changes the optimization. Do not confuse it with verifying a
fixed mixed-height certificate in the interval model.

At a dyadic seam either both halves always agree (merge their price lists)
or their difference is a smaller Pascal word. In the latter case one read
on each side buys one guaranteed disagreement: reading only one side
gives the adversary a choice to place the 1 on the other. The marked
position and its partner are charged separately. This gives an exact
polynomial weighted recurrence, with a single descent for equal costs.
For period 8 and bands through 3, guard costs at error budgets 0, 1, 2
are 1, 4, 7, with no parity guard at budget 3. Through band 5, one error
already makes the strategy impossible.

[Proof, construction, and 360 small checks](https://github.com/eliottcassidy2000/math/commit/0dd9bf658031e980f61d355836d07be76bdd2e16).
