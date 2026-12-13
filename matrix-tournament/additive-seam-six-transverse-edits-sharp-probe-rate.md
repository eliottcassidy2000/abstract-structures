# Detecting six transverse edits: a sharp three-shell probe theorem

For named scalar comparison probes of a known, balanced baseline over Z/mZ, with d≥2 quotient coordinates, the sharp leading number of probes per row to detect every nonempty pattern of at most **six** transverse edits is
```
(d+1)/2 − (d+1)/(2(2d³+2d²+2d+1)).
```
For the three-bit seam this is **156/79**, up from [51/26 for five](./additive-seam-five-transverse-edits-sharp-probe-rate.md). A finite balanced bank attains the coefficient exactly, and repetition gives the same rate with O(1) probes in the remainder for large balanced q. Exact finite rounding is not asserted. In binary this is also the worst-case adaptive detection rate (the unchanged branch supplies a fixed detecting bank); the scalar version has the same property.

## Why the first three shells cannot meet too soon

For a lower bound reduce to a prime field F_p for any p dividing m: multiply a nonzero F_p edit by m/p, so any vanishing scalar experiment over F_p vanishes on its lift, while a nonzero edit remains nonzero. If some queried direction becomes zero this only weakens the bank. Locally a vertex's directions must span F_p^d. Call a degree-d vertex low, a degree-(d+1) vertex attached if it has a low neighbor, and a further degree-(d+1) vertex second-shell if it has an attached neighbor. Denote the numbers in these three classes by A,B,D. Other degree-(d+1) vertices are the outer class E; higher degree vertices are H.

At degree d every local signature is possible. At degree d+1 the local signature code is the kernel of one nonzero relation on its coordinates. A coordinate outside the relation can be a singleton; within the relation any prescribed nonzero bit on one coordinate can be accompanied by exactly one other coordinate of the relation, with the coefficient ratio chosen to make the relation vanish. So lows are independent; an attached vertex has exactly one low neighbor and that edge lies in its relation. Any attached-side endpoint can produce a singleton on any of its non-low edges with at most two edits: directly if outside its relation, or by using its low helper. Thus attached vertices cannot meet (at most four edits would cancel). A second-shell vertex has exactly one attached neighbor, and that edge is in its relation: a singleton on an edge outside the relation cancels with its attached-side explanation, and two such neighbors inside the relation can cancel the two-coordinate response with at most five edits.

A second-shell endpoint can now provide a singleton on any remaining edge in at most **three** edits, using its attached neighbor and that neighbor's low if required. Two second-shell vertices cannot be adjacent: add their singleton explanations with opposite signs. The explanation within each arm uses only its second-shell root, one attached row, and possibly one low. Overlaps can only reduce support under addition and cannot cancel either of the two second-shell roots. The resulting nonzero six-row-or-smaller pattern would be invisible.

## Charge the higher-degree exceptions

For v∈H let s_v=d+1+h_v, and let a_v,b_v,c_v count its neighbors in A,B,D respectively. Write P=Σ h_v, L=Σ a_v, J=Σ b_v, and T=Σ c_v. The shell incidences give
```
B=dA−L,
D=dB−J,
dD ≤ (d+1)E+T,      E=q−A−B−D−|H|.
```
Writing G=2d³+2d²+2d+1 and W=2d²+2d+1, substitute to obtain
```
G A ≤ (d+1)q + Σ_v [W a_v+(2d+1)b_v+c_v−(d+1)].
```
Each summand is at most G h_v. If h_v≤3 and a_v≥h_v+2, there are at most d−1 non-low directions; annihilate all of them and enough other coordinates to annihilate d−1 in total. A nonzero form then has at most h_v+2 changed coordinates, all leading to lows, so it can cancel on at most h_v+3≤6 edited rows. Hence a_v≤h_v+1. Since b_v+c_v≤s_v−a_v, the summand is bounded by W h_v+4d²+2d, which is at most G h_v for d≥3, or d=2 and h_v≥2. The remaining case d=2,h_v=1 also works: if it has two low neighbors and two attached neighbors, annihilate one attached direction. Its response on up to two low edges and at most one attached edge is cancelled with ≤5 edits, a contradiction. Thus at a_v=2 we have b_v≤1, and the summand is at most 29=G. For h_v≥4 the crude bound W(d+1+h_v)−(d+1)≤G h_v suffices.

It follows that A≤(d+1)q/G+P. Summing degrees gives twice the probe count at least (d+1)q−A+P, the asserted lower bound.

## A matching packet with d+1 basis-root types

Let the circuit directions be the d coordinate basis vectors and their sum. Use d+1 low types, one omitting each of the d+1 labels. Connect each low type by its d selected labels to its own d attached types; connect each attached type via its d remaining labels to its own d second-shell types. A second-shell type now has one incoming label and requires all the other d labels. Every possible incoming label occurred exactly d² times among second-shell types, so each label is required by exactly d³ second-shell types. Create d³ outer types. For each label, collectively match its d³ requesting second-shell types to the d³ outer types. Every non-low type now sees the full circuit. The number of types is
```
(d+1) + d(d+1) + d²(d+1) + d³ = G.
```

Make a copy of every type at every color in (Z/mZ)^d, and translate colors by the edge label in each matching (the reverse uses its negative). Take a [finite high-girth lift](https://github.com/eliottcassidy2000/math/blob/e068f4a769bdcfdb2639c10d94e6a14e7a63303c/research/additive-seam-high-girth-sparse-edit-probe-banks.md) with girth exceeding six; distinct type edges can be treated as separately marked. The circuit's relation has unit coefficients, so no non-low row has a nonzero singleton response even over the residue ring. Low vertices are pairwise at distance at least six by the layered matching incidence. In an invisible nonzero pattern, the activated edges form a graph supported on edited rows. With at most six rows it is a forest. A nontrivial component must have two leaves, and they must both be low; their path would need at least seven vertices. This proves exact detection by the packet. Balanced repeating packets give the leading coefficient; in a bounded balanced remainder reserve enough rows of every color that some nonzero direction from an edited row has an unedited endpoint, and use the complete cross-color probe graph there.

This is a scalar read theorem; it does not transfer to zero/nonzero flags over odd moduli.
