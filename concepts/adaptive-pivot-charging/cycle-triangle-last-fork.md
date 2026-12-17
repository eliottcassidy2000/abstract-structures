# Cycle versus triangle at the last fork

**Recognize:** a one-sided target, m compulsory Boolean bits, and a pair of optional bits of which at least one must agree with the target. One response may be wrong; all physical probes are XORs.

**Translate:** tie the two optional differences on a linear slice to force rank m+1. A shortest possible honest prefix of length m+2 then has an even-weight image. At the last discrepancy fork, its two-position response words force the only remaining physical query to equal the last one. A seven-cycle in the six-variable case actually attains this obstruction: check once more at the discrepant edge; if a physical check cannot be repeated, replace it by a two-edge detour. The independent cut crossings prevent one wrong response from masking a bad assignment. Sharp counts m+3 versus m+4 for m≥3, with at most two touched bits per check.

**Do not transfer:** this is separation of the actual target from bad candidates, not full classification of the other good assignments. It protects readout, not arithmetic provenance of the bits. [Proof, Gilbreath application, and replay](https://github.com/eliottcassidy2000/math/blob/5d31f403355b32c4a7c95926a043282623d95996/research/gilbreath-six-toll-sharp-adaptive-cycle-readout.md).
