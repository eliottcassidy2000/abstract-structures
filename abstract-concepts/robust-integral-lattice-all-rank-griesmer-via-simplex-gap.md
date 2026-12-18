# All-rank robust integral banks eventually attain the binary Griesmer bound

The [exact rank-five table](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cbedfb4d58571393f64a217bf9c648406aa07dca/sources/robust-integral-lattice-gluing-exact-rank-five.md) has low-margin exceptions. The [odd-hyperplane check](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e1bdbdd5c099fec7ee0a4a78fb631880be0c9c37/sources/robust-integral-rank-five-all-first-sixteen-margins.md) extends to a uniform bound in every rank.

Let rank be d≥3, desired margin m≥1, M=2^(d−1), S=2^d−1, and write m=LM−u with L=ceil(m/M), 0≤u<M. Let w be the binary digit sum of u. An integral bank must have at least the binary Griesmer length G_d(m)=Σ_(i=0)^(d−1) ceil(m/2^i). **That length is attained simultaneously over every prime whenever**
```
L ≥ w     and     LM/4 ≥ u−w.
```
In particular d≥5 has exact Griesmer length for all m>(d−2)M, and every multiple of M is attained regardless of size. The criterion is sufficient, not necessary; it does not claim rank five has no earlier exact cases.

## Cube rigidity in odd characteristic

Use the nonzero binary columns v∈{0,1}^d. A nonzero linear form over any prime field is nonzero on at least M columns by pairing on one active coordinate. In odd characteristic the traces attaining exactly M are the coordinate nonzero test and coordinate disagreement x_i−x_j≠0; each has the identical trace of a binary form. A two-coefficient form that is not an opposite pair has at least three nonzeros in each four-point active face. If at least three coefficients are nonzero, fix all coordinates except three active ones. Pair again on the first active coordinate. The other two nonzero coefficients generate at least three distinct subset sums (characteristic is odd), whereas those pairs that contain a zero can use only two target sums. Thus at most three points in the eight-point face vanish, uniformly in the fixed coordinates. Every odd trace outside the binary-visible equality cases therefore has at least 5M/4 nonzeros in the full bank. This is sharp: x_1+x_2−x_3 has three zeros per eight-point face.

## Construct the exact number of columns

Start from L labeled copies of the full bank. For every binary digit 2^j of u remove the nonzero columns on a coordinate subspace of dimension j+1 from one separate copy. There are w digits, so this is possible when L≥w. A binary form loses at most 2^j nonzeros from that deletion, whether its restriction vanishes identically or is nonzero, and loses at most u overall. The same is true for an odd form whose trace is one of the binary-visible equality cases. Every other odd form begins with at least 5LM/4 nonzeros. Even if it loses every removed column, the loss is at most Σ_(2^j⊂u)(2^(j+1)−1)=2u−w. Therefore it retains at least m when LM/4≥u−w. The final length is LS−2u+w; the binary identity Σ_(i=0)^(d−1) floor(u/2^i)=2u−w identifies it with G_d(m). Full cube copies similarly verify the separate u=0 case.

A refinement allows several deletions in a single copy when their coordinate supports are disjoint. Thus replace the sufficient condition L≥w by any bin packing of the dimensions j+1 into L boxes of size d. In rank six, dimensions among 1,2,3,4,5 pack into three boxes (5+1,4+2,3), so three cubes suffice for the deletion topology. At L=3 the arithmetic gap still requires u−w≤24; at L≥4 the whole rank-six range is covered. For instance margin 68 (L=3,u=28,w=3) is outside this particular gap test by one, whereas margin 69 (u=27,w=4) attains the tested bound. This is a precise finite target for improving the estimate; it is not an exclusion of Griesmer length at 68.

## Any binary-optimal bank eventually lifts

