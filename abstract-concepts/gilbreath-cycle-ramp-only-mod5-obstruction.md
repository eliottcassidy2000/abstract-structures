# Only mod 5 can obstruct the optimal cap-minus-two ramp

Take H≡2 mod 3, H>2(n+1), and put B=2^floor(log₂(n−1)), C=n−B, with n≥2. The [optimal cycle ramp](https://github.com/eliottcassidy2000/math/blob/3a33d3f41895cab2fd0fbd53559d8b8e3b4ebb2b/research/lagrange-gilbreath-near-top-cycle-walk-mod-three.md) is
```
H−B, H−B+1, …, H, 1, 2, …, C.
```
It has apex H−2 and achieves the optimal smaller-endpoint score C. Its all-prime admissibility requires **no growing primorial**. For n≥5 it is admissible iff either C=1, or H is 0, 2, or 4 modulo 5. At n=2 or 3 it is always admissible in the stated cap class, and at n=4 the only obstruction is H=3 modulo 5. In particular caps linear in n suffice to attain the optimum in the congruence model. This does not establish actual consecutive-prime copies.

## The two completed-square images

Mark the site just after gap H as zero in half-gap coordinates. Its left offsets over j gaps are j(j−1)/2−jH, and its right offsets are j(j+1)/2. Under the same affine change of residues z=8·offset+1 modulo an odd prime q, the containing sets become

    right: squares,
    left:  squares − D,   D=4H(H+1).

Even the two full sets fail to cover every residue if there is a z such that both z and z+D are nonzero nonsquares. When D=0 this gives (q−1)/2 misses. Otherwise the count is
```
(q−3+χ(D)+χ(−D))/4.
```
Indeed, expand the sum of (1−χ(z))(1−χ(z+D))/4 over all z. The mixed character sum is −1 (complete the square, or count x²−y² as a nonzero constant). Subtract the two terms at z=0,−D. The count is positive for every q≥7. At q=3, H≡2 gives D=0. Thus only 5 remains.

For q=5, both full images cover the field exactly when D is a nonsquare, i.e. H=1 or 3 mod 5. If C≥2 the three right parameters j=0,1,2 already fill the right image. If B≥4 the left parameters j=0,…,4 fill the left image. This proves the exclusions for n≥5, C≥2. If C=1, the two right sites contain the common origin, so a left image of size at most three and the two right sites cannot fill five residues. At n=4 use left j=0,…,3 and right j=0,…,2: H=3 yields all residues, and H=1 does not. The same calculations also give exact missing-residue counts whenever both arms contain a full period modulo q.

Thus the undeformed optimal ramp works in whole fixed residue classes, even though a sufficient CRT construction that imposes H=0 at every large wheel prime obscures this. The arithmetic here is about residue support, not a claim on prime-tuple realization.