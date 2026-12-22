# Affine hyperplane fault budgets: transversal one-erasure theorem and exact dimension transition

2026-12-22. Extends [the all-field affine-plane one-erasure remainder theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/73f985d04e0e9abc93690fc7526221a525162a88/abstract-concepts/affine-all-prime-power-directions-one-erasure-sharp-remainder-theorem.md).

Let V=F_q^D, D≥2. Each of m distinct projective linear forms ℓ_i supplies q named hyperplanes ℓ_i(x)=t. Require b-fold coverage of every point, 1≤b<m. Physical names cannot be reread after an announced erasure. Count successful reads (attempt count adds announced erasures).

## One announced erasure in arbitrary dimension

Suppose for each i there is v_i∈ker ℓ_i such that ℓ_j(v_i)≠0 for every j≠i. Then the exact live success budget is (b+1)q−1. In particular this holds for every D≥2 and any m≤q+1 distinct directions.

The transversal condition when m≤q+1 follows because each other restricted form has a proper kernel in ker ℓ_i, a space of size q^(D−1). At most q such proper hyperplanes, all containing zero, cannot cover it: their union has size ≤1+q(q^(D−2)−1)<q^(D−1).

Follow the clean query trajectory to its first completed b-cover of N hyperplanes. Its last hyperplane ℓ_i(x)=u0 contains a tight point x0 (coverage exactly b). Through x0 take the line x0+z v_i, and extend to moving parallel slices x0+(u-u0)w+z v_i, where ℓ_i(w)=1. Every other named hyperplane intersects each length-q slice exactly once; its intersection coordinate z is affine in u. Thus the bivariate remainder proof in the cited affine-plane theorem applies on this two-dimensional slice without requiring distinct slopes for the other restricted directions. The chosen line contains at least one tight point, and therefore at least (b+1)q−N tight points by that proof. Erase the last actual hyperplane. Every other physical hyperplane hits this chosen line at most once, or is parallel and disjoint if in class i. Hence N−1+(b+1)q−N=(b+1)q−1 successes are necessary. Serial replacement gives equality. This retains an actual transversal through the tight point, not a density statement about all slices.

## More than one announced erasure: plane versus higher dimension

For a plane, b-fold coverage from m≥b+e directions, at most e≥1 announced erasures has explicit upper bound

    G_e ≤ (b+1)q - e + P_(b+1)(e),

where P_c(s)=max_{e_1+...+e_c=s} Σ_(i<j)e_i e_j. If s=c a+r, 0≤r<c, this equals [s²-c a²-2ar-r]/2. In particular with **TWO erasures**, the exact live success bound is still (b+1)q−1 for every q,b,m≥b+2. With b=1 and THREE erasures it is still 2q−1 for every m≥4. The lower bound is the one-erasure theorem, since the adversary can use just one failure.

Proof: query b complete classes; if no failures, done. Otherwise query a further complete class. Let s≥1 be the number of failures in these b+1 classes. Before repair each point incident to f erased lines has deficit (f−1)_+. Its total deficit summed over points is ≤Σ_{i<j} e_i e_j, since each pair of failed lines in distinct directions intersects once and (f−1)_+≤binom(f,2). Repair deficient points one unit at a time using fresh lines; m≥b+e ensures any deficient point has an unqueried name not known to have failed. Each successful repair reduces the total deficit at least one. Counting successes gives (b+1)q−s+P_(b+1)(s). Since P_c(s+1)-P_c(s)=s-floor(s/c)≥1 for s≥1,c≥2, largest bound is at s=e. This proves the stated upper bound and exact small-e cases, not equality for all e.

Contrast linearly independent linear directions in dimension D≥m≥b+e. Exact live cost is instead

    G_e = bq + e(q−1).

Surjectivity of x↦(ℓ_1(x),...,ℓ_m(x)) implies that any b-fold cover must contain b entirely completed direction classes: otherwise choose an omitted label in each incomplete class and get a point with fewer than b covers. The adversary erases the would-be final read of the first e classes that approach completion. Each such class costs q−1 successes, and b intact classes must still be completed. The opposite serial strategy (abandon a class at first failure) attains the bound. If e=2 the higher-dimensional surcharge is 2(q−1) instead of the plane's q−1. Already q=2, three independent linear forms in dimension three cost four successes for b=1,e=2, whereas three directions in the two-dimensional plane cost three. This is a literal dependency/dimension transition, not a claim about Moore graphs.

## Finite replay

Enumerated all failure sets of at most e named lines on full planes of orders 2,3,4 for every b,e with b+e≤q+1. The strategy above fits the bound in every case and attains it for the tested pairs. At q=4,b=2,e=3 its cost is 12, one above the proved one-erasure lower bound 11; this is a policy result, not general optimality. At q=4,b=1,e=4 its cost is 8 versus lower bound 7.

```js
function pop(x){x-=(x>>>1)&0x55555555;x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24}
for(let q of [2,3,4]){let add=(a,b)=>q===4?a^b:(a+b)%q,mul=(a,b)=>{if(q!==4)return a*b%q;let v=0;while(b){if(b&1)v^=a;b>>=1;a<<=1;if(a&4)a^=7}return v},neg=a=>q===4?a:(q-a)%q;let pts=[];for(let x=0;x<q;x++)for(let y=0;y<q;y++){let s=1<<x;for(let t=0;t<q;t++)s|=1<<(q*(t+1)+add(y,neg(mul(t,x))));pts.push(s)}let m=q+1,n=q*m;
 for(let b=1;b<m;b++)for(let e=1;e<=m-b;e++){let c=b+1,a=Math.floor(e/c),r=e%c,P=(e*e-c*a*a-2*a*r-r)/2,upper=(b+1)*q-e+P,max=0;
 function run(F){let tried=0,S=0;function qry(i){let bit=1<<i;tried|=bit;if(!(F&bit))S|=bit}for(let i=0;i<b*q;i++)qry(i);if(pts.some(p=>pop(p&S)<b)){for(let i=b*q;i<(b+1)*q;i++)qry(i);while(true){let p=pts.find(p=>pop(p&S)<b);if(p===undefined)break;let z=p&~tried;if(!z)throw Error("unavailable");qry(31-Math.clz32(z&-z))}}let v=pop(S);if(v>upper)throw Error("bound");max=Math.max(max,v)}
 function comb(i,left,F){run(F);if(!left)return;for(let j=i;j<n;j++)comb(j+1,left-1,F|1<<j)}comb(0,e,0);if(max!==upper)throw Error("policy exact");
 }}
```

Three fresh archive mechanisms:
- [Finite-field Kakeya/Falconer carrier](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/finite-field-kakeya-falconer-lrc-carrier-s659.md) separates direction coverage from pinned intersections. The transversal through an actual tight point is precisely a pinned carrier.
- [August Keller coherent configuration at depth three](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/keller-depth-three-residue-orbits-coherent-configuration-codex-20260816.md) preserves marked fiber configuration despite coincident aggregate sizes. Independent forms here have genuine product fibers, whereas plane directions have a shared relation.
- [August finite confinement, confluent observers and glue dictionaries](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/finite-confinement-confluent-observers-and-glue-dictionaries-codex-20260827.md) warns that one specialization is not generally injective without a prior confinement. The transversal construction certifies the one physical slice needed, not universal recovery of the whole hyperplane.

Remaining: plane e≥3,b≥2 and general dependent higher-dimensional directions outside the transversal condition; non-Desarguesian planes also not covered by the polynomial argument. All bounds are for marked cover games.
