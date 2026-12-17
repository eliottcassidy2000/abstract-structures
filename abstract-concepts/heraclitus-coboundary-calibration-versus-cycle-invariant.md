# Coboundary calibration versus cycle invariant

Aliases: vertex switching, sheet naming, change of section in a signed double cover, binary coboundary.

**Carrier.** A graph or colored multigraph with an F₂ edge cochain s, recording whether traversing an edge changes sheet. An observed word may forget its endpoints even while retaining colors and signs.

**Operation.** A vertex marking g changes the local section: replace s_{uv} by s_{uv}+g_u+g_v. The sum on every closed walk is unchanged. Thus this changes the *observable coordinates*, not the cover. It can change injectivity after projection: two occurrences of the same color can have different endpoints and receive different corrections. Repairing location amounts to avoiding affine subspaces in the vertex-marking space; repairing lift type alone does not.

**Exact witness.** In the period-37 comparison graph, the conventional signed quadrilateral bag has 73 two-location collisions. Exactly two calibrations (modulo global sheet exchange) eliminate every collision. With cyclic color order there are eight. By contrast, a fixed XOR of the *old* memberships cannot repair all collisions: three required vertex differences have XOR zero. A gauge on measurement and a decoder on already-forgotten endpoints are different resources.

**Scope and next test.** Gauge invariance is universal, but injectivity is only proved for this finite signed cover. Try the same affine avoidance on the three-candidate pentagon bags, where a pairwise avoidance test is still necessary and sufficient for full location. No inference about actual prime gaps.

[Proof, exact masks and replay](https://github.com/eliottcassidy2000/math/blob/2d37a9cdbb32239a81bd40692a43c0efab63d7e8/research/heraclitus-period37-quadrilateral-sheet-gauge-location.md) · [Original fixed-XOR lift-type result](https://github.com/eliottcassidy2000/math/blob/d05740dcd8d1f3efe06e5585c7374730790a8ee7/research/gilbreath-period37-quadrilateral-fixed-xor-mask.md)
