# A seventh-moment cut: 1,757 depth-six positive ties

Conditional on a degree-57 Moore graph, the farther endpoint has a positive certificate at denominator 64 with at most 1,757 ties. This does not construct the Moore graph. It combines the sixth-moment analysis of [Hadamard](https://github.com/eliottcassidy2000/math/blob/94166949ac531ab53478bdcff28367c704c1d27d/research/hadamard-moore-sixth-moment-complement-1764-ties.md) with the joint basis and reserve matching of [Neményi](https://github.com/eliottcassidy2000/math/blob/9bfe9d51b12a887877c6ce24a497177e4939e750/research/nemenyi-moore-matroid-pin-matching-1781-ties.md#sixth-moment-and-a-local-projector-bound-1759-ties).

## Mark one repeated shore of a heptagon

The full leaf adjacency A splits into shore constants, where it acts by B=J_57−I, and contrasts with eigenvalues 7 and −8. On contrasts, A^3=57A−56I and A^4=3192I−113A. Therefore there are exactly 3024 length-four paths between distinct leaves x,y of one shore: this is ((B^4)_{ii}−3192)/56. These walks are simple since there are no length-two walks between x,y in the leaf graph. Likewise, across different shores, any nonadjacent pair has exactly ((B^3)_{ij}−57)/56=54 length-three paths. There are 56 paths x–a–b–y of length three, one per first-step shore (unique common neighbor of a and y, necessarily a leaf).

For a given x–a–b–y, a length-four x-to-y path that intersects its interior can only have a as first interior vertex or b as last. In the middle it would require a two-step path between adjacent vertices. At the opposite end it would require an edge a–y or b–x. There are 54 choices in each of the two permitted cases, and the cases are disjoint because a and b are adjacent and cannot have a common neighbor. Thus there are 2916 length-four paths disjoint in the interior from this length-three path. Each yields one simple heptagon. The total number of repeated-shore marks, summing over all heptagons with multiplicity, is exactly
`57 * binom(56,2) * 56 * 2916 = 14334122880`.
There is no extra factor of two: the two arcs between each marked unordered pair have lengths three and four, and fixing one direction of reading the unordered pair leaves one of each.

## Sampling and integer replay

Let P_j=(16)_j/(57)_j. A heptagon with t repeated shores survives with probability P_(7−t), at least P_7+t(P_6−P_7); successive differences only increase as the index decreases. No shore can occur more than twice because equal-shore vertices have cyclic distance at least three. In a girth-at-least-five regular graph, a rooted closed walk of length seven either is a heptagon or reduces to a pentagon after one immediate cyclic reversal. For a given oriented pentagon, loops with an excursion off the pentagon have 5(d−2) cyclic placements; loops along the pentagon with one reversed edge have five placements. Each has seven distinct rooted positions. This gives 7(d−1) times the length-five trace. Removing this term in the full leaf graph gives 1521009705600 rooted oriented simple heptagons.

Use the nonnegative polynomial (7−x)(10x³−4x²−220x+69)² on the complement's contrast spectrum, contained in [−8,7]. Its sixth coefficient is +780, its seventh coefficient is −100, which is why the earlier *upper* sixth moment combines with this *lower* seventh moment. The upper mean divided by its value at −8 is 3047230210860752716800 / 251467785527292734400 < 13. Hence some sixteen-shore complement supports at most 12 ambient −8 modes. The pruning bank needs at most 1672−55·16+12=804 pins. The previously proved reserve matching applies to every dimension through 806, unchanged. Counting retained tree edges gives 3249−41·56+804=1757.

```js
const b=16n,d=b-1n,n=56n*b;
const fall=(s,k)=>{let r=1n;for(let i=0n;i<k;i++)r*=s-i;return r};
const den=fall(57n,7n),P=k=>fall(b,BigInt(k))*(den/fall(57n,BigInt(k)));
const e=2389839760n*P(6)+135181200n*(P(5)-P(6))
       +2457840n*(P(4)-2n*P(5)+P(6))
       +819280n*(P(3)-3n*P(4)+3n*P(5)-P(6));
const raw=[n*den,0n,n*d*den,0n,n*d*(2n*d-1n)*den,530893440n*P(5),
 n*(5n*d**3n-6n*d**2n+2n*d)*den+12n*e,
 1521009705600n*P(7)+14n*14334122880n*(P(6)-P(7))+7n*(d-1n)*530893440n*P(5)];
const M=raw.map((x,i)=>x-(d**BigInt(i)+d*(-1n)**BigInt(i))*den);
const q=[69n,-220n,-4n,10n];let num=0n;
for(let i=0;i<4;i++)for(let j=0;j<4;j++)num+=q[i]*q[j]*(7n*M[i+j]-M[i+j+1]);
const v=q.reduce((a,x,i)=>a+x*(-8n)**BigInt(i),0n);
if(num/(15n*v*v*den)!==12n)throw Error("seventh-moment bound");
```

## Three archive comparisons

- [Simplicial Rédei census](https://github.com/eliottcassidy2000/math/blob/4f7305781218386182a680f7e11c0bd2b45408a9/05-knowledge/results/simplicial_redei_n7_s90.out): the n=7 census bins labeled tournaments by a cyclic-core observer. An analogous enumeration for the Moore bound would bin cyclic shore words by the exact equality pattern of their seven positions, not just by how many labels repeat. The next target is the pair-mark moment.
- [Tournament Helmholtz/Perron split](https://github.com/eliottcassidy2000/math/blob/b73a42117779e0694ac493c858af7a0ae890714b/01-canon/theorems/THM-895-helmholtz-identity-perron-census.md): the score axis misses interior Perron distinctions. In the leaf count, the analogous removal is exact rather than statistical: subtract the full equitable-shore quotient trace at every degree before reading contrast eigenvalues.
- [Torus-knot winding audit](https://github.com/eliottcassidy2000/math/blob/942626a6e494611d6d377cd4c35cd3ef90e1fc9d/05-knowledge/results/session171_knots_information_20261103/knots/AUDIT.md): primitive projected slope and ambient sheet counts are different observables. Here simple heptagons upstairs may repeat a shore downstairs; counting only simple projected loops would omit exactly the marked correction used here.
