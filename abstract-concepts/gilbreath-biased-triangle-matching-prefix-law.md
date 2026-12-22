# Biased triangle-and-matching erasure law

# The biased 1440-erasure prefix law

**Finite observer theorem.** In the six-phase 1440 witness, retain the seven-bit switch word but drop uniformity. This extends the [one-erasure average](https://github.com/eliottcassidy2000/math/blob/0db161b5ce7d2ff2c58b405ee503e3d7f6edbf87/research/gilbreath-1440-erasure-optimal-prefix-storage-13-over-8.md) and [ternary graph](https://github.com/eliottcassidy2000/math/blob/abfc27ec620ffd2015d8c367289240b2b4e3a850/research/gilbreath-1440-ternary-erasure-checksum.md).

Write motif labels T=(0,32,34), I=2, given by w & 34; background is w & 93. Motif masses are t_0,t_1,t_2,i, summing to 1. Assume the motif is independent of the background and bit 0 is conditionally fair given the other background bits. The other background bits need not be uniform or independent. Require zero-error decoding for ALL 128 possible words, even if their prior is zero.

Set m=min(t_0,t_1,t_2), and let s be the sum of the two largest of the four masses, including i in that sorting. The optimal expected separately stored binary prefix checksum lengths are

    nonlinear:  (3+m)/2,
    XOR-linear: min(2, 3-3s/2).

Uniform prior gives 13/8 versus 2. The asymmetry matters: the nonlinear budget depends on the smallest *triangle* mass; the linear budget depends on the two largest masses of the whole four-state palette.

## Proof: nonlinear

Match backgrounds by toggling bit 0. Within each pair of backgrounds, each triangle has three mutually adjacent vertices; matching bit 0 also prevents a color from using the same triangle label on both backgrounds. Thus a color can use at most two DISTINCT triangle labels plus one isolated label (the two isolates are matched as well). Conditional fairness bounds that class's mass by (1-m)/2. This works pair by pair even when the background probability is not uniform.

Order the triangles by mass a>=b>=c. On even background parity assign colors 0,1,2 to a,b,c; on odd parity assign them to b,c,a. Give the isolated motif color 0 on even parity and color 1 on odd parity. This colors even the supergraph obtained by filling all background-coordinate matchings: every actual cross-background edge flips exactly one background bit, and every motif edge lies in the triangle. Color 0 reaches the upper bound. Since the graph contains a triangle, a prefix code needs at least three possible codewords: there can be at most one word of length one; all other lengths are at least two. Consequently cost >=2-(1-m)/2 and (1,2,2) attains it.

## Proof: XOR-linear

A linear checksum must have nonzero image on masks 2,32,34, so its images on the two motif generators are linearly independent. Thus all four motif labels have distinct images. It must also have nonzero image L on bit 0. Conditioned on all other background coordinates, fair bit 0 pairs checksum outputs y,y+L. Each output gets at most half the sum s of two distinct motif masses. The unconditional output distribution is paired with the same fixed-point-free involution y->y+L. If its decreasing masses are (A,A,B,B,...), each <= s/2, then the vector (s/2,s/2,(1-s)/2,(1-s)/2) majorizes it: the first two partial sums are immediate, the third is 2A+B <= A+1/2 <= s/2+1/2, and the fourth is <=1. Sorting lengths and summing by parts shows the majorizer cannot increase optimal prefix cost. Its four-leaf Huffman tree is either balanced (cost 2) or a comb (cost 3-3s/2).

For attainability choose independent images for bits 1 and 5 in F_2^2. Let L be the XOR of the two largest-mass motif images, and assign L to every background bit. Every required single-bit difference and the coupled difference 34 then has nonzero image. Conditional fair bit 0 gives exactly the four probabilities of the majorizer, irrespective of the other background coordinates.


[Proof and finite verification](https://github.com/eliottcassidy2000/math/blob/23d7ba82014d952890bf541413db6b64b6445a49/research/fermat-gilbreath-1440-biased-prefix-checksum-law.md). This finite observer theorem distinguishes the triangle's minimum mass from the whole tetrahedron's top-two mass. No prime distribution or leading-wall renewal is established.
