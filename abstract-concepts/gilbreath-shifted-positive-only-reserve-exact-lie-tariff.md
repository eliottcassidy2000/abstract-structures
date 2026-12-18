# Exact lie tariff for the positive-only shifted Gilbreath tape

Start from [the 16-lane shifted short-tape reserve](https://github.com/eliottcassidy2000/math/blob/4dbc7d1db0c378fdc8bc009c00bc62ea750c8d29/research/cauchy-gilbreath-shifted-short-tape-reserve-ladder.md). Keep the *positions* of every reported disagreement on adjacent lane sites, discard all agreement information, and allow at most e of the reported disagreements to be false. Each lane can be complemented independently. These assumptions describe a weaker source of information than the full two-sided report decoder.

Decompose the positive reports into runs of consecutive edges in each lane. Let S be the sum of ceil(s/2) over run lengths s, and O the number of odd-length runs. The exact guaranteed surviving odd count is

    R(e) = max(0, S−min(e,O)−floor((e−min(e,O))/2)).

Within a run, if r sites are ones, at most 2r of its s edges can genuinely disagree. Conversely for r≤floor(s/2), choose r isolated interior sites, each having two incident edges; this hits exactly 2r. For r=ceil(s/2) an alternating coloring hits them all. Hence the minimum false reports needed at that many ones is max(s−2r,0). Starting from the no-error minimum ceil(s/2), deleting the first required one costs one false report on each odd run, then all remaining deletions cost two. The runs have disjoint vertex sets; put all unrestricted vertices at zero. Selecting the cheapest deletions across runs achieves the displayed formula and its lower bound. Exhaustive checking covered all report sets on single lanes of length through 10 and budgets 0 through 3.

For example, if there are two runs of lengths 4 and 3, the guarantees at budgets 0 through 5 are (4,3,3,2,2,1), while subtracting one from a fixed matching for each bad report gives just (4,3,2,1,0,0). Keeping only the zero-run test loses even more: it detects the transition from no guarantee to one, not the recovery curve.

Streaming computation on the actual shifted tape uses (S,O) and the trailing positive-run length in each lane. At a positive report making the trailing length odd, increment both S and O. At a positive report making it even, decrement O and leave S unchanged. At a nonpositive report reset the trailing length but do not change S or O. This supplies a finite prime-tape test without constructing signed suffixes. It still reads parity and does not supply an integer height bound or settle Gilbreath.

The [filtration pair-law obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/baa95328a4c641565856ae8bcff8c132e9195df8/sources/heraclitus-project-zeros-pairwise-filtration-law-gluing-obstruction.md) is the same opposition graph at the level of possible signs, but uses a different objective: minimizing worst-edge *probability* under fair random marginals is not counting how few ones a single feasible word can have under a fixed number of false reports.

## Three archive comparisons

- [Berggren angle boundary language](https://github.com/eliottcassidy2000/math/blob/9afb6390d669d03fe33906f653e724da2757bb54/07-reflections/berggren-descendant-angle-language-density-and-rxtx-41-echo-codex-20260816.md): the exact period-four boundary words retain order, not just counts. Here run-length parity is exactly the minimum extra state that separates one-price repairs from two-price repairs.
- [Reciprocal phase graph saturation](https://github.com/eliottcassidy2000/math/blob/88a3f8296d5b25a206d291a9699833e794dc7b26/01-canon/theorems/THM-4110-sparse-reciprocal-phase-graph-saturation-and-ap13-torsion-tariff.md): cycles and physical equality give stronger data than edge totals. The positive-only binary lanes are paths, so a local price inventory suffices; for a general opposition graph a matching tariff cannot be assumed.
- [Moore route-machine erasures](https://github.com/eliottcassidy2000/math/blob/c638034d3533ade1073d1606a28171b30ca041cf/05-knowledge/results/moore_fixed_order_spectra_20261124/MOORE-ROUTE-MACHINE.md): route witnesses retain their actual selected coordinates. Here keeping positions rather than just each lane's disagreement total allows the one-/two-price allocation.

## Finite replay through three million

I replayed the shifted tape through 3,000,000 (216,815 odd primes). The exact positive-only widths by desired reserve, allowing the stated number of false positive reports, are:

| false reports | 1 odd | 2 odds | 4 odds | 8 odds | 16 odds | 24 odds |
|---:|---:|---:|---:|---:|---:|---:|
| 0 | 34 | 37 | 50 | 68 | 106 | 125 |
| 1 | 37 | 48 | 53 | 74 | 108 | 126 |
| 2 | 45 | 49 | 57 | 76 | 111 | 133 |
| 3 | 48 | 53 | 61 | 77 | 114 | 134 |

For eight odd cells with two false reports, width 76 is sharp in this sample. At width 75 the first failing prime is 1,502,569. These are not the larger 30-million parameters in the cited paper. The streaming delta against its replay is:

```js
// On a new prime, run.fill(0); pos=0; odd=0.
// At each newly visible comparison h[i], let j=i&(L-1).
if(h[i]) {
  run[j]++;
  if(run[j]%2) { pos++; odd++; } else odd--;
} else run[j]=0;
const cheap=Math.min(errorBudget,odd);
const reserve=Math.max(0,pos-cheap-Math.floor((errorBudget-cheap)/2));
```
