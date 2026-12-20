# A parity register plus a ternary heat bit

**Exact cap-four model.** After the first absolute-difference row, encode a value by parity and a bit for nondivisibility by three. The parity follows Rule 90. The second bit XORs except when both parents carry it; in that case the child copies the new parity. Together the two bits recover the integer exactly.

[Witness and update law](https://github.com/eliottcassidy2000/math/blob/c74f49c6335f943819ef6048246d02e46fee47e5/research/shannon-gilbreath-cap-four-marked-swap-and-heat-automaton.md). Even ordered Euler labels, both named end gaps, span and the entire multiset can agree at the first failing cap: one adjacent 1↔3 swap changes cooling. The shadow came from consecutive primes, but the two lifts were synthetic. This does not keep the mod-60 wheel, which is a separate mark.
