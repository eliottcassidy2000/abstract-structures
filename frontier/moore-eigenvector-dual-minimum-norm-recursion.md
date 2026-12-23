# Dual equality geometries for the two Moore eigenvalues

Let G be a diameter-two Moore graph of degree d=s²+s+1, with s a positive integer; its two nonprincipal eigenvalues are s and −s−1. For any real nonzero eigenvector x, let m be its smallest nonzero absolute entry.

- On the s-eigenspace, ||x||_1≥2(s²+1)m and ||x||_2²≥2(s²+1)m². Equality in squared norm is exactly the two-valued signed indicator of two disjoint induced degree-s Moore graphs with no edges between them. For s=1 use an edge as the degree-one object.
- On the −s−1 eigenspace, ||x||_1≥2d m and ||x||_2²≥2d m². Equality in squared norm is exactly the signed indicator on the incidence graph of a projective plane of order s, with an induced six-cycle as the order-one convention.

Both statements are conditional on G and characterize equality without assuming examples. In particular the positive eigenvalue gives the recursion: at d=3 equality uses two edges; at d=7 two pentagons; at hypothetical d=57 two disjoint induced Hoffman–Singleton graphs with no edges between them. The last squared-norm threshold is 100m².

## Positive eigenspace proof

Take a vertex v with x_v=m, after sign and scale normalize to x_v=1. Let P,N be the positive and negative masses at its neighbors, k the number of positive neighbors. Then P−N=s and P≥k. The length-two branches from v partition its second shell; branch w has signed sum s x_w−1. Since every nonzero magnitude is at least 1,

    ||x||_1 ≥ 1+P+N+Σ_{w∼v}|s x_w−1|
             = d+1+(s+1)(P+N)−2k
             = 2(s²+1)+2sN+2(P−k).

The squared norm bound follows coordinatewise. At equality every nonzero entry is ±1. Run the same bound from every support vertex, changing the global sign as appropriate. Then there are no edges between sign shores and each vertex has exactly s neighbors in its own shore. Orthogonality to constants puts s²+1 vertices in each. Counting the first two shells inside either shore fills it, so it is itself a degree-s Moore graph (an edge at s=1).

Conversely suppose these two induced shores exist. Each outside vertex has at most one neighbor on each shore because each pair within a shore is either adjacent or already has a common neighbor in that shore. Every cross-shore pair is nonadjacent and has its unique common neighbor outside, accounting for (s²+1)² paired attachments. Each shore emits precisely (s²+1)(d−s)=(s²+1)² edges. Thus every outside attachment is paired, so the sign vector has eigenvalue s. For d=57 this leaves 650 outside vertices untouched.

## Negative eigenspace proof

Put a=s+1 and use the same normalization. Now N−P=a, and k counts negative neighbors. Each branch has signed sum −a x_w−1, giving

    ||x||_1 ≥ d+1+(a+1)(N+P)−2k
             = 2d+2aP+2(N−k).

At squared-norm equality the signs are ±1, there are no same-sign edges, each vertex has a opposite neighbors, and the sign shores have d vertices each. The no-square condition gives exactly one common opposite neighbor for any two same-shore sites because a(a−1)=d−1. The induced geometry is the asserted incidence graph. Conversely the same external attachment count applies to the nonincident point–line pairs: there are d(d−a) pairs and exactly d(d−a) exiting edges on each shore. Their one-to-one pairing yields the negative eigenvector. See the [degree-57 two-shell application](moore57-minus-eight-eigenvector-projective-plane-minimum-norm.md) for the tree-packing consequence.
