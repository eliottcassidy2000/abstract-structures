# Homometric singleton clocks: three cuts see what two cannot

Start from the [heterogeneous slit hierarchy](https://github.com/eliottcassidy2000/abstract-structures/blob/f7633b9e55443e358c38a89064e553bf026efbda/concepts/guarded-computation/heterogeneous-singleton-clock-sorted-cut-hierarchy.md). A clock consists of dense blocks of total sizes at least 4, joined in a cycle by single edges. Its entire fault-price list is a function of the size multiset. For two or three components, all cheapest banks cut just the corresponding number of those outer edges. The ordered component sizes are consecutive sums between cuts.

## Infinite alias, sharp first distinguishing order

For integers b and d with d>0 and b−d≥4, put a=b−d and c=b+d. Compare
```
A = (a,b,c,a,c,b)
B = (a,b,c,b,a,c).
```
These are not dihedrally equivalent: from either a in A, each two-block continuation immediately after a in either direction has size b+c; in B each a has one side whose next two blocks sum to a+c. Their price lists agree. Their entire two-cut component-size decks agree, even decorated with the number of blocks on both sides. In fact their clockwise interval sums agree separately at each interval length:

- One block: two copies each of a,b,c.
- Two blocks: two copies each of a+b,a+c,b+c.
- Three blocks: four copies of a+b+c plus a+2c,a+2b for A and 2b+c,2a+c for B. The latter pairs agree because a+c=2b.
- Lengths four and five are complements.

In circle coordinates on Z/(6b), let F be the indicator of the six cumulative boundary positions. The undecked two-cut spectrum is precisely the information in the cyclic autocorrelation Σ_x F(x)F(x+h): shorter distances have multiplicity equal to this autocorrelation, except at the antipode where the count is half. Hence this is literal [homometry in the autocorrelation sense](https://arxiv.org/abs/0808.0094), not just a shared first moment.

But the cheapest three-cut partition with component sizes (a,2b,3b+d) occurs twice in B and never in A. To get a, the component must be a singleton block of size a. A component of size 2b cannot be one block (c<2b) or at least three blocks (every three-consecutive sum is at least 3b−d>2b). Thus it is the pair a+c, adjacent to the singleton a because three arcs partition the circle. There is no such side in A, and one at each a in B.

At the first example, N=30, the common shorter-component spectrum is (4,4,5,5,6,6,9,9,10,10,11,11,14,15,15). The distinguishing three-cut size multiset is (4,10,16). The following exhaustive replay visits every dihedral class of cyclic lists of integers ≥4, length ≥2 and total ≤30: 1,366 classes, with just this collision, even if one only decorates the two-cut data with the *unoriented* width multiset.

```js
const enumerate = function enumerate(cap){let checked=0,found=[];const M=new Map;function read(a){const n=a.length,N=a.reduce((s,x)=>s+x);for(const b of [a,a.slice().reverse()])for(let i=0;i<n;i++){const c=[...b.slice(i),...b.slice(0,i)];let j=0;while(j<n&&c[j]===a[j])j++;if(c[j]<a[j])return;}checked++;let p=[0];for(const b of a.slice(0,-1))p.push(p.at(-1)+b);const D=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)D.push(Math.min(p[j]-p[i],N-p[j]+p[i]));const key=a.slice().sort((x,y)=>x-y).join(",")+"|"+D.sort((x,y)=>x-y).join(",");if(M.has(key))found.push([N,M.get(key),a]);else M.set(key,a);}function f(a,N){if(a.length>=2)read(a);for(let x=4;x+N<=cap;x++)f([...a,x],x+N);}f([],0);return {checked,found};};
const {checked,found}=enumerate(30);
if(checked!==1366 || JSON.stringify(found)!=="[[30,[4,5,6,4,6,5],[4,5,6,5,4,6]]]") throw Error("collision census");
```

## Dictionary and limit

The [necklace metagraph](https://github.com/eliottcassidy2000/math/blob/cc9d904745888477b2fda4e643359dbff51e851d/05-knowledge/results/cyclictriple_composition_20261026/check.py) supplies the quotient by cyclic order and reflection; the earlier Paley-versus-carousel path-cover comparison motivates testing a whole order of observations rather than comparing one tally; and the [Gilbreath mixed-rank erasure example](https://github.com/eliottcassidy2000/math/blob/6cc9dbaab568f06fa1c59f38d87e2f25ee4a1cb9/research/gilbreath-lucas-diagonal-half-cube-erasure-and-mixed-rank.md) motivates looking for a two-boundary collision broken by an extra simultaneous read. These last two are prompts for the test, not reductions. The theorem concerns a finite comparison clock and does not construct cross-prime transport.
