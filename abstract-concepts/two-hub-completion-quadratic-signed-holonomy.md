# Signed interaction cycle obstructs two-hub cut completion
Definition: Hamilton path count as Boolean objective on uncertain orientation bits incident to two hubs.
Preserved data: named pair mixed-difference signs, even when each is constant across all contexts.
Loss / sidecar: one-apex cut reduction cannot retain a positive sign product around a frustration triangle. Each separate pair may be flipped to a negative quadratic, yet the simultaneous flips cannot.
Proof move: five-site three-free-bit physical witness, H=3+6x+2y+6z−2xy−2xz+2yz; signed cycle product positive, invariant under bit complements. Auxiliary minimization preserves submodularity, so no exact cut form.
Typed links: [one apex cut](https://github.com/eliottcassidy2000/each-problem/commit/c202cc08ba89575d299e01afcf8d5f3785edb698), [vertex-cover loss](https://github.com/eliottcassidy2000/math/commit/2c41aeb23a44f3398a6abe386d0e4584887bef8c), [marked pair exchange](https://github.com/eliottcassidy2000/math/commit/f86aaf2ec2a57e9a61c7c65bbcf9f5986a3392f9). This is signed switching holonomy, not an NP-hardness proof.
Next test: fixed two-hub optimization by an algorithm other than an exact submodular graph-cut representation.

Source proof: https://github.com/eliottcassidy2000/math/commit/a1c5ea50a2137aac8e95590171a871183403c1ae
