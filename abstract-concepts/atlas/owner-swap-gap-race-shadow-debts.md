# Exact gap-race shadow debts

[Proof and bounded census](https://github.com/eliottcassidy2000/each-problem/commit/8e41214eb8e37263595ee2244c0af2a648613c43), S519.

Within observer-collision cell, both adjacent gaps are lower envelopes of affine functions. Right active speeds weakly decrease, left active speeds weakly increase. With initial owners r,l, nominal slack T_L−T_R is corrected exactly by two nonnegative debts Δ_R,Δ_L: slow runners can delay right arrival, fast runners can advance left deadline. Exact slack B−A=(T_L−T_R)−Δ_R−Δ_L.

On 4786 primitive rows (n≤6, max speed15), 3418 nominal wins fail after swaps, including 2965 strict before-next-collision predictions; every actual win was nominal. Both debts can fail alone. Full cell interval formula avoids explicitly sampling all owner switches. The global proof still must force one reset covering both debts.
