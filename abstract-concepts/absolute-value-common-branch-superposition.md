# Common-branch additive superposition

**Carrier.** A reference signed scalar and independent choices of signed increments. Before taking an absolute value, collapse all effects of the *same* source (for a difference, subtract its two parent contributions). Then track the minimum and maximum signed corner across *different* sources. When the range stays on one closed half-line, absolute value transports additive edits exactly. With binary flips, the only other exact case is a sole nonzero source.

**Obstruction.** Baseline 1 and two shifts −1: each singleton changes the output by −1, but changing both leaves absolute value 1. The signed crossing, not overlap by itself, causes the failure. With baseline 3 the same shifts are safe, even though both feed one child.

**Preserves / forgets.** Preserves independent completions through a nonlinearity whenever its active branch agrees. A failed test rules out additive superposition at that cell, not the underlying certificate: group dependent choices, enumerate, or use an outer envelope. [Gilbreath finite replay](https://github.com/eliottcassidy2000/math/blob/4fc305f1a20cdb24fc24f7cb868e896a7d12f1fb/research/heraclitus-gilbreath-row110-signed-switch-coarse-seed.md).
