# Theta selector: sharp split-band premium

In the mixed-depth gain-graph model, collapse the three internally disjoint paths to their labels and cheapest edge prices. If the close pair is together for v precision levels before splitting and w levels remain, the sharp common-versus-separate price ratio is 1+vw/(2v²+3vw+2w²). It peaks at 8/7 exactly at a balanced split, with prices in ratio 2:2:3. The exact additive penalty is the smaller of switching early or switching late.

A multi-block host made of bridges, cycles and theta blocks obeys the same 8/7 upper bound. Add an independent constant when aligning each new block at a cut vertex. This does not bound overlapping thetas inside a larger block or establish integral descent.

[Proof and replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cfe394840357c20aebdd04220c3465ec507f1179/research/lagrange-project11-theta-sharp-eight-sevenths-premium.md)