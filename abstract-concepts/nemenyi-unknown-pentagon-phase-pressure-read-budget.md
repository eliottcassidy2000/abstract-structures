# Recovering the hidden Neményi pentagon phase: exact and stable pressure reads

The [fixed-net pentagon and pressure repair](nemenyi-pentagon-rotation-and-pressure-chart-repair.md) carries the phase as a mark. This companion asks how to **recover** the mark, given exact unit-pentagon amplitudes and pressures, and then prices error in the added pressure reads. Use the same local Neményi field, with h=ηz, η=ζ^j and ζ a primitive fifth root on the unit circle. Write λ=A|z|²+2Re(Bz)+C and p=p₀−Re(η bar(B) z²+(2/3)η A z³).

The five unit sites give U=A+C, B, p₀ and V=−η bar(B)−(2/3)bar(η)A by discrete Fourier readout. A phase is compatible exactly if

    Im(η V + η² bar(B))=0.

These five real tests on (B,V) have only their sum as a relation, since their Fourier modes are ±1 and ±2. A nonconstant record has at most three compatible phases, and each specified triple occurs: its constraints have rank three, leaving a nonzero real line of (B,V), necessarily B≠0 (if B=0,V≠0 there is a unique phase). If B=V=0 all these phases have A=0. Then both channels are constant everywhere and further amplitude or pressure reads cannot distinguish them. A signed deviator can distinguish them if the constant amplitude is nonzero; in the purely hydrostatic case even the physical field gives no direction.

## Two fixed reads, one adaptive read

Fix r>0, r≠1. On ray s, z=rζ^s. Using D=η bar(B), subtract the part known from the unit record:

    p(rζ^s) − p₀ − r³ Re(Vζ^(2s)) = (r³−r²) Re(Dζ^(2s)).

Two distinct rays give independent projections and determine D, hence η if B≠0. A single fixed site cannot do this for all records, even allowing its angle and radius to be arbitrary: for any two phases the two independent A directions let any B occur in a common unit-ring record, while one extra fixed site's equality imposes at most one real linear constraint on B. A nonzero such B gives a collision. This argument also applies if the sole site is on the original radius.

One adaptive reading suffices, since each pair of compatible phases has at most one collision ray among the five. If the available rays must be chosen up front, the sharp bank size is **four** (only one of these four pressures will be requested). For the triple m−d,m,m+d mod 5, d=1 or 2, set u=ζ^m V and w=ζ^(2m)bar(B). The middle equation and the sum of the outer two equations force u,w both real; the two cosine factors are different. For phases j,k of this triple their collision ray solves j+k+4s=4m mod 5: take the real part of the difference of their D-values, using that w is real and nonzero. Thus the bad rays are exactly {3m−d,3m,3m+d}. Every triple of rays occurs: the ten pairs (m,d) give ten distinct triples of phase residues, and the map m→3m permutes the centers. Any four-ray bank meets a good ray in every case. Any three or fewer can be contained in a bad triple. This is recoverability of a phase for the marked Mac Lane comparison, not a claim about physical monodromy.

## Best pair with noise on the two added pressure values

Condition on an exact initial record. The two added readings have a real 2×2 projection matrix taking complex D to its two real projections. Its smaller singular value is sqrt(1−|cos(4π(s−t)/5)|) before multiplying by |r³−r²|. Thus the best pair of rays has indices differing by 2 mod 5, rather than neighboring rays. For B≠0 the sharp minimum Euclidean pressure separation between any two compatible phases, uniformly over records with this |B|, is

    |r³−r²| · 2 sin(π/5) · |B| · sqrt(1−|cos(4π(s−t)/5)|).

The nearest two fifth roots give the shortest possible D-difference. For that pair every complex B is feasible in some common unit-ring record, so its argument can align the difference to the weakest singular direction. This proves sharpness, not just a matrix bound. At r=2, either of the nonneighbor ray pairs gives minimum separation approximately 3.91 |B| (exact formula above); Euclidean added pressure error of strictly less than half that separation guarantees nearest-prediction decoding. No phase test is uniformly noise-stable as B tends to zero.
