# Private residues bound the arity of a minimal conflict

**Carrier:** a finite marked offset set, a menu of extra offsets, and a target prime. A set of extra offsets fails if adjoining it fills a prime wheel. A *minimal* failure is an inclusion-minimal such set.

**Read distinction:** Every hole in a minimal failure must contribute a residue at a blocking prime that is absent both from the original marks and from every other hole in the failure. Otherwise that hole could be deleted without reopening a phase there. At a fixed prime the minimal witness is therefore a transversal of the missing residue classes. Multiple local witnesses are not independent when their holes share a mark or share a residue.

**Block bound:** When the marks are grouped into translated fixed tapes, each block's share of a multi-block minimal conflict must be admissible with its own tape; a local failure would already imply a smaller global failure. Bound each block's share first, then search pairwise compatibility of *private* residues and finally full coverage. Checking pair conflicts among holes is not a substitute for this final coverage test. A blocking prime cannot exceed the number of marks plus selected holes, giving a finite residue search for arbitrary spreads.

**Hostile test:** On four A tapes and a C there are exact conflicts of size eleven at large spread, although the [eight-trillion census](https://github.com/eliottcassidy2000/math/blob/1e8919d9725469b0873f2bdc2647e83c2b478700/research/erdos-gilbreath-mixed-five-roughness-conflict-hypergraph.md) found none beyond three. Each individual tape contributes at most six, but the global private-residue compatibility test is stricter than the sum. This is local residue theory, not a prime-window occurrence claim.

[Proof, explicit witness, and upper-bound replay](https://github.com/eliottcassidy2000/math/blob/5220e52902831549f8153660b4a1fdc357d44a36/research/erdos-gilbreath-aaaac-eleven-hole-conflict-absolute-bound.md). Compare [the distinct same-cutoff single-hole and joint-core obstructions](../../abstract-concepts/shared-hole-fences-local-star-vs-global-core.md).