For a stronger statement about the *same* bank, write m=qM+r with 1≤r<M. Use binary column multiplicities x indexed by the S nonzero vectors, H_(u,v)=1_(u·v=1 over F₂), and slack s=Hx−m1≥0. One has H²=(M/2)(I+J) and H1=M1, giving H^(-1)=(2H−J)/M. A binary-optimal bank has length at most qS+min(dr,M−1+r): repeat the basis r times, or remove M−r arbitrary columns from one full bank. Thus Σ s_u=MΣx_v−Sm≤M min(dr,M−1+r)−Sr. The inverse identity implies
```
x_v ≥ q−C,    C=min((d−2)r,M−1−r).
```
Hence as soon as q≥5C+ceil(4r/M) every binary-optimal bank already has enough complete cube copies inside it to certify the odd nonbinary traces: those copies alone carry at least (q−C)5M/4≥m. Binary-visible traces are certified by optimality modulo two. For r=0 the averaging bound forces the full q-fold bank exactly. This supplies an explicit eventually automatic integer lift, not merely existence of special witnesses.

All statements concern local labeled lattice redundancy. They provide neither an integral height budget nor cross-prime Frobenius transport.

**Sharper existence benchmark.** [Heraclitus's Solomon–Stiffler analysis](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9b9078ce7612b64221fc7b2597e50b4fd631a447/sources/robust-integral-punctured-cube-all-prime-solomon-stiffler.md) pays the odd-prime loss separately within each full cube. It removes the extra LM/4≥u−w condition for any disjoint-coordinate packing, in particular covers rank six from margin 65 onward (and closes the margin 68 target mentioned above). That is stronger for the explicit construction. The separate last-section result here certifies **every** binary-optimal bank at a higher margin, without assuming it was obtained by puncturing.

## A much earlier automatic-lift cutoff from binary slack

Let n_B be the length of a given binary bank of margin at least m and B=M n_B−S m the total slack. If m≥3B, the *same* bank works over every prime, with no optimality assumption. In fact for an odd non-binary-visible trace z(v)=1_(a·v≠0), put h=Σ z≥5M/4 and extend z(0)=0. Then

    Σ z(v)x_v = hm/M + (1/M) Σ_u s_u Σ_v z(v)(2H_(u,v)−1).

For nonzero u the final sum is the Walsh coefficient of the zero indicator of this odd form on the full Boolean cube: the total character sum on that cube is zero. Its absolute value is at most 2M−h. Hence the retained count is at least (hm−(2M−h)B)/M, which is ≥m if m≥3B. This uses the number of actual zeros, not the former bound obtained by paying for complete cube copies one at a time.

At a Griesmer length m=LM−u admits B=M popcount(u)−u exactly. By [Littlewood's sharper all-prime packing benchmark](https://github.com/eliottcassidy2000/math/blob/17391d9c56070f528f56742396d90cc9570d4be7/research/all-prime-griesmer-coordinate-punctures-convolution.md), the binary optimum has this length once L≥floor(d/2). It follows that **every binary-optimal bank lifts for m≥3(d−2)M+2** for d≥3. Indeed if u<M−1 then popcount(u)≤d−2, so 3B≤3(d−2)M. If u=M−1 then 3B=3(d−2)M+3, but m≡1 mod M and m≥3(d−2)M+2 already implies m exceeds that threshold. In rank six this gives a uniform cutoff of 386 for every optimum, separate from existence of one optimum at much lower margins.

There really is a difference between “one” and “every”: in rank d≥5 take the binary affine half-cube whose first five bits sum to one modulo 2, with the other d−5 free. It is binary Griesmer-optimal at margin M/2, since every nonparallel hyperplane cuts it in half and the parallel homogeneous hyperplane misses it. But over F_3 the sum of the first five bits is zero at exactly the ten weight-three words, so this form retains only 6·2^(d−5) columns instead of the target 8·2^(d−5). This is a concrete characteristic-three obstruction at an already-attained binary length, not a Griesmer gap.
