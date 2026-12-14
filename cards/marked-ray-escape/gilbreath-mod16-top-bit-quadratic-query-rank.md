# The joint mod-16 wall bit has an exact adaptive linear-query cost

The [mod-16 gate certificate](https://github.com/eliottcassidy2000/math/blob/839c28ac6f3d65d9ca059fccc872d100f338e4ca/research/gilbreath_dyadic_wall_mod_sixteen_joint_gate_certificates_20261214.md) describes physical **individual-sign** certificates by vertex covers. If a read may instead take a parity of several named gates, the exact cost is different and is controlled by the alternating matrix of the quadratic bit.

After subtracting the flat answer and dividing by four, write the correction as
```
             f(x)=Σ l_i x_i +2Σ_{i<j} q_ij x_i x_j mod 4 .
```
Let a_i=l_i mod2 and b_i=(l_i−a_i)/2 mod2, taking l_i in {0,1,2,3}. The low bit is a·x and the high bit is the Boolean quadratic
```
     Q(x)=b·x+Σ_{i<j}(q_ij+a_i a_j)x_i x_j .
```
Indeed the carry from adding the odd individual terms is floor((Σ a_i x_i)/2) modulo two, equal to the parity of their unordered pairs. Thus the high-bit polar matrix is **not** just the interaction graph: toggling the low-bit term can add a complete graph on its support. This is the paired four-vertex comparison read rather than two independent low bits.

Here is the exact worst-case number of adaptive Boolean **linear** queries needed to compute a quadratic Q. Let its polar alternating matrix have rank 2t and radical R. If Q−Q(0) is nonzero on R, the cost is t+1 (including t=0). Otherwise it is zero when t=0 and t+1 when t>0. In particular every nonconstant quadratic requires exactly t+1 linear queries.

For the upper bound choose a symplectic basis for the polar form and absorb linear terms on each symplectic plane by translations. One can write the quadratic, up to a constant, as the sum of t products of paired affine coordinates plus one possible linear form on the radical. Read one coordinate of each pair. The remaining answer becomes one affine linear form of the other coordinates, so at most one final query suffices.

For the lower bound a leaf of any linear decision tree is an affine subspace x+W, and constancy forces W isotropic. If the radical term is nonzero, W cannot contain all of R, so dimension(W)≤n−t−1 and at least t+1 queries are needed. If the radical term vanishes and t>0, a depth-t tree would have every leaf of dimension exactly n−t, hence all leaves of equal size. A nondegenerate quadratic on the 2t-dimensional quotient by R has counts 2^(2t−1)±2^(t−1) for its two values (multiply the bias of the t symplectic planes). Restoring R, neither count is divisible by 2^(n−t), a contradiction. This proves the claimed lower bound and works also when linear queries are chosen adaptively.

This computes the high bit; to read the *pair* of bits one may query the low form separately, giving an upper bound of t+2 and lower bound t+1 for nonconstant Q. Those bounds are for symbolic parity queries on the *same* frozen board. They do not imply the prime triangle supplies such probes, and they are not vertex-cover numbers for individual physical sign queries.
