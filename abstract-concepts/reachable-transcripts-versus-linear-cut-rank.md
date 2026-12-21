# Reachable transcripts versus linear cut rank

For an exact one-way interface, the pigeonholes are continuation profiles, not left states or raw rank coordinates. Distinct left states can share a transcript only when every permitted right continuation gives the same answer. If a finite profile set is U inside a vector space, a linear sketch is injective on U exactly when its kernel avoids every nonzero element of U-U. This can be much sharper than asking for injection on the full span.

Worked example: [Chan–Pak two-apex parity interface](https://github.com/eliottcassidy2000/math/blob/fcc3d09f9a60620d984fa4d372328d546a50a44a/research/lagrange-tate-exchange-and-chan-pak-nine-bit-parity-interface.md). There are 512 reachable continuation profiles, even though their span has rank 14. Five independent invisible-to-collision directions leave a nine-bit linear sketch and a matching 512-profile lower bound. This does not justify the same compression for integral counts, for all tournaments, or for a physically restricted probe family.

Companion distinction: the [proposed Tate manuscript](https://github.com/openai/math/blob/main/preprints/The-Tate-conjecture-for-divisors-in-positive-characteristic-December-19-2026/build/main.tex#L573-L709) uses a different resource model. Its forbidden sparse description would implement approximate register exchange after small-block approximation, and its lower bound uses a tensor-spectrum quantity robust to rank errors and closure. Carry the resource model with the analogy, not just the word “rank.”

Related: [arithmetic cut rank vs parity](arithmetic-cut-rank-versus-parity-shadow.md), [exact and noisy traces](../concepts/exact-vs-noisy-traces/README.md).
