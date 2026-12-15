# Three exact cutoffs: modular 60, Pollock unit indices, and rational odd cycles

Start with the [scaled Smith card](https://github.com/eliottcassidy2000/abstract-structures/blob/184b75bc8a50d8ee25c9a2fd116c3b253e96c908/abstract-concepts/deck-scaled-smith-survivors-one-word-through-twelve-sheets.md): a cutoff is useful when one can name what survives when crossing it. Below the mechanisms are curvature, a local sumset, and an obstruction to closing a rational geometric path. They are not interchangeable proofs.

## 60 and −1/12 in one geometric construction

The [divisor-balance archive](https://github.com/eliottcassidy2000/math/blob/99181f1707aff5f8323e21f1cfa86527a3413af1/05-knowledge/results/collatz_mod6_20260917_divisor_balance_family.md) classifies F=S+U as exactly p, p³, p²qr with p,q,r distinct in the last case. The smallest member of the three-prime branch is 2²·3·5=60: the squared prime must be at least 2, and the product of three distinct primes is at least 30. This is the same prime-power inventory as the seven-sheet multiplier lcm(3,4,5), not an equivalence with divisor-balance counts.

There is a literal group-theoretic bridge. The effective modular group is C2*C3, with rational group Euler characteristic 1/2+1/3−1=−1/6. Its central double cover SL2(Z) has rational Euler characteristic −1/12, equal to ζ(−1). At an odd prime p the reduction target SL2(F_p) has order p³−p. Projectively the order is (p³−p)/2. At p=5 this is 60, with PSL2(F5)≅A5. The level-five open modular curve therefore has Euler characteristic −60/6=−10 before filling its ends. Each end has width five, so there are 60/5=12 ends. Filling all twelve changes −10 to +2. Equivalently the orbifold characteristic changes from −1/6 to −1/6+1/5=1/30, and the degree-60 cover is a sphere. The equal value −1/12 on the group and zeta sides uses the *central double cover*; dropping the center changes the answer. See [Ribet–Stein, genus of X(N)](https://wstein.org/books/ribet-stein/marked_up/2011-10-06-ch6.pdf#page=50).

More generally the compact principal curve at level N≥3 has χ = μ(1/N−1/6), because its normal congruence group is torsion-free in the projective modular group and there are μ/N cusps of width N. Thus levels 5,6,7 really do cross positive, zero, negative, without a fitted threshold. This arithmetic bridge does not identify the word stocks with modular curves. The prime p and the cube p³ enter literally through counting the determinant-one matrices: choose the nonzero first column in p²−1 ways and the second column with determinant one in p ways.

## Sharp local Pollock budgets when indices must be units

Let T(n)=n(n+1)(n+2)/6 and O(n)=n(2n²+1)/3. Then:

1. **Two** T-values with positive indices coprime to the modulus suffice to represent every residue at every modulus. One does not suffice uniformly.
2. **Five** O-values suffice when allowed to use *at most* five positive indices coprime to the modulus. Choose four for an even requested representative, five for an odd representative. Five is necessary for the residue 5 mod 10. All chosen indices in either assertion can be distinct as integers.

For p≥5 translate and rescale to x³+ax with a≠0. Counting ordered distinct pairs with the same value amounts to counting the conic x²+xy+y²=−a and deleting its D diagonal points, where D counts critical points. The nondegenerate affine conic has p−χ(−3) points by the split product or nonsplit norm count. If N3 counts three-element fibers, the ordered collisions are 2D+6N3 (the only two-element fibers have one double root). The number of attained values is p−D−2N3 = (2p+χ(−3))/3. Every attained value has a simple preimage: at a double root the third root is in the field and is simple, and there are no triple roots. Dropping the original index zero can therefore lose at most one value admitting a simple *unit* preimage. For p≥7 more than half the residue field remains. Any two translates of a set larger than half intersect, so two such values cover every residue with a unit derivative, then Hensel gives the lift to every prime power. For a larger requested number of terms fix the extras at index one.

At 5 the simple unit values are {0,1,−1} for T and {1,−1} for O. Two T-values, and either four or five O-values, cover all residues. At 3 the substitutions n=3t+1 give polynomial maps in t congruent to t+1 (both T and O), with unit derivative, so one term can supply any residual value after fixing the rest. At 2 the substitution T(2t+1) similarly surjects with unit derivative. For O all unit indices are odd and all O-values there are odd. On odd indices O has unit derivative and maps onto every odd class modulo 2^k. Thus four versus five terms enforces the correct parity. CRT applies to the named indices by working one extra digit at 2 and 3 for the denominators. For a modulus M, each chosen index can independently be translated by any multiple of 6M to make all indices positive and distinct. For the lower bound, unit-index O-values are ±1 mod 10, and a sum congruent to 5 must use at least five terms. For T the single unit-index value set at 5 has only three members.

This is a local result, not representation of an integer by values below it. Compare the [actual positive-index Pollock annulus bound](https://github.com/eliottcassidy2000/math/blob/b8cfb0cd8003e0f9b942c521fd6d79f3de883aae/05-knowledge/results/hardy_pollock_shared_annulus_primitive_tail_20261211.md): it counts many targets, not all, and needed an actual size argument. The [icosahedral and dodecahedral conjectures have been proved](https://academic.oup.com/imrn/article-abstract/2025/13/rnaf180/8176578). Brady proved the [seven-octahedral theorem above an explicit cutoff](https://doi.org/10.1112/jlms/jdv061). Neither those results nor this congruence theorem supplies a five-tetrahedral proof or a complete seven-octahedral proof here.

## Fermat and odd cycles: where finite screens stop

Let F_j=2^(2^j)+1. Since the product of the earlier F_i is F_j−2, each fixed prime can divide at most one F_j. More quantitatively, if q divides F_j then ord_q(2)=2^(j+1). For j≥2 this first implies q≡1 mod 8, so 2 is a quadratic residue, and the order in fact divides (q−1)/2. Hence v2(q−1)≥j+2. The same valuation is v2(|PSL2(F_q)|), using the modular count above. This puts an explicit horizon on any finite list of candidate divisors, but cannot establish that only the first five F_j are prime. Compare the [archive's signed Fermat candidate transport](https://github.com/eliottcassidy2000/math/blob/f3d8dae2c87da206bcc4dcf4c25fb4abb2f63288/05-knowledge/results/signed_collatz_fermat_farey_transport_20261129/README.md): even its exact unimodular relation does not transport primality. For independent background see the [Fermat factoring project overview](https://ibethune.github.io/files/cmcgs_bethune.pdf).

The degree-two diameter-two Moore graph is C5. The [Berggren chart](https://github.com/eliottcassidy2000/math/blob/a9b1c7410825222bc9d22d3e474d0416e174132b/research/berggren-pythagorean-moore-observer-lag.md) already separates the ternary tree on primitive triples from its finite cyclic read: at modulus 27 a parameter can move while the Pythagorean read stays fixed. Another exact separation is geometric. A rational unit step is (a/c,b/c) from a primitive Pythagorean triple, including axial steps. Modulo 4, c must be odd and exactly one of a,b is odd. Thus every rational unit step lies in Z_(2)^2 and flips the color x+y mod 2. For points outside Z_(2)^2, choose an origin in each additive coset and color their differences. The rational unit-distance graph is bipartite. **No C5 can close with rational unit steps**, even if the step directions come from arbitrarily deep Berggren levels. The Euclidean plane does permit C5; over the reals the [Hadwiger–Nelson lower bound](https://arxiv.org/abs/1804.02385) cannot be reached by rational-triple hinges alone. The [prior Hadwiger–Nelson contact archive](https://github.com/eliottcassidy2000/math/blob/9eb8d0d43a1a16f23fbee07bf59a4b7e0b1b2b5e/05-knowledge/results/moore57_quadratic_tensors_20261125/HADWIGER-NELSON-PHYSICAL-SLOTS.md) already warns that a marked contact grammar does not give an embedding. This is a precise obstruction, not a change to the plane's chromatic bound.

## Replay of local counts

Proofs above are uniform. The following checks all 332 prime/family combinations up to 997 (excluding 2 and 3, checked separately), and the sharp split modulo 10.

```js
function check(){
const mod=(x,p)=>(x%p+p)%p;
const T=n=>n*(n+1)*(n+2)/6,O=n=>n*(2*n*n+1)/3;
const sum=(A,B,p)=>new Set([...A].flatMap(x=>[...B].map(y=>(x+y)%p)));
let tested=0;
for(let p=5;p<=997;p++)if(!Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(i=>p%i===0)){
  for(const [f,D] of [[T,n=>3*n*n+6*n+2],[O,n=>6*n*n+1]]){
   const V=new Set(Array.from({length:p},(_,i)=>mod(f(i),p)));
   const A=new Set(Array.from({length:p-1},(_,i)=>i+1).filter(n=>D(n)%p!==0).map(n=>mod(f(n),p)));
   let s=0;for(let x=0;x<p;x++)if(x*x%p===mod(-3,p))s++;
   if(V.size!==(2*p+s-1)/3)throw [p,V.size,s];
   if(p>=7&&A.size*2<=p)throw [p,A.size];
   if(p===5&&String([...A].sort())!==(f===T?"0,1,4":"1,4"))throw [...A];
   tested++;
  }
}
for(const p of [2,3])for(let e=1;e<=6;e++){
 const q=p**e;
 const vals=(F,n)=>new Set(Array.from({length:n},(_,i)=>mod(F(i),q)));
 if(vals(t=>T(p*t+1),q).size!==q)throw [p,e,"T"];
 if(p===3&&vals(t=>O(3*t+1),q).size!==q)throw [p,e,"O3"];
 if(p===2&&vals(t=>O(2*t+1),q/2).size!==q/2)throw [p,e,"O2"];
}
let A=new Set([1,9]),U=new Set([0]),r=[];
for(let k=1;k<=5;k++){U=sum(U,A,10);r.push(U.has(5));}
if(String(r)!=="false,false,false,false,true")throw r;
console.log({tested,checksAt10:r});
}check();
```
