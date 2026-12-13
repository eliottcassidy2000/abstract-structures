# Replacement stars and orphan page capacity

- **Carrier:** a one-page graph with a set of vertices marked for replacement. The replacement vertices will be independent.
- **Mark:** distinguish old edges with a retained old page from orphan edges whose only page touched the replacement set.
- **Move:** each replacement chooses a neighborhood inducing nontrivial paths and cycles in the retained graph. Each supported edge accepts one star; each orphan edge accepts up to two and is retained exactly when used.
- **Read:** [the exact ledger](https://github.com/eliottcassidy2000/math/commit/f4f44ac95113e9fcb6351298d9ad712c87bba03f) adds the star sizes and one reward per recovered orphan, then subtracts three times the count of old triangles meeting the replacement set. The two-star order-nine rook repair attains 21 edges. No single star improves the 15-vertex Kneser host.
- **Boundary:** this menu generalizes [independent donor clones](https://github.com/eliottcassidy2000/math/commit/279000a03b4935c1a51ea08bf3cfe0a8bbb28604) by retaining reusable orphan edges. It does not allow [edges between clones](https://github.com/eliottcassidy2000/math/commit/942b8d63d42527a3a55f36590e44a418df530829) or arbitrary further deletions. Finding enough compatible induced links in unrestricted extremizers is open.
