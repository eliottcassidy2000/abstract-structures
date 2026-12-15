# Independent movers strengthen the Moore spectral remainder bound

A 51-pin repair of a hypothetical degree-57 Moore guard is still open. The [earlier all-moved screen](https://github.com/eliottcassidy2000/math/blob/6c8ce42d2127b4657c0946c4255f07911281e6bf/research/moore-57-ferrers-48-to-56-pin-bound.md#follow-up-5156-with-an-all-moved-requirement-at-51) allowed residual orders 673 through 917. Keeping the zero adjacency between the chosen mover set and the survivors strengthens this to **673 through 777**. The maximum common-neighbor block is now **6 through 12** rather than 5 through 18. This is a necessary screen on the first candidate budget, not a construction or a proof of graph existence.

## A marked two-set spectral bound

Let A be the adjacency of the hypothetical graph on 3250 vertices. Its eigenvalues are 57,7,−8, so B=A+8I−J/50 is positive semidefinite. Let x indicate the m moved sites and y the r survivors. The marks matter: x and y are disjoint, the movers are independent, and there are *no* edges between movers and survivors. If a is the surviving average degree, the compressed Gram entries are

    xᵀBx = 8m − m²/50,
    xᵀBy = −mr/50,
    yᵀBy = r(a+8) − r²/50.

The determinant of this 2-by-2 Gram matrix is nonnegative. For m>0 this rearranges exactly to

    a ≥ 8r/(400−m) − 8.

The unmarked one-vector argument gives r/50−8. The new denominator is earned by the *same physical zero cut*, not by paying for independent roots again. More generally in a d-regular graph on n vertices with least eigenvalue −λ, the same argument gives a ≥ λ(d+λ)r/[nλ−(d+λ)m]−λ whenever the denominator is positive and the marks have the stated properties.

## Integer screen at 51

Write u=51−m, L=3250−58m−u, D=r−L. Use the [corrected overlap credit and three-path cap](https://github.com/eliottcassidy2000/math/blob/259dc34fa9e9a65c54fe8fad48dd5f797ecac7d9/research/moore-57-51-pin-bound-repaired-without-girth-seven.md): alongside the spectral lower bound use

    ar ≥ (57−m)r − min(57u,ur) + 6D;
    a[(a−1)²+1] ≤ r−1.

Pentagons remain legal. If the maximum block t is too concentrated, the two surviving branch centers and the matching between their leaf sets leave a hexagon: at least 56−2(m−t)−u matched pairs survive. Require that number to be below two. For overlap charge D, the pair-count and cut bounds are m(m−1)/t and t(m−t)+t−1. There is also a rounding bound: for a given mover the block contributions j−1 sum to m−1, and its fractional charges are (j−1)/j. With each j≤t, concavity of s/(s+1) shows the minimum is obtained by filling as many t−1 shares as possible and one remainder. Sum over movers; each actual block's charges sum to its duplicate charge j−1. The replay uses ceilings throughout.

Only m=51 survives this screen. The permissible residual bands by t are:

| t | r |
|---:|---:|
| 6 | 717–777 |
| 7 | 676–777 |
| 8 | 673–777 |
| 9 | 678–777 |
| 10 | 711–777 |
| 11 | 742–777 |
| 12 | 771–777 |

The cases m=0,1 fail even by the number of sites left before the 917 cap. The replay checks every remaining scalar case and does not enumerate graphs or assume transitivity.

```js
const out=[];for(let m=2;m<=51;m++){const u=51-m,L=3250-58*m-u;for(let t=2;t<=m;t++){if(56-2*(m-t)-u>=2)continue;const q=Math.floor((m-1)/(t-1)),j=(m-1)%(t-1);const min=Math.max(t-1+t*(m-t),Math.ceil(m*(m-1)/t),Math.ceil(m*(q*(t-1)*(j+1)+j*t)/(t*(j+1))));let hits=[];for(let r=Math.max(1,L+min);r<=917;r++){const D=r-L,local=(57-m)*r-Math.min(57*u,u*r)+6*D;
const [a,b]=(local*(400-m)>=r*(8*r-8*(400-m))?[local,r]:[8*r-8*(400-m),400-m]).map(BigInt);
if(a*((a-b)**2n+b*b)<=BigInt(r-1)*b**3n)hits.push(r);
}if(hits.length)out.push([m,t,min,hits[0],hits.at(-1),hits.length]);}}console.log(out);
```

**Archive lens.** The [weighted guard observation problem](observed-guard-repair-weighted-transversal-moore-seven.md) has a different zero transcript: there are no moved sites on the all-unchanged branch, so the marked two-set gain is absent there. The [Ferrers carry comparisons](zeckendorf-golden-norm-marked-sheet-unimodular-probes.md) similarly distinguish a joint constraint on named carriers from two standalone counts. None of these finite arguments gives a prime-gap or Hodge residue assertion.
