# Hamilton reciprocity reads: exact shore recovery and random-cycle bias

Start with the public [antipodal K4 reciprocity sidecar](https://github.com/eliottcassidy2000/math/blob/66c4fc891045967cf17c9843bad5e752491fe892/research/eight-plane-antipodal-k4-reciprocity-face-read.md) for the actual eight-plane cell quotient, and the [archive's cycle-parity span](https://github.com/eliottcassidy2000/math/blob/91602d899f6b6e8c202ab6a1be362b2d6fe61415/research/tournament-cycle-parity-odd-even-entropy-polygon.md). Generalize the observer to Hamilton cycles of the labeled complete graph on n≥4 vertices; this generalization does not assert more planes exist, or identify Legendre symbols with geometric monodromy. These are undirected cycle reads of edge labels, not directed Hamilton counts in a tournament.

Let r_i be 1 when the attached odd prime is 3 mod 4. By quadratic reciprocity the defect bit of edge ij is r_i r_j. A read takes the XOR of those bits around a cycle.

## Complete-bank identifiability

Two Hamilton cycles have symmetric difference any prescribed four-cycle: use the other two disjoint paths joining its endpoints in both cycles and reverse one path to exchange the connectors, padding the paths with the other vertices. The four-cycle with opposite pairs i,j and k,l has bit (r_i+r_j)(r_k+r_l). Thus test whether **some disjoint pair k,l** gives a one: when both shores have at least two vertices this is exactly the predicate r_i≠r_j. In the exceptional masks, where one shore has size zero or one, every four-cycle reads zero.

Complementing the mask adds 1+r_i+r_j to each edge, so every even cycle ties and every odd cycle flips. Thus when n is even the full Hamilton bank recovers the unordered two shores unless a shore has size at most one (these exceptional masks all give the zero Hamilton bank). One triangle names the shores for a nonexceptional mask, or distinguishes the two exceptional families without locating a possible singleton. When n is odd the full Hamilton bank names the shores already, or identifies one of the two exceptional families (all zero or all one), still without locating a singleton. Consequently the exact number of distinct reports is 2^(n−1)−n for even n and 2^n−2n for odd n, giving 4,22,26,114,120,494 at n=4 through 9.

## Random-cycle read is governed by cyclic runs

Distinguish exact decoding from the signal of a single random Hamilton read. Write a=sum r_i, b=n−a, with both positive. In a uniformly random cyclic order, let k be the number of runs in the a-shore. The number of a-to-a edges is a−k, so the sign read is (−1)^(a−k). On an indexed circle every fixed-size placement is uniform. Mark the start of one a-run; choose its site and positive compositions of a and b into the k alternating runs. Divide by k to forget the marked start. Hence

    P(k) = [n/k · binom(a−1,k−1) · binom(b−1,k−1)] / binom(n,a).

By the binomial theorem the signed mean is exactly

    E[sign] = (−1)^a [x^b](1−x)^a(1+x)^(b−1) / binom(n−1,b).

When a=b=m this specializes to (−1)^floor(m/2) · 2 binom(m−1,floor(m/2))/binom(2m,m), of absolute size asymptotic to sqrt(2)·2^(−m). For exactly two marked primes the minus sign occurs iff their edge is in the cycle, a probability 2/(n−1), so this sparse report is nothing like a fair bit.

More generally for a,b>=2 let k0=min(a,b−1) and rho=b/(a−1). Pair k0 factors as 1−x² and bound their coefficient magnitudes by those of 1+x². Evaluating the resulting nonnegative polynomial at rho bounds the numerator by rho^(−b)(1+rho)^(n−1)[(1+rho²)/(1+rho)^2]^k0. The binomial probability at b with success parameter b/(n−1) is a mode, at least 1/n. Thus the bias is at most n exp(−2k0 b(a−1)/(n−1)^2). In particular every fixed balanced range a,b≥epsilon*n has exponentially small bias. This concerns the exact sampling law on cycles with a fixed mask; it does not sample primes or establish independence of multiple cycle reads.

Verified the run-count and coefficient formulas on 16,348 indexed binary words across all 75 nontrivial width/weight choices up to n=13.

## Three archive lenses

- [Gordian continuation profiles](https://github.com/eliottcassidy2000/math/blob/66c4fc891045967cf17c9843bad5e752491fe892/07-reflections/the-gordian-object-is-a-min-plus-profile-not-a-tournament-codex-20260724.md): a one-probe alias can separate after a named continuation; here one odd-length probe names the recovered unordered shores.
- [Nodal honeycomb Frobenius ranks](https://github.com/eliottcassidy2000/math/blob/66c4fc891045967cf17c9843bad5e752491fe892/05-knowledge/results/riemann_honeycomb_nodal_spectral_curve_frobenius_six_gap_20261211.md): split and norm-one clocks retain different branch data, and a scalar rank does not read the exponent. Here the random single-cycle bias cannot substitute for the full labeled report.
- [Euler-trail ceiling](https://github.com/eliottcassidy2000/math/blob/e57e816ea8b59a330a333d6ea2b7c8f248251e08/07-reflections/the-column-denominator-is-an-euler-characteristic-ceiling.md): the parity of actual traversals restricts the cores that a walk can realize. The run count here also uses the single closed physical traversal, not independent random edge indicators.

## Exact histogram replay

```js
function verify(){
 const choose=(n,k)=>{if(k<0||k>n)return 0;let b=1;for(let i=1;i<=k;i++)b=b*(n-i+1)/i;return Math.round(b);};
 let cases=0,wordChecks=0;
 for(let n=4;n<=13;n++)for(let a=1;a<n;a++){
   const b=n-a, counts=Array(Math.min(a,b)+1).fill(0);
   for(let x=0;x<1<<n;x++){
    let one=0,k=0;for(let j=0;j<n;j++){one+=(x>>j)&1;k+=((x>>j)&1)* (1-((x>>((j+n-1)%n))&1));}
    if(one===a){counts[k]++;wordChecks++;}
   }
   let bias=0;
   for(let k=1;k<counts.length;k++){let v=n*choose(a-1,k-1)*choose(b-1,k-1)/k;if(v!==counts[k])throw Error([n,a,k,v,counts[k]]);bias+=((a-k)%2?-1:1)*v;}
   let B=0;for(let k=0;k<=a;k++)B+=(k%2?-1:1)*choose(a,k)*choose(b-1,b-k);
   if(bias!==Math.round((a%2?-1:1)*n*B/a))throw Error([n,a,bias,B]);cases++;
 }
 return {cases,wordChecks};
}
console.log(verify());
```
