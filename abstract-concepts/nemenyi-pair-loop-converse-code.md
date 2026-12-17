# Pair loops, tournament converse, and the one missing binary bit

The [four-hole Neményi pressure register](https://github.com/eliottcassidy2000/math/blob/42141cd9b49aa3da53112fe0907c97396a15b124/research/nemenyi-four-hole-tetrahedral-pressure-three-fault-charts.md) uses the pairs and triples of a tetrahedron. For n≥3, the pair-only subregister has an exact all-order description. This is a result about period readouts; it imposes no independence assumption on stresses in a fixed geometric chart.

## Real/odd-characteristic periods

Read x_i+x_j on every unordered pair. Over a field of characteristic not 2 its exact distance is
```
d_pair = min(n−1, binom(n,2)−floor(n²/4)).
```
For a vector with k nonzero entries, zero reports within that support join opposite values. Grouping those values into opposite classes bounds their total zero pairs by floor(k²/4), achieved by balancing +a and −a. Zero coordinates give binom(n−k,2) more zero pairs, without mixing with the support. This gives the exact maximum for a given k. The resulting function of k is discretely convex: the forward difference of floor(k²/4) is ceil(k/2), and the other term also has nondecreasing forward differences. The maximum over 1≤k≤n occurs at an endpoint. At the four-hole level the balanced pattern (a,a,−a,−a) gives distance two, less than the single-coordinate distance three. From n=5 onward the single-coordinate obstruction attains the minimum distance n−1.

## Binary periods and tournament switching

Over F₂ the pair register outputs x_i+x_j, exactly the cut mask of the support. Choose any reference orientation of K_n. XOR that mask with the reference: this reverses precisely the arcs crossing the cut, and is literal tournament switching. Complementing all vertex marks leaves the same switched tournament. Thus the binary pair bank is an injective representation of marked cuts modulo the single global-complement ambiguity; its quotient distance is n−1. For four vertices this is the six-chord XOR chart, realized by actual arc flips.

Any odd-cardinality probe separates the two marked lifts (an even probe never does). If one keeps all pair loops, adding s distinct odd probes gives exact full-period distance min(s,n−1) for 0≤s≤n−1. Indeed the constant all-one difference vanishes on every pair and survives every odd probe; every other nonzero difference already has at least n−1 nonzero pairs. At s=n−1 this restores the quotient distance n−1 on the full binary space, and n−1 added odd loops are necessary to restore that distance with the pair bank fixed. The four singleton rows or four triple rows are available in the tetrahedron; three triple rows restore distance three, and adding the fourth raises the actual distance to four as shown in the full tetrahedral result.

## Coherence is not a new reading

Rebracketing a union of marked holes preserves its additive period. The same cut mask comes from either choice of binary lift and survives every rebracketing around a Mac Lane pentagon. No closed rebracketing itinerary can distinguish the two lifts if it uses only the pair register. An odd loop reads the missing bit without changing the coherence rule. This is the additive shadow, not a claim about the separate scale-changing Hurwitz braid. It gives an exact mathematical sense in which the tournament encodes all relative comparisons while one external mark supplies the absolute choice.
