# Gilbreath driver error: nearest marked fold

Start from the [periodic marked death clock](gilbreath-periodic-marked-death-clocks.md). If the driver word is only approximate, a marked pair of heights has an exact robustness budget without fixing its reflection signs. Record its unperturbed midpoint c at each fold e. The cheapest total absolute change in the driver word that merges the pair is the smallest |c−e|. For final distance strictly below 2r, use the smallest max(0,|c−e|−r+1), provided the initial distance is at least 2r and of even parity. This works under one fixed height cap: the minimizing edit moves e towards c, not beyond the cap.

**Why this is sharp:** errors move each height by at most their cumulative absolute size; the midpoint has the same bound. A single edit at the closest fold attains the bound. This governs the loss of one marked distinction, not simultaneous full-bank reset. A physical prime packet must still supply the total error estimate; periodic wheel labels do not supply it.

[Proof and exhaustive replay](https://github.com/eliottcassidy2000/math/blob/0174282ff85dfc4acfda1fdf3a20db2acc6464f5/research/gilbreath_sharp_total_driver_error_margin_20261214.md).
