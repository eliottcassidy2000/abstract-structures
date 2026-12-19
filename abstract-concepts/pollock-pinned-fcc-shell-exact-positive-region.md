# The pinned tetrahedral FCC shell has an exact positive region

This develops [Hadamard's nonpaired Pell examples](https://github.com/eliottcassidy2000/math/blob/7ce381bf4831b4dda40b1eade1950582823004b4/research/hadamard-pollock-nonpaired-pell-fcc-outside-affine-atlas.md), using the [FCC/BCC parity and positive-box distinction](https://github.com/eliottcassidy2000/abstract-structures/blob/4b5b2a6885b3553de92f85e20cd453a5c3923eec/abstract-concepts/pollock-pythagorean-rotations-fcc-bcc-positive-cap.md). Write F(t)=(t³−t)/6, pin the fifth shifted index at the cube root m, and let the other four shifted indices be m+(X+Y+Z)/2, m+(X−Y−Z)/2, m+(−X+Y−Z)/2, m+(−X−Y+Z)/2. Their total with F(m) is m³ iff
     
    X²+Y²+Z²+XYZ/m = (m²+5)/3 = R².
    
For integer X,Y,Z, the FCC condition X+Y+Z even is exactly integrality of the four indices. The shared BCC lattice adds no help on the odd-root branch excluded by Hadamard.

## Exact norm gap, before any congruence sieve

For every m≥5, any real solution has **all** coordinates of absolute value ≤R, or **all** coordinates of absolute value >2m. To see this, suppose |Z|≤2m. Then X²+Y²+(Z/m)XY is nonnegative, so |Z|≤R≤m. The same quadratic form now bounds (X²+Y²)/2 below, giving both |X|,|Y|≤√2R<2m. Applying the first bound with each coordinate in turn gives |X|,|Y|≤R. If no coordinate starts within 2m, the second alternative holds.

Moreover an integer FCC solution represents m³ with five **positive** tetrahedral terms in this pinned chart iff it lies in the first alternative. Necessity: sums of the two indices measuring +X or −X are 2m±X, and each pair is at least 4. The same holds for Y and Z. Sufficiency follows from the sharper bound below. Thus for a fixed positive root m≥5, the unrestricted sign variables in the inner box need no secondary positivity filter. The bound on each individual coordinate is sharp over the reals at the axis points, even though the minimum of the four shifted indices occurs elsewhere.

## Sharp minimum shifted index on the inner shell

Let t be the smallest of the four shifted indices, q=t/m and h=1−q. Inside the box they are all nonnegative because m−3R/2>0 when m≥5. Their sum is 4m. The other three have sum 4m−t, so convexity of the cube on the nonnegative ray gives
    
    q³+(4−q)³/9 ≤ 5+5/m²,
    equivalently 4h²−8h³/9 ≤ 1+5/m².
    
The left side of the latter inequality increases on [0,1]. Its value at h=1−2/m is at least its value at h=3/5, namely 156/125=1.248, while the right side is at most 6/5. Thus t>2 on the inner shell. This even gives all four integer shifted indices ≥3, with the fifth m≥5. Equality in the convexity bound is attained at X=Y=Z=−2mh/3, with h the unique root in [0,1] of the displayed equality. This vector is in the inner box: its coordinates are smaller than 2m, so the shell gap applies. As m tends to infinity, the least real t/m in the inner region approaches 0.4675023902… . The constant is a real extremum, not claimed sharp on integer solutions.

This eliminates positivity as a separate obstruction **on the inner pinned shell** and turns the fixed-center cube problem into finding an integral FCC point in an explicit box. It does not guarantee that one exists: for example the [prime-root paired obstruction](https://github.com/eliottcassidy2000/math/blob/d97964502b37d48cff3a11334299d5cf1e1b5e9a/research/hadamard-pollock-affine-cubes-and-fcc-prime-shell.md) still applies. Nor does it extend to all integer targets.
