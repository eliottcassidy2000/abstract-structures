# Two sharp measurement budgets: a mod-210 prime-gap strip and Heawood path reads

Two separate finite certificates. Neither proves the Hardy–Littlewood triangle-deficit bound or Gilbreath's conjecture.

## Alternating half-gap bits cost at least 14n−24

Take increasing integers x₀,…,x₂ₙ all coprime to 210, with successive positive gaps alternating 2,0 modulo 4. For n paired gaps, x₂ₙ−x₀ ≥ 14n−24. Both constants are sharp in this wheel model. Consequently the same bound holds for actual primes above 7 (consecutive or not); sharpness is not asserted for primes. If the other phase starts the strip, delete its first and last gaps and apply the displayed bound to the remaining n−1 pairs.

This keeps only the parity of the half-gaps. It is different from the [earlier exact unit branch](https://github.com/eliottcassidy2000/math/blob/06424be0aab4801769995ef654e8559882c96749/research/gilbreath-alternating-unit-band-sharp-primorial-and-dickson.md), which fixes their actual alternating values g,g+1. For the parity-only branch XOR produces an all-one first difference and all-zero second difference internally, without requiring the actual integer differences to vanish. The open question is what arithmetic bounds an *arbitrary*, possibly nonalternating prime mask or its integer carry.

Here is a certificate requiring only 2,304 potential inequalities. For a,b units mod 210 and r=2 or 4, c_r(a,b) is the least positive d≡r mod 4 with d≡b−a mod 210. Put C(a,b)=min_x(c_2(a,x)+c_4(x,b)) over unit x. In increasing residue order V below, the array h satisfies C(a,b)≥14+h(b)−h(a), and telescoping gives the lower bound since max h−min h=24. In the zero reduced-cost cycle shown below, each edge is realized by the listed two actual gaps. It spans 210 over 15 pairs and repeats on the wheel indefinitely. Its first six pairs start at 37 and end at 113, spanning 60=14·6−24.

```python
V = [1,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,121,127,131,137,139,143,149,151,157,163,167,169,173,179,181,187,191,193,197,199,209]
h = [-24,0,-12,-8,-20,-16,0,-8,-16,-12,0,-20,0,-8,-20,0,-24,-8,-16,-12,-20,-12,-8,0,-16,0,-24,-16,0,-20,0,-12,-8,-16,0,-8,-16,-12,0,-20,0,-12,-20,-16,0,-24,-8,-12]
cycle = [37,47,61,71,89,107,113,131,149,163,173,187,11,17,23]
pairs = [[6,4],[6,8],[6,4],[2,16],[14,4],[2,4],[14,4],[6,12],[2,12],[6,4],[6,8],[6,28],[2,4],[2,4],[6,8]]
def c(a,b,r):
    return next(d for d in range(r,421,4) if (a+d-b)%210 == 0)
for i,a in enumerate(V):
    for j,b in enumerate(V):
        assert min(c(a,x,2)+c(x,b,4) for x in V) >= 14+h[j]-h[i]
for a,b,(d,e) in zip(cycle,cycle[1:]+cycle[:1],pairs):
    assert d > 0 and e > 0 and d%4 == 2 and e%4 == 0
    assert (a+d)%210 in V and (a+d+e)%210 == b
assert sum(d+e for d,e in pairs) == 210
assert sum(d+e for d,e in pairs[:6]) == 60
```

## Exactly 21 supplemental paths to tolerate one wrong supplemental report

The 28 hexagon sums are assumed exact. Use the [Heawood phase classification](https://github.com/eliottcassidy2000/math/blob/ed481d40dc57358a52904944bdf9135f047c7a03/research/heraclitus-heawood-hexagon-integral-saturation-cut-and-constant.md): the unresolved fractional phase is a half-cut plus k/3 on every edge. Extra reports give path sums modulo 1. On a path from a to b of length l the binary term is (s_a xor s_b)/2 and the ternary term is kl/3. The two terms cannot cancel unless each vanishes. Therefore the minimum Hamming distance of the report code is the smaller of (i) edge connectivity of the graph of report endpoints, counting multiplicity, and (ii) the number of reported paths with length not divisible by three. Distance three is necessary and sufficient for one arbitrary erroneous extra report. Each of the 14 endpoints needs degree at least three, so 21 reports are necessary.

For equality use points P_i and lines L_i with P_i incident to L_i,L_{i−1},L_{i−3} (indices mod 7). Take P_i—L_i—P_{i+1}, L_i—P_{i+1}—L_{i+1}, and P_i—L_i—P_{i+1}—L_{i+1}, for all i. The endpoint graph is the 7-prism. A cut splitting both horizontal cycles has at least four horizontal edges; a cut splitting just one cycle has two horizontal edges plus a vertical edge; a cut separating the cycles has seven vertical edges. Thus its minimum cut is three, and fourteen length-two reports read the ternary phase. This extends the [no-error tree result](https://github.com/eliottcassidy2000/math/blob/ed8b33591407fb429bf2c09a7accaa7a80a1ebe0/research/heawood-petersen-integral-perimeter-lattices.md), not to erroneous hexagon inputs. The same distance criterion gives 14 reads for one erasure using the 14-cycle P_i—L_i—P_{i+1}; here each edge of that physical cycle is a single report.

## Atlas and three archive draws

- [Saturated Newton bank](https://github.com/eliottcassidy2000/abstract-structures/blob/37e98a2792274f89aa8eaa8d49309f0f6f58b7f5/abstract-concepts/saturated-newton-bank-with-unbounded-coefficient-cost.md): index one does not price a bounded repair. Here exact perimeter saturation does not give fault tolerance; distance, not rank, prices the repair.
- [Collatz carry friezes](https://github.com/eliottcassidy2000/math/blob/f0b6e24d1f82a38b04b1bf2391e37aaa1e1e1a79/01-canon/theorems/THM-4604-collatz-words-are-the-reducible-locus-carries-are-the-extension-cocycle-and-traces-only-hear-the-tuning.md): the same trace can conceal different carry cocycles. The same half-gap parity word hides gap corrections in multiples of four; a potential prices them without recovering them.
- [Mondrian seam projectors](https://github.com/eliottcassidy2000/math/blob/c6267194db41c706ec04cd440f95155a32a0f9e9/research/littlewood-mondrian-seam-projectors-and-tree-response.md): a crossing removes a tangent direction even with both axis projections known. A useful physical-report design similarly targets the missed subspaces, not more repetitions of the original measurements.
- [Aliquot fixed-point carrier](https://github.com/eliottcassidy2000/math/blob/c310115144b41fb18824eafb1bf69e9925a516e2/05-knowledge/hypotheses/HYP-2221-perfect-aliquot-fixed-point-carrier.md): the scalar abundancy condition hides a prime-power factor bank. Likewise a terminal parity condition is not a substitute for keeping all local residue states and testing compatibility along the path.
