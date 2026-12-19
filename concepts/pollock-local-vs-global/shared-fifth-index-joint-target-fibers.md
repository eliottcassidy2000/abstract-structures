# Shared fifth index: the joint target fibers do not fill the local plane

[Separate fifth-slot targets fill every modulus](https://github.com/eliottcassidy2000/math/blob/2d1c375e0b689900129be0147f2093bb7b84f2fe/research/hadamard-pollock-all-prime-bare-images-and-fifth-term.md). This card asks a stricter question: can both solid laws use the **same** five shifted indices, with a shared center a, singleton index c, and a quartet norm Q divisible by the modulus? This is only the congruence problem; it makes no existence claim at a prescribed height.

Write T(z)=(z³−z)/6 and O(z)=(2z³+z)/3. The total index sum of the five slots is h=8a+c. For their paired targets (t,o), the exact identity O(z)−4T(z)=z gives h=o−4t. Substitution yields
    t = T(h) − 4a(19a²−8ha+h²) + aQ.
Thus, for Q=0 modulo an odd prime power with p≥5, counting t in the fiber at h is exactly the image problem for P_h(a)=a(19a²−8ha+h²). Conversely for the modular chart a,c=h−8a and x=y=0 give the advertised target residues. No archimedean distinctness follows from this modular representative.

## Prime fibers

For p≥5 other than 7,19 and h a unit, substitute a=hb. Translation depresses the cubic P_1(b) to one with leading coefficient 19 and linear coefficient −7/57, both nonzero. The [cubic collision-conic count](https://github.com/eliottcassidy2000/math/blob/2d1c375e0b689900129be0147f2093bb7b84f2fe/research/hadamard-pollock-all-prime-bare-images-and-fifth-term.md#uniform-bare-images) gives I_p=(2p+χ_p(−3))/3 image values, each with a regular preimage. If h=0 use the pure cube, with 1+(p−1)/g image values, g=gcd(3,p−1). At p=7 every depressed fiber is a pure cube: exactly three values for each h. At p=19 the fiber is quadratic for h≠0 (ten values), and constant for h=0 (one value). In particular the full joint images over F_7 and F_19 have sizes 21 and 181 rather than 49 and 361, although both one-coordinate projections are full.

## Generic prime-power fibers, including nonunit h

For p≥5 other than 7,19, modulus p^k, put v=min(v_p(h),k). At v_p(a)=j<v the output has valuation 3j if this is below k. After division by p^(3j) its leading residue is 19 times a nonzero cube, and all lifts of each such residue occur by Hensel in the unit a/p^j. For a divisible by p^v with 3v<k, scale h,a by p^v: the remaining unit-h cubic contributes I_p p^(k−3v−1) distinct values. If 3v≥k this last part contributes only zero. Hence the exact size is
    Σ_(0≤j<v,3j<k) [(p−1)/g] p^(k−3j−1)
    + (I_p p^(k−3v−1) if 3v<k; 1 otherwise).
Different strata are disjoint, since below the final stratum they have different exact valuations. An exhaustive replay of 3,997 h-fibers at p=5,11,13 and k=1,2,3 agrees: for each h, enumerate the residues of a(19a²−8ha+h²) and compare its set size with the formula. This does not assert the generic formula at 7 or 19.
