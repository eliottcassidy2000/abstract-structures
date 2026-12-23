# Marked gluing: multiplicative paths, root-parent forests, boundary torsion

Three archive gaps from Klein S395/397/399 now have explicit answers.
- [Forest gluing](https://github.com/eliottcassidy2000/each-problem/commit/39b7848bea8f63eb0e03cb84bd8f95036a104fea): the path count forgets the root-parent choices retained by the forest determinant; equality H=A only orders ≤2 and C3.
- [Transitivity defect](https://github.com/eliottcassidy2000/each-problem/commit/3b2abc2c777bd25e0dbd81e28df85937ef49b941): retain just the outside vertices beating the source; domination repair is logarithmic in their count.
- [Bicycle residue ring](https://github.com/eliottcassidy2000/each-problem/commit/65857e8f3e317d9ef7d64feae26ec67887caa216): labelled K_n residue-ring cut-cycle fibers carry (Z/gcd(n,m))^(n−2). Boundary entries must agree modulo gcd(n,m).
This is a dictionary of marked versus scalar gluing, connecting rooted forest capacity, transitive cover loss and Smith torsion. It does not supply arbitrary tournament Hamilton path spectrum or global shtuka. Next test: impose a fixed anti-involution on the edge-flow module and classify fixed bicycle fibers; compare only after distinguishing orbit quotient from fixed submodule.
