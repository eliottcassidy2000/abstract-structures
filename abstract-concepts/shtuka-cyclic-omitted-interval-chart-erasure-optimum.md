# Equidistant interpolation charts: cyclic omitted intervals meet the erasure lower bound

The [shared-anchor read bank](https://github.com/eliottcassidy2000/math/blob/c3664696c127563aa281ab95f6a5c96e76a45a33/research/absolute-shtuka-single-anchor-local-chart-bank.md) and the [nearest-anchor bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/aec87281354075920aecd708e91e9459513bb474/notes/sparse-k-chart-bank-arbitrary-valuation-boards.md) need at most n−b+1 physical charts at one prime. The atlas [complement matching card](https://github.com/eliottcassidy2000/abstract-structures/blob/cdd305185dadcaa05088724f7036d68131806c61/abstract-concepts/shtuka-crt-erasure-triples-complement-matching.md) instead treats erasures where pair obligations at several primes generate a graph. Here the single-prime erasures form an exact polynomial evaluation code, even over full p-adic precision.

## The optimum

Use n=p marks x_i=p^s i for 0≤i<p, with s≥1 and 2≤b<p. To infer every b-site chart after up to e physical chart erasures, the exact minimum is r+e where r=p−b+1, for 0≤e≤b−1. In a chart omit a cyclic interval of b-complement length p−b. Take any r+e distinct translates of this omitted interval. More generally, for n≤p initial consecutive marks, the nonwrapping translates give the same optimum whenever r+e≤b+1 (and 2≤b<n).

## Proof

Normalize the coordinate to Z=X/p^s and write G(Z)=F(p^s Z), where F is the degree-<n interpolant. For chart S let R_S denote the remainder of G by the monic normalized root polynomial A_S(Z). The original chart passes iff the coefficient of Z^j in R_S is divisible by p^(sj) for 0≤j<b.

The top remainder coefficient is [Z^(-1)] G/A_S, expanded at infinity. It only uses the r coefficients g_(b−1),...,g_(n−1) of G. Its row in that order is h_0(S),...,h_(r−1)(S), given by the first r coefficients of

    1 / prod_(i in S) (1−i t)
      = prod_(i not in S) (1−i t) / prod_(all i) (1−i t).

The fixed denominator acts by an integral unit-triangular change of coordinates. Reversing polynomial coordinates now gives the row of the omitted monic root product. Thus invertibility of r such rows mod p implies that all the g_(b−1),...,g_(n−1) lie in p^(s(b−1)) ℤ_p whenever those r charts pass. The entire high-degree contribution then passes every chart, since monic remainders have integral coefficients before reversing the coordinate scaling. The low-degree polynomial has degree <b−1 and passes everywhere as soon as it passes on any surviving chart; its remainder is itself. No free lower-chart hypothesis is needed for the construction.

Put d=r−1 and P(Z)=prod_(j=0,...,d−1)(Z−j). A cyclic translate of the omitted interval gives P(Z−a) mod p. Its Z^(d−j) coefficient as a polynomial in a has degree j and leading coefficient (−1)^j binom(d,j), nonzero since d<p. The translated rows are a fixed invertible change of the Vandermonde rows at distinct a. Any r of them therefore suffice, and nonempty proper intervals have distinct translates because the additive group of F_p has prime order. The nonwrapping variant has b+1 such translates.

For the lower bound, after e erasures from a bank smaller than r+e, fewer than r top rows remain (if the bank has at most e entries, erase them all). Choose a nonzero vector in their joint mod-p kernel, lift it to coefficients of a polynomial H supported on degrees b−1 through n−1, and use G=p^(s(b−1)−1)H. Raw values and all smaller chart tests are integral. Lower coefficients in every b-chart are already sufficiently divisible, while the top coefficient passes iff the corresponding mod-p row annihilates H. Some row in the full translated bank does not annihilate it. This produces a false acceptance on the smaller surviving bank. For n=p, “nonwrapping” is not needed: any erasure set of the stated size works. Example: n=p=7, b=4, e=2 needs exactly six distinct charts.

No shared-prime bank, height inequality or global shtuka descent is asserted.

## Three archive checks

* [July confluent tournament Vandermonde](https://github.com/eliottcassidy2000/math/blob/663eb4b8a3546949272e0067e1dfaaf0aabce2ec/01-canon/theorems/THM-2033-the-nc2-wall-is-the-confluent-transitivity-vandermonde.md): a repeated translation mark kills a Vandermonde row just as a repeated archive channel degree does. Here repeating marks is not an erasure repair: there is no physical derivative chart.
* [June Erdős–Gyárfás dyadic cycle census](https://github.com/eliottcassidy2000/math/blob/663eb4b8a3546949272e0067e1dfaaf0aabce2ec/04-computation/erdos_gyarfas_power_of_two_cycle_s709.py): the cyclic layout is indexed by a prime cycle, but the proof uses its distinct translates, not the presence of a power-of-two graph cycle. Removing an arbitrary set of translation labels does not need to preserve a connected run.
* [December planar branch Smith code](https://github.com/eliottcassidy2000/math/blob/663eb4b8a3546949272e0067e1dfaaf0aabce2ec/05-knowledge/results/planar_branch_smith_ladder_graded_reed_solomon_distance_20261210.md): both are leading-digit evaluation codes. Here an invertible survivor matrix over the DVR lifts the decision through every digit, rather than assuming a residue-distance code suffices by itself.

## Finite rank replay

Checks 10,359 survivor sets on complete prime cycles p≤13.

```js
function* subsets(A,k,i=0,S=[]){if(!k){yield S;return;}for(let j=i;j<=A.length-k;j++)yield* subsets(A,k-1,j+1,[...S,A[j]]);}
function rank(B,p){let A=B.map(x=>x.slice()),l=0;const r=A[0].length;for(let c=0;c<r;c++){let j=l;while(j<A.length&&!A[j][c])j++;if(j===A.length)continue;[A[l],A[j]]=[A[j],A[l]];for(let i=l+1;i<A.length;i++){const t=A[i][c],u=A[l][c];for(let k=c;k<r;k++)A[i][k]=((u*A[i][k]-t*A[l][k])%p+p)%p;}l++;}return l;}
let tested=0;
for(const p of [2,3,5,7,11,13])for(let b=2;b<p;b++){
 const r=p-b+1,B=[];
 for(let a=0;a<p;a++){let f=[1];for(let j=0;j<r-1;j++){let g=Array(f.length+1).fill(0);for(let k=0;k<f.length;k++){g[k]=(g[k]-(a+j)*f[k]%p+p)%p;g[k+1]=(g[k+1]+f[k])%p;}f=g;}B.push(f);}
 for(const S of subsets(B,r)){if(rank(S,p)!==r)throw Error([p,b]);tested++;}
}console.log(tested);
```
