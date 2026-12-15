# When 60 is an order, and when it is only the same numeral

The [old polyhedral atlas](https://github.com/eliottcassidy2000/math/blob/6c569d480e32ede605b5a9c7299aa427931da771/05-knowledge/results/camion_busch_gaps_polyhedra_collatz_20261002.md) matches the proper divisors of 60=2²·3·5 to icosahedral point and axis stabilizer/orbit sizes. The [golden-norm Ferrers theorem](https://github.com/eliottcassidy2000/math/blob/999bdb2143261fe24be08d259e186205524ac282/05-knowledge/results/zeckendorf_ferrers_three_carries_and_golden_norm_fibers_20261208.md) sees a different kind of factorization: for split primes the shapes p,p³,p²qr have norm-address boxes of sizes 2,4,12, because a split exponent e can be allocated in e+1 ways. Those sizes alone do not construct a polyhedral group. Here are two exact bridges and explicit separators.

## 1. The same modular generator has a 12-step character and a 5-step return

Use the modular translation T:τ↦τ+1 and let q=exp(2πiτ). The Dedekind function has η²=q^(1/12)·∏(1−q^n)², so its weight-one character sends T to exp(2πi/12); see [NIST DLMF modular transformations](https://dlmf.nist.gov/23.18). With S=[[0,−1],[1,0]], the usual presentation S⁴=1, (ST)³=S² gives the same abelianization C₁₂: in additive notation s=−3t, 12t=0. The rational offset is −ζ(−1)=1/12. A second exact appearance of ζ(−1) is the constant term of the finite degree-two Laplacian trace below, not the ordinary sum of the positive integers.

Reduce the *same T* projectively mod 5. It becomes the translation x↦x+1 on the affine points of P¹(F₅), fixes infinity, and has order five in PSL₂(F₅)≅A₅. Thus its joint image in C₁₂×A₅ has order **60**, not merely a matching product: it returns precisely when both clocks return. The deck model's [seven-sheet universal scale](https://github.com/eliottcassidy2000/math/blob/2c5691d43c8186d5060c968bc562b454d5b02f71/research/deck-orientation-seven-sheet-sharp-stock-multiplier-sixty.md) has the same arithmetic lcm(3,4,5)=60, but its periods are forced-face denominators; no map from deck allocations to modular translations is asserted.

In a cycle C_n, the Laplacian eigenvalues off the constant mode are 4 sin²(πj/n). The product identity for sin(nx), differentiated twice logarithmically, gives Σ_{j=0}^{n−1} csc²(x+πj/n)=n² csc²(nx). Compare the constants at x=0 after removing j=0: tr(L⁺)=(n²−1)/12. Thus the constant correction in this **finite** formula is −1/12, including for the degree-two Moore graphs C_(2d+1). No divergent sum is used in that derivation. Separately Σn exp(−nt)=t^(−2)−1/12+O(t²), by differentiating 1/(exp(t)−1); the ordinary sum still diverges.

## 2. The ternary tree has an actual icosahedral residue action, with a depth-four threshold

Write a primitive triple as (a,b,c)=(m²−n²,2mn,m²+n²). On t=m/n in projective coordinates the three [Berggren generators](https://www.sciencedirect.com/science/article/pii/S0022314X1730344X) act by t↦2−1/t, 2+1/t, t+2. The first and third generate PSL₂(F₅): the translation x↦x+2 generates the upper unipotents, and its inverse composed with the first map gives inversion with a minus sign, yielding the lower unipotents too. The middle generator has determinant −1, which is a square mod 5. So the actual projective action of the ternary words modulo 5 is exactly A₅. This supplies a genuine bridge to the old icosahedral 60, without identifying the tree with a sphere or a cycle.

In every such triple 4 divides b, one of a,b is divisible by 3, and exactly one of a,b,c is divisible by 5. These follow from the Euclid parametrization and square residues; gcd over all products abc is exactly **60**, since the root (3,4,5) attains it. The full named state (t mod 3, t mod 5) lives in P¹(F₃)×P¹(F₅), with 24 states. Direct exact transitions from (2,2) visit **1,3,8,18,24** states at depths 0 through 4, and all 24 at every later depth because each child map is a permutation. The coarser assignment “which leg gets 3, which side gets 5” has six bins, all reached already at depth two. It can never be exactly uniform on one level since its sample size is 3^d. Nevertheless it tends to uniform: the joint 24-state walk is doubly stochastic, irreducible (the depth-four orbit and invertible moves give a single recurrent class) and aperiodic (the translation fixes (∞,∞)). This separates a guaranteed finite appearance threshold from exact finite balance.

```js
function scan(){
const M=(a,p)=>(a%p+p)%p, P=(u,v,p)=>{u=M(u,p);v=M(v,p);if(!v)return p;for(let t=0;t<p;t++)if(t*v%p===u)return t;throw 0};
const V=(t,p)=>t===p?[1,0]:[t,1];
function step(t,p,j){let [a,b]=V(t,p);return j===0?P(2*a-b,a,p):j===1?P(2*a+b,a,p):P(a+2*b,b,p);}
let ct=Array(24).fill(0n);ct[2*6+2]=1n;
const count=[];
for(let d=0;d<=20;d++){
const marg=Array(6).fill(0n);for(let i=0;i<4;i++)for(let j=0;j<6;j++){
const r3=(i===0||i===3)?1:0; const r5=(j===0||j===5)?1:(j===1||j===4)?0:2;
marg[3*r3+r5]+=ct[i*6+j];
}
count.push({d,states:ct.filter(x=>x).length,marg:marg.map(String)});
const next=ct.map(()=>0n);
for(let i=0;i<4;i++)for(let j=0;j<6;j++)for(let g=0;g<3;g++)next[6*step(i,3,g)+step(j,5,g)]+=ct[6*i+j];
ct=next;
}
return count;
}
console.log(scan().slice(0,6));
```

## 3. Why rational Pythagorean directions cannot realize the odd Moore cycle at unit length

More generally, let a real number field K have a place above 2 with v(2)=1. If x²+y²=1 and one of x,y has negative valuation, both must have the same negative valuation (otherwise the lower square valuation cannot cancel). Scale by the corresponding power of 2 to get units u,v with u²+v²=2^(2k), k≥1. Reduction gives u+v=0, making (u+v)² divisible by 4 at this place, whereas 2uv has valuation exactly one. Their difference cannot have valuation 2k. Therefore every unit displacement is integral at this place. Its reduced coordinate sum is 1 because squaring is injective in the residue field. On each coset of the integral-coordinate plane, reduce that sum and apply any F₂-linear functional sending 1 to 1. Every unit edge changes the color. In particular Q² and Q(√5)² are bipartite unit-distance graphs. No odd C_(2d+1) can be built from these directions, even though the Pythagorean direction tree is infinite. The equilateral triangle over Q(√3) shows that changing the field can escape the obstruction; this does not settle Hadwiger–Nelson over R².

## The proof targets still open

For Pollock, [the archived all-moduli pair theorem](https://github.com/eliottcassidy2000/math/commit/14dedcbf7aece9f7c1c33f93d6210c6f356c886f) gets local coverage with only two summands in the noncube families. Therefore a 60-wheel alone cannot prove that five positive tetrahedrals or seven positive octahedrals always suffice. Brady's [seven-octahedral theorem](https://academic.oup.com/jlms/article-abstract/93/1/244/2459335) supplies a genuine but enormous finite cutoff, exp(10^7), above which seven suffice. A useful next proof task is to lower that quantitative boundary or bridge it with a positive height-controlled descent, not to find another locally soluble residue class. [The tetrahedral target](https://conjectures.io/problems/pollocksconjecture-pollock-tetrahedral) is separate. The icosahedral and dodecahedral cases were [proved by Basak, Dong, Saettone and Zaharescu](https://academic.oup.com/imrn/article-abstract/2025/13/rnaf180/8176578).

For Fermat numbers F_n=2^(2^n)+1, F_n≡17 mod 60 for n≥2. In contrast, an odd prime divisor q of F_n has ord_q(2)=2^(n+1); for n≥2 quadratic reciprocity then forces q≡1 mod 2^(n+2). Moreover ∏_(j<n) F_j=F_n−2 makes different Fermat numbers pairwise coprime. A fixed finite list of candidate divisors therefore covers only finitely many Fermat indices, regardless of a pattern in the 60-wheel. The five known Fermat primes are not a proof that there are only five; the remaining target is an index-varying factor certificate or another genuinely unbounded argument.
