# No proper compression splits any intermediate Witt box

The [corner-faithful old-chart theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/80fd74e967ca3435df0197ed001b2503f7f20338/abstract-concepts/witt-corner-faithful-quotient-canonical-old-chart.md) prices algebra sections at a one-step reduction. There is an exact statement for any intermediate depth, **even when the corrections to the lifted coordinates need not vanish at that depth**.

Let B=K[x_1,…,x_n]/(x_i^q), with q a power of p and K of characteristic p. Fix a smaller p-power m≥2, let J=(x_i^m) in B, and assume I⊆J. The canonical map B/I→B/J admits a K-algebra section if and only if I=J. No corner-preservation assumption is needed.

Indeed write C=B/I and K_0=J/I. For a section the images of the old generators have the form x_i+u_i with u_i∈K_0 and (x_i+u_i)^m=0. Frobenius therefore gives x_i^m=−u_i^m∈K_0^m. But the x_i^m generate K_0, so K_0⊆K_0^m⊆K_0². Iteration gives K_0⊆K_0^(2^r) for every r; this is zero for large r because C is a nilpotent thickening of its constant field. Thus K_0=0. Conversely the identity splits when I=J.

The proof also allows distinct p-power thresholds m_i≥2: the respective relations still put each named generator of the kernel into its square. It rules out splitting the marked algebra map, not choosing a linear section or preserving product reads for a chosen list of tests. In particular it is compatible with the two-factor [changed linear section](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7573c2bbe0ee3ecc7b188278ffc992601a8a0449/sources/witt-binary-cubic-corner-equality-and-descent.md). All statements are on finite local comparison charts, not across residue characteristics.
