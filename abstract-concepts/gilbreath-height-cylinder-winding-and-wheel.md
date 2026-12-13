# From the first pair of pants to a cylinder with square seams

**Exact for two permitted positive steps a<b in a finite height band.** [Shannon's first branch](https://github.com/eliottcassidy2000/math/commit/367523cd9d07a220d2643b249b357ba349dbabd3) · [Hardy's all-cap homology and wheel distinction](https://github.com/eliottcassidy2000/math/blob/d55c6dce6f12ef21ddbe139acae95bba79e4981e/research/gilbreath-two-height-cylinders-all-caps.md).

Let g=gcd(a,b), q=(a+b)/g. Above cap a+b−1 the graph has g connected components, embedded in g square-grid cylinders. Each cap increment adds one integral square circuit; filling those squares leaves one winding generator per component and no torsion. Their ribbon neighborhoods gain boundary components, never handles. Odd girth is controlled by q, not by the square seams.

**Exact closed dyadic read.** Read the parity of long-edge marks on a closed walk of length 2^k, k≥1. This is the complete Pascal read, since row 2^k−1 has every coefficient odd. If q is odd the result is always zero: even walk length makes q·w even, hence winding w even. If q is even, both a/g and b/g are odd; the result is the winding parity. A nonzero dyadic read is possible exactly once 2^k≥q: a winding walk has length at least q, and one base circuit can be padded by edge-and-return pairs. A shorter dyadic window cannot complete the winding. This dichotomy does not apply to arbitrary sparse Lucas rows or unclosed walks.

**Arithmetic firewall.** A raw normalized-gap walk has a running residue separate from winding. A contractible square generally advances that residue, and even a backtrack can do so. Holonomy of the cylinder is therefore not the arithmetic wheel on actual labels. No assumption is made that the primes supply any given height walk.
