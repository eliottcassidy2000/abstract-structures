# Equality in the eight-site Klein pencil bounds

Use the [whole-chart erasure spectrum](https://github.com/eliottcassidy2000/math/commit/2ff9a8a0d53f07afd0d304a3eea07f3de428781c). The 35 complementary classes of rank-four masks on eight sites are the lines of PG(3,2); each class has two physical masks. A bank works with k survivors iff each pencil has weight at most k−1. The following classifies equality at k=3 and k=6, not just the size.

## Six survivors: all 55-mark optima come from one symplectic form

At size 55 there are no omissions and exactly 20 doubled lines: the doubled lines form a maximum no-pencil set by the proof of the spectrum theorem. At each point P they give a four-cap of directions in its quotient Fano plane; the other three directions form a quotient line. Thus the 15 undoubled projective lines induce, at each point P, one projective plane H_P containing P, with Q in H_P iff the line PQ is undoubled (for Q≠P).

This adjacency is symmetric. For a nonzero binary vector x representing P let f_x be the unique nonzero linear functional vanishing on H_P, and set f_0=0. For all x,y, symmetry gives f_x(y)=f_y(x), because the functionals take only values zero and one, including f_x(x)=0. Therefore for all x,z,y,
f_(x+z)(y)=f_y(x+z)=f_x(y)+f_z(y).
So B(x,y)=f_x(y) is bilinear and alternating. It is nondegenerate because f_x≠0 whenever x≠0. Conversely every nondegenerate alternating B gives the optimal bank by doubling exactly its 20 non-isotropic lines. Thus no other equality case exists, apart from the independent choice of physical representative on the undoubled classes.

The same argument classifies every 20-mark optimum for k=3: its earlier bound precludes doubles at equality; the selected classes are exactly the non-isotropic lines of a unique symplectic form. In each case there are 28 possible forms on the fixed binary vector space (|GL_4(F_2)|=20160; the symplectic stabilizer has size 720, by counting ordered symplectic bases). The physical banks number respectively 28·2^15 and 28·2^20.
