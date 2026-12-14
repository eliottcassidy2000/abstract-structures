# Clebsch allows only one contact per new vertex

The [small-parent ceilings](https://github.com/eliottcassidy2000/math/commit/181e191303fadd66df465c9ae6bc76f5ca2fa27b) use Clebsch as a sharp 16-parent witness. An exterior site cannot attach to two of those 16 sites while keeping their full support graph. This supplies an induced-core reduction for the next order, not a ceiling for all 17-parent carriers.

## A saturated comparison graph admits no neighboring new site

Let H be any triangle-free and K_(2,3)-free graph in which **every nonedge has exactly two common neighbors**. In any larger triangle-free, K_(2,3)-free graph retaining H as an induced subgraph, the neighbors inside H of an exterior vertex form an independent set by triangle-freeness. If it has two such neighbors, they already share their two old common neighbors, so the exterior vertex supplies a third, impossible. Therefore every exterior vertex has **at most one** neighbor in H. This property alone allows a new leaf; it does not say an arbitrary saturated graph forbids pendant attachments.

For Clebsch, one can strengthen the conclusion if the ambient maximum degree is still at most five: all old vertices have already used their five slots. Thus any extension in that degree regime has no edge from the 16-site core to the new sites. With no ambient degree restriction the exact one-vertex result is that the only legal incident extension is a single leaf (or an isolated new vertex), giving at most **41 edges** on 17 vertices among charts containing an induced Clebsch. A new leaf really is legal because it cannot create a triangle or a third common neighbor; it raises one old degree from five to six.

## Binary four-coordinate certificate

Label the Clebsch sites by F₂⁴. The connection set is
```
e₁, e₂, e₃, e₄, e₁+e₂+e₃+e₄.
```
There is no sum of two distinct connection vectors equal to a connection vector. The ten unordered sums are exactly the six weight-two and four weight-three vectors, which are all nonzero nonconnections. Each such difference consequently has two ordered decompositions and each corresponding pair has two common neighbors. This is exactly the “two completions already used” situation in the saturated graph lemma.

An extra bit therefore differs from one more **available neighbor slot**: the XOR description admits more labels immediately, but no exterior vertex can attach to two old sites. This is an actual relation between the four-coordinate Boolean chart and the geometric extension obstruction, not an inference from 16 alone.
