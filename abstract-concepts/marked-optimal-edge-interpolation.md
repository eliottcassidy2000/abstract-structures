# Marked optimal-edge interpolation

Aliases: named corner compatibility, partial-fibre convex interpolation. Two endpoint minima are not enough to price an interior state: an edge records which endpoints coexist. Weight the endpoint gaps by 1−λ and λ, then minimize over allowed edges. When there is no minimizing edge a positive interior gap persists; for integer gaps it is at least min(λ,1−λ). A full optimal path compresses every refinement schedule whose intermediate price uses that same interpolation. The certified model is a capped Ferrers chain box, not a BSD rank statement.

[Proof, source comparison, and exact replay](https://github.com/eliottcassidy2000/math/blob/f8f841dd1bcf8b4364ac8fafc0e9783de6f53a69/research/heraclitus-bsd-ferrers-endpoint-compatibility-and-three-chain-schedules.md).
