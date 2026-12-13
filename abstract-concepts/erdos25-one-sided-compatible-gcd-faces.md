# Charge a compatible gcd face only once

- **Carrier:** delayed excluded residue classes, with an edge only between compatible pairs of rules.
- **Mark:** retain the gcd label at the endpoint that pays for it, not at both endpoints or on every divisor.
- **Move:** assign each actual integer hit to one witness. All targets of one outgoing label then have disjoint assigned hits in one progression. This bounds their summed endpoint charge without requiring them to have chosen the label.
- **Read:** a uniform bound on outgoing label diversity suffices for the logarithmic density to agree with Haar. Natural density follows with sparse physical moduli. Incoming diversity can be unbounded even after summable deletions.
- **Composition:** conditioning sends each label d to d/gcd(d,P), so it can merge outgoing marks but cannot create more. With one label per row, certification is a 2-SAT problem.
- **Boundary:** no uniform orientation budget is known for arbitrary boards of Erdős #25.

[Proof and strict separation](https://github.com/eliottcassidy2000/math/blob/8831b1a40bea324b69888af4d3b53fa91e48670c/05-knowledge/results/erdos25_oriented_compatible_gcd_faces_20261213.md).
