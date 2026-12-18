# Square-sum node-to-edge switch and marked Euler return

[Full proof and replay](https://github.com/eliottcassidy2000/math/blob/def3e9696a19482232d44317be6ef253cfa1a8e7/research/hardy-square-sum-25-marked-clock-node-to-edge-switch.md). Keep this as a source when a session mentions 3–4–5, first twelve nodes, 16–17–18, the {2,3,11} odd-square bracket, or the degree-25 Euler clock.

- **Nodes → incidence.** Q12 comprises paths of 3,4,5 vertices. Q15 first has a spanning path, ending at 8 and 9. The edges at arrivals 16 and 17 (9–16 and 8–17) extend different ends; the edge at 18 (7–18) hits the interior. The putative 18–18 edge is a diagonal hole, not a repair.
- **Same complement, distinct ports.** 9–16 is the squared-leg pair for 3–4–5; 8–17 is the even-leg-to-hypotenuse port of (15,8,17). Both sum to 25 but affect different ends. The other triangle in Euclid column 4 supplies 24–25 at sum 49.
- **Delete a state, retain its bypass.** Every Q25 spanning path has 11–25–24. Suppression makes the virtual bypass 11–24. Close the ordered path with a named return to the forced endpoint 18, and place the two-input orthogonal switch at 25. The return and bypass are provably not square-sum edges. The corresponding local polynomial records the loop and the two return lengths, 24 and 25. A return of weight zero makes all late coefficients vanish.
- **Bracket, not generic divisibility.** The traditional {2,3,11} means the prime and a nontrivial multiple fit in the same consecutive odd-square bracket. The smallest multiple is twice the prime. Only 3–6 is also a square-sum edge; 11→22 is an admissible multiplicative bracket transition but is not a square-sum edge. Keep the two tests distinct.

Reusable question: when suppressing one node, which bypass does it create, and which *separate* closure must be restored before a late coefficient or a closed-walk trace can see it?
