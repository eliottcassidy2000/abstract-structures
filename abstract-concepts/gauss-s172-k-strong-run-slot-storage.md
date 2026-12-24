# All-k strong storage and positive run-slot head

[S172 source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S172.md); [proof](https://github.com/eliottcassidy2000/each-problem/commit/3df38d7f916c5ee9cdf82479e3d92c9a0e027612).

Take two ordinal groups of binary five-seed blocks of size > k each, and a transitive feedback group C of size k, cyclic A→B→C→A. C is unique minimum vertex cut, hence exactly k-strong with optimal induced overhead k. The complete profile is the sum of coefficients of S^u times ordered module-path-cover counts, S=(1+x+y+z+xy+yz+zx+2xyz)/(1−xyz). Monotone unordered-head coefficients guarantee an addressed one-vertex read at every k. A second padded variant adds 4k+5(floor(k/5)+1)−3 fixed vertices, retaining *unlabelled* edit isometry and arbitrary relabelling noise guarantees via separated degree bands.

Lookup: strong vertex cut, cyclic modules, run-slot generating series, path-cover positivity, intrinsic port, degree-band padding, Reed–Muller distance. No universal Chan–Pak count theorem.
