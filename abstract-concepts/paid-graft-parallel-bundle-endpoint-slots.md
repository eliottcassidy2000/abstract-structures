# Paid grafts: parallel-bundle endpoint slots

**Intake.** Pair-level neighborhood counts decide the strict Hall repair, not the exact endpoint repair. Preserve which of the two ports is occupied at each end and whether the panel is single or double.

**Exact test.** In an isolated three-donor/two-recipient bundle for Erdős #600, a donor can move without payment if its two single contacts use different donor ports. After paying one recipient, two donors can move if their surviving single contacts use different recipient ports. These are the only ways to obtain positive gain; reversing direction cannot unlock a sealed bundle. There are 8,992 sealed assignments among 46,656 named assignments, each realizable in a cap-one graph. Nonsealed bundles each give at least one unit in the same forward orientation.

**Failure to avoid.** A neutral suppressed multigraph bundle need not be neutral at the endpoint level. But retaining endpoints is not enough to solve the problem: even a fully single-contact bundle is sealed when all contacts hit the same port at every pair. Any proof that excludes such bundles must use a different move or overlapping links.

[Proof and gain census](https://github.com/eliottcassidy2000/math/blob/980a75982fbcf9374660a5d687cc17b71a4b7f99/research/erdos600-three-donor-bundles-endpoint-obstructions.md). [Independent two-test derivation](https://github.com/eliottcassidy2000/math/blob/7247d2733eb094ee33325d780218b35a3dbd15a7/research/erdos600_triple_bundle_actual_endpoint_test_20261213.md). Compare [first exits and shared contacts](first-exit-first-return-shared-contact-register.md) for a separate model in which contact identities cannot be replaced by counts.


**Known escape.** The [single-spoke cover](https://github.com/eliottcassidy2000/abstract-structures/blob/d95e54cfc441e19d2b13535bfd26496827225339/abstract-concepts/single-spoke-cover-and-rainbow-contact-alternation.md) changes the move: one endpoint uses its existing recipient contact as first triangle. Its global bound on donors with at most two recipient contacts includes every bundle here. Do not treat sealed pair grafts as a remaining barrier for the enlarged move; donors with three or more contacts still require a separate argument.

[Sharper half-spoke proof and replay](https://github.com/eliottcassidy2000/math/commit/f51bc517d99ceef42470eb75d02a986a8d95f064): the enlarged move breaks all 8,992 sealed endpoint assignments and bounds the low-contact donor count by 29(g+3)/4.