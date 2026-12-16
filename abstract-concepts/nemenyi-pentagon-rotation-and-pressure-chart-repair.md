# A physical Neményi pentagon: rotate the net, not just the readings

This continues the [prior Neményi–Mac Lane conductor pentagon](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/nemenyi_mac_lane_conductor_pentagon_20261209/README.md), the [five-parameter stress derivation](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/five_stress_connection_atlas_20261112/STRESS.md) and the [three-amplitude/two-pressure Petersen atlas](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/golden_petersen_nemenyi_integral_pentagon_20261209.md). It uses the local, body-force-free compatible stress theorem attributed to [Neményi](https://doi.org/10.1002/zamm.19330130506) and the distinction in [Mac Lane's associativity paper](https://www.mscs.dal.ca/~selinger/papers/papers/graphical-bib/public/MacLane-natural-associativity-and-commutativity-1963.pdf) between reassociation and return. The archived angular companion read keeps the normalized direction q/λ. Below keep **both** signed amplitude λ and mean pressure p, from the same physical stress.

## Fixed-net rotation fails, with one precise missing coordinate

Use the chart with h=(Z')²=z, locally Z=(2/3)z^(3/2) on an annular chart. Around zero the chart may change by sign, but h, the unordered net and the stress below are single-valued. Its stress family is

    λ=A|z|²+2 Re(Bz)+C,
    q=zλ,
    p=p0 − Re(bar(B) z² + (2/3)A z³) ,

where A,C,p0 are real and B is complex. These are the archived normal-form parameters, with p from integrating h(Az+bar(B)). Work where λ≠0 if the trajectory directions must be uniquely defined; the linear sample-space calculation still describes the fields at zeros.

At the regular pentagon z_j=ζ^j, ζ=e^(2πi/5), write the full sample record as

    λ_j = U + 2 Re(B ζ^j),           U=A+C,
    p_j = p0 + Re(V ζ^(2j)),         V=−bar(B)−(2/3)A.

Indeed the cubic pressure harmonic aliases to frequency −2 on five sites. The harmonic carrier of all records (U,p0,B,V) is real six-dimensional. The fixed-net records form exactly the hyperplane Im(V+bar(B))=0, so they are still five-dimensional, not six. Shifting both records by one site sends (B,V) to (ζ B,ζ² V), and **does not preserve this hyperplane**.

The largest subspace of physical fixed-net records stable under the cyclic shift consists exactly of constant amplitude and constant pressure (dimension 2). The smallest shift-stable enlargement is the whole six-dimensional carrier. More finely, the intersection of any k different shifted record planes from the five has dimensions (5,4,3,2,2) for k=1,...,5, and any two distinct planes span the carrier. Proof: the shifted equations are Im(ζ^(2j)V+ζ^(−j)bar(B))=0. Because the four nonconstant Fourier frequencies ±1,±2 are distinct and present, the only real linear relation among all five equations is their sum. Any proper subset is independent, forcing B=V=0 once four equations are present. The two individual scalar channels do close under shifts, but their shared relation does not. The extra dimension needed by their joint record is a pressure quadrature linked to the amplitude, not an extra Neményi parameter for fixed h.

## An actual rotating net supplies the missing comparison

With the pullback z→ζ z, set

    p_new(z)=p(ζ z),   q_new(z)=ζ² q(ζ z),
    λ_new(z)=λ(ζ z),   h_new(z)=ζ³ h(z)  for h(z)=η z.

For the last identity interpret the multiplier as h_new(z)=ζ²h(ζ z)=ζ³η z. The equilibrium equation q_barz=−p_z transforms consistently and p_new is harmonic. Each step is therefore a physical map to the next net h=ζ^(3j)z, not an unsupported return to the initial net after one shift. It even preserves the full real stresses through an Airy potential on a simply connected comparison patch using the normal form. The five net phases and the complete sample record can be carried as marked intermediate states. Compose the five single-step comparisons grouped into four blocks of lengths (1,1,1,2). As graph spans, all five parenthesizations are canonically the same list of intermediate states; hence the two paths in Mac Lane's pentagon agree. The five-step physical return also happens to be identity, for the separate reason ζ⁵=1. Canonical reassociation never licenses dropping the net phase and declaring the four missing fixed-net directions coherent.

## A pressure-chart defect and a one-site repair

Rotate the site pentagon by a real angle φ, so z_j=e^(iφ)ζ^j, still in h=z. Take any three distinct amplitude sites and read pressure at the complementary pair {i,j}. The amplitude samples recover U and complex B: a nonzero affine-linear real function on the unit circle cannot vanish at three distinct points. After subtracting the known B-term, the two pressure readings determine A and p0 exactly when

    Re(z_i³) ≠ Re(z_j³).

So every one of the ten charts is invertible unless φ is an integer multiple of π/15. At an exceptional angle, exactly two pressure pairs fail. To see this, equal cosines at distinct sites require i+j≡k mod 5 for one fixed k; the involution i↦k−i has two pairs and one fixed point. The pairs are disjoint, hence the two failed chart vertices are adjacent in Petersen. At φ=0 the failed pairs are 14 and 23. Only **four of the twelve** Petersen chart pentagons survive using no added readings: each deleted vertex lies on six pentagons and their common edge on four, so 12−6−6+4=4. One survivor is 01→24→03→12→34→01.

One shared supplementary pressure reading, at the fixed point of i↦k−i, repairs both bad charts. Its cubic cosine differs from both failed values, since a level of cosine can contain at most two of the five sites. Use that reading and either existing pressure value to recover A,p0. No extra data cannot repair a rank-four chart, so this is sharp for the affected charts, and one shared named scalar suffices. After repair, the true chart transitions come from the common five-dimensional field, and agree integrally as linear identities over any coefficient field where the stated pivots are invertible. A geometric Petersen cycle of such chart changes is closed by the common source; the literal Mac Lane pentagon above is about regrouping the four spans, not identifying either cycle based on its length.
