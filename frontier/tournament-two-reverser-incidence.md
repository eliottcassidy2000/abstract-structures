# Exact two-reverser incidence for labelled tournaments

Let s and t be distinct involutions of an n-set, each having at most one fixed vertex. A tournament can have both as anti-automorphisms if and only if r=st has odd order m. In that case the exact number of labelled tournaments with both is 2^B, where

 B = ( sum_{j=0}^{m-1} [binom(f_j,2)+c_j] + m floor(n/2) )/(2m),

f_j and c_j count the fixed points and 2-cycles of r^j. Here c_j=0 because m is odd; the notation makes clear which pair stabilizers Burnside counts.

Necessity: the automorphism group of a tournament has odd order, since any involution would swap the endpoints of some arc, and Cauchy's theorem excludes even order. Thus its member st has odd order. For sufficiency, <s,t> is dihedral of order 2m, with rotations preserving orientation and reflections reversing it. Start with a free orientation on one representative of every unordered-pair orbit and carry it around with this sign. It is well defined: a stabilizing rotation has odd order and cannot swap endpoints; a stabilizing reflection must swap endpoints because it is conjugate to s and hence does not fix two vertices. The pair-orbit count above follows from Burnside: each reflection fixes exactly floor(n/2) unordered pairs and each rotation fixes exactly binom(f_j,2)+c_j.

Consequently the conditioned joint incidence is either zero or 2^(B-B_s), where B_s=(binom(n,2)+floor(n/2))/2. There is also a simpler deterministic constraint on the full collection for each individual tournament: if it has any reverser, the extended symmetry group has odd-order automorphism subgroup A of index two. All involutory reversers are conjugate under A by Sylow, and their number is [A:C_A(s)], always odd. In particular a tournament with exactly two different involutory reversers does not exist; a pair witness necessarily gives a third. This counts marked incidences and does not count unmarked classes.
