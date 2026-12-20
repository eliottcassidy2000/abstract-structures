# Three gates have no common optimum for all detour tails

The [two-gate stochastic dominance theorem](https://github.com/eliottcassidy2000/math/blob/8042f81e8335a8271ec3a4d44e148a46a1609c23/research/hadamard-gold32-two-gate-face-stochastic-dominance.md) does not extend to three retained gates. In the independent m-bit model, a random face fixes each coordinate with probability q, to a fair bit, and otherwise leaves it free. Transport pays two swaps per fixed-coordinate mismatch to the closest retained gate. This is a theorem about the abstract gate model, not an assertion of extra Gold32 charts.

For three distinct gates let n_i count coordinates in which gate i alone differs, and let c count constant coordinates. Set A=1−q/2 and B=1−q. The chance of **zero detour** is exactly

    3 A^m − Σ_i A^(c+n_i) B^(m−c−n_i) + A^c B^(m−c).

Each single gate meets the face with probability A^m. The two gates other than i agree in c+n_i places, and all three agree in c; inclusion–exclusion gives the formula. When 0<q<1, changing a constant coordinate to a singleton type reduces two pair penalties and the triple correction by the same relative factor q/(2A). Each affected pair penalty is at least as big as the triple correction; the net coverage gain is strictly positive. Thus optimal banks have c=0. For fixed sum n_1+n_2+n_3=m, minimizing the sum of (A/B)^n_i strictly favors integer balancing: if two counts differ by two or more, transfer one from the larger to the smaller. Up to gate relabeling and cube symmetries this determines every zero-detour optimum. Balanced types are feasible with distinct gates for all m≥2.

The **largest half-detour** for a balanced bank is exactly floor(2m/3). When the face is a vertex, total distance to the three gates is at most 2m, since each column has a singleton. Choosing the minority orientation in every column attains minimum distance m−max(n_i)=floor(2m/3). A partial face cannot be farther than any full vertex extending it. But a different three-gate bank containing an antipodal pair has worst half-detour at most floor(m/2). The minority vertex has positive probability whenever q>0. Thus for m=3 and every m≥5 there is no simultaneously optimal law at all thresholds. The same conclusion holds for m=4 at q=1/2 by the explicit count below.

## Uniform endpoint model: explicit crossing tails

The entries are counts of random faces with half-detour at least 1 and at least 2, with each free bit counted twice, so the denominator is 4^m.

| m | Three retained gates | tail ≥1 | tail ≥2 |
|---:|---|---:|---:|
| 3 | 100,010,001 | 11 | 1 |
| 3 | 000,100,011 | 13 | 0 |
| 4 | 0001,0010,1100 | 81 | 7 |
| 4 | 0000,0001,1110 | 91 | 3 |

The 3-bit balanced bank uniquely optimizes the first tail up to symmetry, but does not optimize the second. This separates zero-detour probability from worst-case protection, even though the two-gate theorem optimizes both with the same choice. Independent erasure of whole gates and majority reconstruction are different operations, as in the [one-survivor theorem](https://github.com/eliottcassidy2000/math/blob/20ddf10b028b41694f471b4ff3d75004ccd29407/research/gauss-gold32-majority-erasure-recovery.md).

```js
function tails(gates) {
  const m=gates[0].length, hist=Array(m+1).fill(0);
  for(let x=0;x<4**m;x++) {
    const f=Array.from({length:m},(_,i)=>(x>>>(2*i))&3);
    const d=Math.min(...gates.map(g=>f.reduce((n,t,i)=>n+(t>=2&&t-2!==+g[i]),0)));
    hist[d]++;
  }
  return [hist.slice(1).reduce((a,b)=>a+b),hist.slice(2).reduce((a,b)=>a+b)];
}
const got=[["100","010","001"],["000","100","011"],
           ["0001","0010","1100"],["0000","0001","1110"]].map(tails);
if(JSON.stringify(got)!=="[[11,1],[13,0],[81,7],[91,3]]") throw Error(got);
```

## Transfers and their limits

- [Aliquot boundary](https://github.com/eliottcassidy2000/math/blob/c7a21d6fbb8cd576941e67a520a260585e0d1356/05-knowledge/results/session334_switching_compass_and_three_strands_20261114/ALIQUOT_BOUNDARY.md): comparing valuations gives necessary cancellation faces, not persistence on the smooth rail. Likewise a face with no extra-swap penalty is a special local test; it does not optimize the high-tail criterion.
- [Prime-power race correction](https://github.com/eliottcassidy2000/math/blob/3ea65b33d044eb28be55aab999266dc4d5f48a14/05-knowledge/results/prime_power_bias_collatz_collector_20261014.md): the aggregate prime-power trace can be biased by squares. The exact corresponding bookkeeping move here is retaining the three-way inclusion–exclusion correction; pair penalties alone do not give the no-detour mass.
- [Faulhaber–Pascal stencil audit](https://github.com/eliottcassidy2000/math/blob/7828c2ecba3963bb63f2fba4e7e1d57e8dc437ed/05-knowledge/results/owner_triangle_decode_boxeph_S147.out): matching early rows does not identify a local stencil. Here joint costs (three columns per state) reproduce both tails, while the first marginal alone hides their crossing.

In binary Gilbreath transport, the separate multi-swap analogue is exact: at d=L−1 with L a power of two, take any number r of spaced adjacent swaps of unequal half-gap parities starting at j,j+L,…,j+(r−1)L, with no overlapping swapped pairs (L≥2). The output discrepancy before clipping is X^j(1+X^L) times the geometric sum of r translates, hence X^j(1+X^(rL)). Only two witnesses survive however many swaps occurred. One can perform the swaps on the underlying half gaps, preserving the total gap sum; that operation need not preserve prime adjacency. This is a binary observer obstruction, not an integer Gilbreath wall theorem.
