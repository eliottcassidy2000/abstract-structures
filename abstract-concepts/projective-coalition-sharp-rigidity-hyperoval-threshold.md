# Sharp line-multiset rigidity up to the dual-hyperoval threshold

The [projective-plane integer coalition theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/d9a372201fd8347f4ca21e404e124e1d0900add6/abstract-concepts/projective-plane-coalition-exact-eventual-residue-table.md) identifies the optimal total at positive baseline in PG(2,q). The [thin-slack classification](https://github.com/eliottcassidy2000/math/blob/7ec0128be4f1775010055c6de044976cf6fa91b0/research/projective-coalition-one-layer-dual-parabola-sharp.md#thin-slack-every-optimizer-is-an-actual-multiset-of-lines) gave a sufficient condition q≥t² for all optimizers to come from actual line multisets. The threshold improves to **q≥2t−1** in any projective plane. At the very next t in even order the only additional optimizers come from dual hyperovals.

Write the allowance as (q+1)a+r, where 1≤r≤q and t=q+1−r. Consider any weighting attaining the universal bound. Its line slacks h_L are nonnegative integers of sum qt, with all pencil sums divisible by q. In fact the pencil at P sums to q(a+1−u_P).

Call a line exceptional when h_L is not divisible by q. For such a line write h_L=qb+s with 1≤s<q. Each of its q+1 points must see at least q−s slack from other lines. Every other line is counted exactly once across these points, so qt≥q(b+q+1−s). In particular s≥q+1−t. The pencil congruence also says that each of those q+1 points must lie on a *second exceptional line*, and those second lines must be different. Therefore any exception forces at least q+2 exceptional lines and total slack at least
```
(q+2)(q+1−t).
```
For q≥2t−1 this exceeds qt. Thus every slack is divisible by q. Dividing by q gives the multiplicities of t lines, and the pencil formula recovers the original point weighting. Admissibility just requires each point multiplicity to be at most a+1.

## At the first even-order boundary

Let q be even and t=q/2+1. Now (q+2)(q+1−t)=qt. If any exception occurs, equality in every lower bound forces exactly q+2 exceptional lines, each of slack q/2, and all other lines of slack zero. Along each chosen line each point must lie on a second chosen line, and the other q+1 chosen lines meet it at distinct points. Thus these lines form a dual hyperoval: q+2 lines with no three concurrent. Conversely any such set produces an optimum with point weights a+1 off the selected lines and a on the selected lines, since every point on any selected line belongs to precisely two. So at this threshold every optimum arises either from a line multiset or from a dual hyperoval, with the two alternatives distinguished by the residue of line slack.

In PG(2,q) for even q this second class is nonempty: take all q affine lines y=mx+m², the line at infinity, and the vertical line x=0. Three of the first q cannot concur because a quadratic has at most two roots; the infinite directions are all distinct; and at x=0 squaring is injective. This is a marked realization of the first failure of the line-multiset inverse, not a failure of the numerical bound or a claim about global shtuka gluing.
