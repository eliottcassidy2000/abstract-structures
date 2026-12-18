# A Petersen equal-sum seam: one bit missed by ten vertex tests

[Derivation of the 15-triple Petersen/K6 dictionary and the Pollock reflection band](https://github.com/eliottcassidy2000/math/blob/1221fe08427cd5b73c39e2a60f77139a29c29606/research/riemann-petersen-subset-sum-doily-and-pollock-reflection.md).
This companion records the exact torsion test. The underlying proof uses the
unsigned incidence matrix, inspired by looking for support-sensitive tests
rather than just comparing Boolean shadows.

Let B be the unsigned vertex-edge incidence of the Petersen graph. Assign
edge values w over Z/q and impose Bw=T*1. Then all five extra triples in
the K6 dictionary have the same value s-4T, where s=sum_e w_e. Indeed each
is the set of edges avoiding an independent 4-set, and the sum of the
four vertex stars counts each removed edge precisely once. Also 2s=10T
by summing all ten star equations. Thus the five extra tests amount to
the single equation s=5T. For q odd this is automatic. For q even the
other possibility is s=5T+q/2. Exactly half the star solutions land
on each side, as adding q/2 times the indicator of a 5-cycle leaves
all vertex equations unchanged and changes s by q/2.

This bit is exactly the obstruction to lifting a residue assignment to
an integer equal-sum assignment with the prescribed integer target T.
For a connected nonbipartite graph the image of its unsigned integral
incidence is the even-total lattice: alternating sums of columns on
odd cycles and then on paths give 2e_v for every v, and thus each
column e_u+e_v also gives e_u-e_v. To correct a lift W by q delta,
the right side (T*1-BW)/q has total 2(5T-s)/q. Its parity is even
if and only if s=5T mod q. The Smith invariants of B are nine ones
and a two, so the ten vertex tests admit gcd(2,q) q^5 boards per fixed
target; exactly q^5 pass the extra (and hence lift). At q=2 one can
take the indicator of any Petersen pentagon, which passes every
star equation with target zero and fails every extra equation.
The K3,3 unsigned image instead enforces equality of the two shore totals,
without a factor-two obstruction, so every modular board there lifts at
fixed common target.

Important: this is a lattice lifting theorem, not a positive figurate
lifting theorem. It localizes exactly what the Boolean vertex shadow
misses; the nonlinear cubic restrictions are separate.
