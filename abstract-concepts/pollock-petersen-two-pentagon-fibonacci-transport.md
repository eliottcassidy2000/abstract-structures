# The two Petersen pentagons give opposite clocks for five tetrahedral indices

Start from the [marked norm-fiber atlas](./marked-norm-fibers-sheet-switch-cube.md), the [Moore/Pollock pairing chart](https://github.com/eliottcassidy2000/math/blob/05d03d909b4dfc75c271d3d8a716c8f0c8274494/05-knowledge/results/paley27_moore_pollock_transport_20261209/POLLOCK.md), and the [fixed-center five-term barriers](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/pollock_five_uniform_cutoff_minor_mass_center_limits_20261209.md). The shared operation is a reversible move on the *integer index deviations*, not a numerical pairing of the numbers five and ten.

Write F(u)=(u³−u)/6, and let x be an integer five-vector of sum zero. For a common center C the exact tetrahedral residual is
```
D_C(x)=Σ_i F(C+x_i)−5F(C)=C K(x)+J(x),
K(x)=Σ_i x_i²/2,       J(x)=Σ_i x_i³/6.
```
Both K and J are integers. All physical tetrahedral indices are positive in this shifted convention if C+x_i≥2.

## The degree-two / degree-three graph dictionary

The Petersen graph has as vertices the ten unordered pairs of five sites; edges join disjoint pairs. Choose a pentagon around the five sites. Its sides and diagonals, considered as Petersen vertices, each give an induced C5 and the unused Petersen edges join them by a perfect matching. Each of those two C5s is a degree-two diameter-two Moore graph. Label the vertex ij by x_i+x_j. If A is the Petersen adjacency matrix, then A sends these ten labels to −2 times themselves: for ij, the three pairs on the complementary three sites give twice the sum of the complementary x's.

This is **the entire integral −2 eigenspace**, not a proper sublattice. The Petersen spectrum follows from A²+A=2I+all-ones and its zero trace: the −2 eigenspace has dimension four. The pair-sum map is injective on the four-dimensional zero-sum space. If its ten outputs are integral, differences x_i−x_j are integral and the common fractional class is killed by both 2 and 5; the original five coordinates are integral.

Let S rotate the five addresses cyclically. The two pentagon reads are E=I+S and B=I+S². On the zero-sum lattice EB=−S⁴, so both are reversible **over the integers**, and B is backwards E, up to rotation and negation. On the pair-sum labels one has
```
K(Ex)+K(Bx)=3K(x),       J(Ex)+J(Bx)=J(x).
D_C(Ex)+D_C(Bx)=D_(3C)(x).
```
Expansion proves the first two identities: the sums over all unordered pair sums squared and cubed are respectively three times Σx_i² and exactly Σx_i³. The last identity concerns *residuals*, not equality of two five-term representations at the same target. If C is large enough for both derived charts all terms are genuinely positive.

## Exact orbit clocks and a coverage obstruction

On the single ordered pentagon orbit x_t=E^t x for any integer t, rotation leaves both reads unchanged and negation reverses just J. Therefore
```
K_(t+1)=3K_t−K_(t−1),       J_(t+1)=J_t+J_(t−1).
```
The cubic correction is Fibonacci, while the quadratic cost has characteristic roots λ,λ⁻¹ with λ=(3+√5)/2. In particular J_(t+1)²−J_(t+1)J_t−J_t² changes sign at every turn. For any fixed nonzero seed, J_t=O_x(√K_t) in both directions, much smaller than the unrestricted cubic envelope of order K_t^(3/2).

More strongly, the height cost limits how many steps an arbitrary nonzero seed can contribute, *uniformly over seeds*. Write K_t=aλ^t+bλ^−t. Since every K_t is a positive integer, a,b are positive (a zero would force K_t→0 on one end). The invariant K_(t+1)²−3K_(t+1)K_t+K_t²=−5ab is a nonzero integer, so ab≥1/5. If K_t≤M, then t belongs to an interval of length at most log_λ(5M²). In a positive five-term witness of value at most X, all five shifted indices and their common average are O(X^(1/3)), giving K_t=O(X^(2/3)). The common integer center itself has only O(X^(1/3)) choices. Consequently, letting the center vary freely, any one ordered pentagon orbit supplies only O(X^(1/3) log X) target values up to X, with a uniform constant. A bank of these orbits that covers the first X values needs Ω(X^(2/3)/log X) different seeded orbits. A finite bank of ordered seeds cannot prove universality by this one marked move.

This leaves open constructions that change the pentagon order between steps, leave the fixed-center slice, or use a genuinely new height selection. The exact next proof question is whether cross-order moves can be directed to hit a prescribed signed correction, rather than just increase the library. Neither the five-tetrahedral conjecture nor the seven-octahedral conjecture is resolved here.

## Integer replay

This checks 14,641 marked integer deviation packets, as a separate audit of the identities.
```js

const add=(a,k)=>a.map((v,i)=>v+a[(i+k)%5]);
const neg=a=>a.map(x=>-x), K=a=>a.reduce((s,x)=>s+x*x,0n)/2n, J=a=>a.reduce((s,x)=>s+x*x*x,0n)/6n;
const F=x=>(x*x*x-x)/6n;
function recur(a){let E=add(a,1),D=add(a,2),E2=add(E,1);
 if(add(E,2).some((x,i)=>x!==-a[(i+4)%5]))throw Error("inverse");
 if(K(E)+K(D)!==3n*K(a)||J(E)+J(D)!==J(a))throw Error("trace");
 if(K(E2)!==3n*K(E)-K(a)||J(E2)!==J(E)+J(a))throw Error("clock");
 const I=J(E)**2n-J(a)*J(E)-J(a)**2n;if(J(E2)**2n-J(E)*J(E2)-J(E)**2n!==-I)throw Error("Cassini");
 const pairs=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)pairs.push([i,j]);
 for(const [i,j] of pairs)if(pairs.filter(([u,v])=>u!==i&&u!==j&&v!==i&&v!==j).reduce((s,[u,v])=>s+a[u]+a[v],0n)!==-2n*(a[i]+a[j])) throw Error("Petersen");
 const C=17n;let D0=x=>x.reduce((s,a)=>s+F(C+a)-F(C),0n);
 if(D0(E)+D0(D)!==a.reduce((s,x)=>s+F(3n*C+x)-F(3n*C),0n))throw Error("center change");
}
let n=0;for(let a=-5n;a<=5n;a++)for(let b=-5n;b<=5n;b++)for(let c=-5n;c<=5n;c++)for(let d=-5n;d<=5n;d++){recur([a,b,c,d,-a-b-c-d]);n++;}
if(n!==14641)throw Error("count");

```
