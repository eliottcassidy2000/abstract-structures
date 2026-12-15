# Signed rails share a flank, but local lift moves do not share a sign

Start with the [axial offset atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/fa8326e238174c559722df27654f69475b8cc9bf/abstract-concepts/fermat-offset-signed-collatz-axis-square-sieve.md), the [free-versus-torsion shadow classification](https://github.com/eliottcassidy2000/math/blob/3d4b00da4e350f9bf495d792ea3fa64be08eba39/research/bott-eight-free-gluing-and-binary-shadow-classification.md), and the [1,1,1,5 marked tiling fibers](https://github.com/eliottcassidy2000/math/blob/e116f3764b5e7610518b57579f61f6a5df22e1ba/research/metagraph_four_fibers_endpoint_growth_square_graceful_20261213.md). Separate the rail parameter h, its modulus 8h±1, and the table entry 6h±1. The earlier inverse address for an offset itself does not identify those three numbers.

## The rail extends the twin-sandwich wheel by exactly one slot

Write d=4^j3^k, h=du and h_t=3^t h/4^t for −k≤t≤j. The integral rail condition is exactly d|h. The same-signed two-halving map sends 6h_t+σ to 6h_(t+1)+σ for σ∈{−1,1} whenever the forward guard 4|h_t holds, because (3(6h_t+σ)+σ)/4=6h_(t+1)+σ. Its modulus at the next step is **the current entry**: 8h_(t+1)+σ=6h_t+σ. Thus demanding both conjugate flanks at every modulus and at every entry adds only one new flank *pair* to the ordinary entry wheel: the leftmost modulus. This is a different ordered product from the [archived 9/4 quarter-trace calculation](https://github.com/eliottcassidy2000/math/blob/906e94b244fe095e51c7e7634576aa872154549b/05-knowledge/results/quarter_traces_matrix_tiling_transport_20261209/README.md). The two one-halving odd matrices have slope 9/4 when composed; the present marked step has slope 3/4 and the square of that step has slope 9/16. Losing the carry can confuse these words even when two middle slopes coincide.

Let L=j+k+1 be the number of entry slots. At p≥5 define d_p as the multiplicative order of 3/4 in F_p^×/{±1}. For the joint test of both flanks at the entry and modulus, the exact number of surviving u-residues mod p is
```
p − 2 min(L+1,d_p).
```
Indeed each slope is a unit and the forbidden pair is ± inverse of the slope. The L+1 distinct positions march by one geometric ratio, and the first repetition of an unordered sign pair is exactly d_p. At 3 every entry slope is divisible by 3, but the additional leftmost modulus slope 8·4^(j+k) is a unit; hence u≡0 mod 3 is forced. At 5 the signed order is two, so even one entry and its modulus force u≡0 mod 5. At 7 the signed order is one, so extending the window never removes a third residue. At 2 all flanks are odd. These are exact divisibility screens and apply to primality after excluding the cases where a flank equals the test prime. They make the [2,4,8 dyadic face versus live vertex 6](https://github.com/eliottcassidy2000/math/blob/bf067822df42e90063c3f32f06a6a412b9716527/05-knowledge/results/twin_sandwich_2468_tetrahedral_gate_20261209.md) operational: a dyadic depth alone does not pay that extra ternary price.

If all flanks in the selected rail are prime and exceed 5, the required progression is h≡0 mod 15d. Applying the full axial square sieve on it gives O(1+sqrt(H/(15d))) candidates per length-H offset interval. The proof of the earlier square sieve adapts by skipping 2,3,5, since the change from the progression parameter to h is invertible at every remaining prime. The density of squarefree integers coprime to 30 is (4/π²)(3/4)(5/6)>1/4; the Fermat bad-prime reciprocal budget <1/12 and the large-weight exclusion ≤1/10 still leave a positive proportion for the arithmetic-large-sieve denominator. This gives no assertion that an actual offset follows a whole rail or that a joint prime pattern occurs.

### Literal repair at 21

For an odd modulus m ask for a scalar sign ±1 with x²=±2 mod m. Prime factors 1 mod 8 allow both signs, 7 only plus, 3 only minus, 5 neither. Roots at allowed odd primes lift to every power. So a mixed 3-and-7 support has no scalar sign, with 21 the first example. The precise repair is not topological Bott periodicity: enlarge the sign to the CRT variable e with e²=1. If m has no factor 5 mod 8, the number of pairs (e,x) with x²=2e is 2^(ω(m)+ω₁(m)), where ω₁ counts prime factors 1 mod 8; otherwise there are none. At 21, **e=8** and x is 4,10,11,17. The [full wedge](https://github.com/eliottcassidy2000/math/blob/075a6b8cfa74b26cca8d7b8c61608e310a71e8ed/05-knowledge/results/hardy_full_prime_power_wedge_signed_determinant_20261211.md) carries the valuation strata; a local sign chosen separately in each factor is additional data, not a single sign supplied by the wedge or Bott stabilization.

## The missing move on the binary gluing shadow is a triangle

Fix an admissible binary shadow C of rank r containing the all-ones vector 1, in A=(Z/4)^N with q(x)=Σp_i x_i²/8 and odd labels p_i. Choose one isotropic lift as origin. By the [shadow equations](https://github.com/eliottcassidy2000/math/blob/3d4b00da4e350f9bf495d792ea3fa64be08eba39/research/bott-eight-free-gluing-and-binary-shadow-classification.md), the differences between two lifts are exactly the symmetric bilinear forms B on C with B(x,x)=B(x,1). (Rows of a generator lift differ by 2z; the linear values z·y on C ignore the kernel 2C^⊥.) The difference space has dimension 1+binom(r,2).

A coordinate sign change at coordinate i contributes the rank-one form x_i y_i. Let C^{*2} be the span of componentwise products x*y. Its dimension s equals the dimension of the span of those rank-one forms, by transposing the multiplication map. The exact number of orbits under coordinate signs alone is therefore **2^(1+binom(r,2)−s)**. Each orbit has 2^s lifts. This refines the old count of all lifts of a shadow without changing the free-gluing criterion.

Larger moves staying invisible mod 2 are just as explicit. An ambient matrix I+2K is a q-isometry when K over F₂ is symmetric and its off-diagonal graph has even degree at every vertex. Indeed the change in 2q, reduced mod 2, is x^TKx+1^TKx, whose mixed coefficients require symmetry and whose linear coefficients are the off-diagonal row sums. Its action on the lift differences is restriction of that symmetric form to C. Conversely any B as above extends to an ambient form of this kind by choosing a binary complement to C and declaring the complement and cross terms zero. Since an even-degree graph is a sum of triangles in the complete graph, **coordinate signs and triangle shears connect all lifts of every fixed shadow**. This is a move in the quadratic form, not a physical triangle flip in the tournament.

A sharp example takes three blocks, each labeled (1,7), and C spanned by the three block indicators. It has 16 free lifts, split into two sign orbits of eight. One triangle using one coordinate from each block joins the orbits and is necessary. More generally for a partition shadow with r blocks, C^{*2}=C and the quotient of lift differences by signs is the even-degree graph space on the r *named* blocks: the diagonal is independent, and the off-diagonal row sums vanish. An ambient triangle projects either to one block triangle (three different blocks) or to zero modulo signs. A simple ℓ-cycle in the quotient therefore needs **exactly ℓ−2** triangle shears. The usual fan gives the upper bound. For the lower bound, pair triangle incidences on each edge, leaving one incidence on the requested cycle edges. The component of paired triangles with any remaining edge has an even-degree boundary, so it carries the entire simple cycle. If it has f triangles, its connected pairing graph pairs at least f−1 incidences in pairs; its boundary uses at most 3f−2(f−1)=f+2 edges.

On the four tiling labels (1,1,1,5) the binary shadow is unique of rank 1, since every label is 1 mod 4 and only the full nonzero word has weight divisible by four. The two lifts have the same (Z/4)×(Z/2)² type, share the eight-element subgroup 2C^⊥, and changing the sign of any one *labeled* coordinate swaps them. E.g. use the order-four generator (1,1,1,1) or (3,1,1,1). Thus the tiling fiber counts used as labels determine the group type, but they do not choose the signed lift. No canonical quadratic form on the underlying metagraph is implied.

### Three older tests brought into the comparison
- [Apollonius discriminant parity](https://github.com/eliottcassidy2000/math/blob/30bad97a468ac7c7875a50e613e35538703f0ba2/05-knowledge/results/apollonius_squareclass_code_20261019/APOLLONIUS_SQUARECLASS_CODE.md): nominally independent local square roots satisfy a global relation over the named base field. The wedge example changes the permitted sign address, not the base field.
- [Cyclotomic Jordan seam lengths](https://github.com/eliottcassidy2000/math/blob/79a9ede31cde45fac1a3d9804b339691f6cc1d0f/05-knowledge/results/hardy_two_cyclotomic_depths_glued_jordan_blocks_20261212.md): a staged lift can keep a length invisible to the first projection. Here the extra data is an even graph, not just its total parity.
- [Alexander's sphere and the marked tournament](https://github.com/eliottcassidy2000/math/blob/2448e9a1cb8fcb2f5d054b2ae888d3c56147d310/research/alexander_horned_sphere_tournament_commutator_towers_20261213.md): identical intrinsic reads can conceal distinct transport. The present obstruction is algebraic and the repair explicit; it makes no claim about an exterior topological group.

## Exact small replay

```js
const mod=(x,p)=>(x%p+p)%p;
const pow=(x,a,p)=>{let z=1;for(;a;a>>=1,x=x*x%p)if(a&1)z=z*x%p;return z};
let wheels=0;
for(let j=0;j<=5;j++)for(let k=0;k<=5;k++)for(const p of [2,3,5,7,11,13,17,19,23,29,31]){
 let L=j+k+1;
 let c=Array.from({length:L},(_,i)=>pow(4,j+k-i,p)*pow(3,i,p)%p);
 let count=0;
 for(let u=0;u<p;u++)count+=c.every(h=>[6*h*u-1,6*h*u+1,8*h*u-1,8*h*u+1].every(f=>mod(f,p)!==0));
 let d=0;if(p>=5){const z=3*pow(4,p-2,p)%p;let v=1;do{v=v*z%p;d++;}while(v!==1&&v!==p-1);}
 const want=p===2?2:p===3?1:p-2*Math.min(L+1,d);if(count!==want)throw [j,k,p,count,want];wheels++;
}
function rank(A,N){let r=0;A=A.slice();for(let i=0;i<N;i++){let j=A.findIndex((x,j)=>j>=r&&(x>>i&1));if(j<0)continue;[A[j],A[r]]=[A[r],A[j]];A.forEach((x,j)=>{if(j!==r&&(x>>i&1))A[j]^=A[r];});r++;}return r;}
const a=[3,12,48];let sq=rank(a.flatMap(x=>a.map(y=>x&y)),6);
let sym=0;const residues=new Set();
for(let mask=0;mask<512;mask++){
 const D=(i,j)=>mask>>(3*i+j)&1;
 if(a.some((_,i)=>a.some((_,j)=>D(i,j)!==D(j,i))||((D(i,0)^D(i,1)^D(i,2))!==D(i,i))))continue;
 sym++;residues.add(D(0,1)+2*D(0,2)+4*D(1,2));
}
if(sym!==16||sq!==3||String([...residues])!=="0,7")throw [sym,sq,[...residues]];
let mixed=[];for(let e=0;e<21;e++)for(let x=0;x<21;x++)if(e*e%21===1&&x*x%21===2*e%21)mixed.push([e,x]);
if(String(mixed)!=="8,4,8,10,8,11,8,17")throw mixed;
console.log({wheels,lifts:sym,signOrbits:2,mixed});
```
