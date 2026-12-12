# Six reference routes, six Petersen charts

**Input:** a balanced unordered 3+3 split of six labeled returns. There are ten states. Mark one reference return; its two companions are a duad on the other five labels. Disjointness of the duads gives a Petersen chart.

**Change of chart:** two distinct splits intersect in four cells of sizes 1,2,2,1. Exactly the two singleton labels make the edge visible. Thus six marked Petersen graphs double-cover K10, and any two intersect in a matching of size three. This graph is not intrinsic without the reference: the unmarked S6 action is transitive on unordered pairs of distinct splits.

**In the binary cap-two model:** XOR the marked reference into all returns. A trapped gap is either the zero state or one of those weight-three states. Five Boolean quadratics describe it exactly. The full affine-polar Fourier calculation finds no pure linear consequence from constant-coefficient combinations, so the atlas encodes a local restriction but does not close the global binary trap.

[Proof and runnable Fourier rank replay](https://github.com/eliottcassidy2000/math/commit/74c920b2f1801d693a867241c47e8c8acf561946).
