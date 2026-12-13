# A terminal wall bit selects a language, not just a residue

**Carrier.** The exact left boundary of an absolute-difference tape, capped at three after dividing all heights by a common wall divisor. Fix the top parity from the Pascal inverse and label each site clean ({0,3}) or intermediate ({1,2}).

**Two cases.** A terminal constant 1 at time k locks the left track: the rest of that row is an even 0/2 suffix, so all top choices past the finite prefix are free given parity. A last 1 at time k followed by zeros instead forces the entire depth-k row to be 1. A clean length-(k+1) input then forces 3, so the exact constraint is to disallow that run anywhere.

**Worked test.** A wall with eight observed entries, starting 0,0,1, has 32 cap-three completions if it then stays at 1 and 24 if it then stays at 0. Each tag gives one integer once the parity and address have been fixed. The zero-tail language has k+1 finite states; terminal one is a free binary tail.

**Cross-checks.** Extend the [all-one hidden cube](gilbreath-wall-linear-modular-observer-obstruction.md) using the [top ceiling grade flag](gilbreath-clean-run-newton-grades.md). Compare the [uncapped wall restart](https://github.com/eliottcassidy2000/math/commit/ec7e0a9f73968deb33af3886a0d88d2920753a01) for the common divisor and the [Pell predecessor census](https://github.com/eliottcassidy2000/math/commit/8a8188ea85649c8ecd37b86833dc00f6bdee0ece) for a different regular restriction. An arbitrary finite prefix can be spliced only after preserving its trailing clean-run length, not merely the total number of clean sites.

**Limit.** This is a joint inverse theorem for eventual tails, not an equivalence with arbitrary prime walls. [Proof, recurrence and replay](https://github.com/eliottcassidy2000/math/blob/0d554865a10898f454a43c6b55ac7df3580399b4/research/gilbreath-eventually-constant-wall-cap-three-language.md).
