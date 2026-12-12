# Ordered witness multiplicity as a capacity charge

- **Carrier:** tripartite cyclic step graph, with the original graph marked.
- **Move:** turn a nonedge into an edge using a length-two old path.
- **Read:** outer displacement d=a+b. The read forgets which step came first. Unless a=b (already an edge), the two orders are distinct middle vertices on that same edge.
- **Budget:** old edges have one spare page each. For new edges x,y,z in the two adjacent joins and the outer join, counting every witness gives x+y≤R, x+2z≤R, y+2z≤R. Choosing just one witness per addition would give the wrong price for z.
- **Composition:** a four-step gadget saturates all three bounds. A progression-free high digit forces triangles to stay inside one gadget.
- **Scope:** proves sharp 5/12 augmentation with old witnesses, not an unrestricted extremal gap. Candidate operations whose witnesses use other new operations do not obey this budget.

[Proof, counter-regime, and replay](https://github.com/eliottcassidy2000/math/blob/fd5a9554bc4be67033cbffbdea3752d8159ab7a6/05-knowledge/results/nemenyi_erdos600_old_witness_sharp_five_twelfths_20261212.md). A dictionary prompt: when a quotient forgets a witness order, weight each move by the size of its actual fiber before composing moves.