# Collatz: every finite parity block has a power-of-two completion

A finite Collatz parity block can be realized by arbitrarily large *known convergent* positive integers. The endpoint at the end of the block can be required to be a power of two, in one exact progression of exponents. In the opposite direction, every block has a non-attracted completion on the 2-adic boundary. A further obstruction: a continuous nonincreasing height on that compact parity model must be constant, even if nonincrease is assumed only on the positive integers outside finitely many exceptions. This is a constraint on a prospective smooth proof, not a proof of Collatz or a claim about exotic structures on a manifold.

## Completing the same finite history

Use the shortcut map T(x)=x/2 for even x and T(x)=(3x+1)/2 for odd x. For a word w of length m with h odd steps the affine iterate is
```
2^m T^m(x) = 3^h x + C(w).
```
Build C from zero, doing nothing at an even position and replacing C by 3C+2^i at an odd position i numbered from zero. If h>0, the last odd position gives C≡2^i mod 3, so C is a unit modulo 3^h. A power endpoint 2^a is possible precisely when
```
2^(m+a) = C(w) mod 3^h .
```
The order of 2 modulo 3^h is 2·3^(h−1): 2 has order two mod 3, and (2^2)^(3^k)−1 has valuation k+1 by successive cubing. The endpoint therefore specifies exactly one residue class of exponents a modulo 2·3^(h−1). For an all-even word every exponent works. The formula x=(2^(m+a)−C)/3^h gives the corresponding seed. In reversing the given word, the even branch is y↦2y and the odd branch y↦(2y−1)/3. These maps take a 2-adic y back through precisely their named parity. Integrality of the final x implies integrality of every intermediate y, since they lie in the ring of rationals with denominators powers of 3 and the forward steps divide only by 2. Starting a reverse walk at a positive integer then makes every integral step positive. This justifies the first exponent as well as all its lifts. At fixed h>0 the largest first exponent over words of arbitrary length is exactly 2·3^(h−1)−1: appending even steps preserves C and h while shifting the congruence by one each time.

The reverse branches are contractions on the 2-adic integers, and their nested cylinders give the standard [Bernstein–Lagarias parity conjugacy](https://www.cambridge.org/core/journals/canadian-journal-of-mathematics/article/3x-1-conjugacy-map/6975BB4A8C46CF6842217043AAF9EC13). Completing a prefix by an all-odd tail means pulling back the fixed point −1; the result is a negative rational 2-adic integer, not a positive counterexample. Thus both the certified positive basin and the non-attracted 2-adic points meet every prefix neighborhood. Even the time to hit 1 is unbounded among certified positive integers in each such neighborhood: require an arbitrarily long further odd run and then complete to a power of two. No 1→2 cycle can contain two consecutive odd steps.

## Why a smooth height on the same topology cannot work

Let V:ℤ₂→ℝ be continuous. If V(Tx)≤V(x) on the positive integers outside finitely many exceptions, density and continuity extend the inequality to all of ℤ₂. Given x,y∈ℤ₂, take z_m with the first m parity bits of x followed by the complete parity itinerary of y. Then z_m→x and T^m(z_m)=y, so V(y)≤V(z_m)→V(x). Reversing x,y gives equality. In particular a change of smooth coordinates cannot help if it leaves the parity topology continuous and the proposed ambient scalar pulls back to a continuous function on that model. A scheme using extra, genuinely non-2-adically-continuous data is not excluded.

This is a version of the distinction in [Alexander’s horned sphere](https://pmc.ncbi.nlm.nih.gov/articles/PMC1085500/) and the [marked tournament tower](https://github.com/eliottcassidy2000/math/blob/6084f3b0f7c77b1e89286fcffa84c32f995aa89d/research/alexander_horned_sphere_tournament_commutator_towers_20261213.md): changing the intrinsic labels is not the same as changing what the comparison can detect. Here the missing register is membership in the positive-integer slice of the completion, together with an order/height that does not extend continuously. No identification of a Collatz orbit with a wild sphere, and no claim of a new smoothing, is needed.

## The three pairs

These are pairs of *starts*, separate from the archived 31-versus-32 reverse-horizon threshold for square joins. The first common orbit vertex and shortcut-time addresses are (3,4)→4 at (3,0); (10,11)→10 at (0,5); and (31,32)→8 at (64,2). In particular a join of forward histories need not be a synchronous meeting. The first five parity bits of 31 are all odd, while those of 32 are all even. For the same five-odd prefix, the exact first power endpoint is 2^81; for five evens it is 1. The five-step controls for 3,4,10,11 have first power exponents 0,1,0,6, respectively. These are prefix completions, not stopping-time estimates for those seeds.

```js
const T=n=>n%2n?(3n*n+1n)/2n:n/2n;
function orbit(n){const a=[n];while(n!==1n){n=T(n);a.push(n);}return a;}
function parity(n,k){let w="";for(let i=0;i<k;i++){w+=n%2n;n=T(n);}return w;}
function complete(w){
 let C=0n,J=1n,M=2n**BigInt(w.length),h=0;
 for(let i=0;i<w.length;i++)if(w[i]==="1"){C=3n*C+2n**BigInt(i);J*=3n;h++;}
 const R=h?2*3**(h-1):1;let p=1n;
 for(let a=0;a<R;a++,p*=2n)if((M*p-C)%J===0n){
    const n=(M*p-C)/J;if(n<=0n||parity(n,w.length)!==w)throw Error("invalid cylinder completion");
    let v=n;for(const _ of w)v=T(v);if(v!==p)throw Error("wrong endpoint");
    return [a,n.toString()];
 }
 throw Error("missing exponent");
}
for(let k=0;k<=9;k++)for(let x=0;x<2**k;x++){let w=k?x.toString(2).padStart(k,"0"):"";complete(w);}
const A=[[3,4],[10,11],[31,32]].map(([a,b])=>{
 let x=orbit(BigInt(a)),y=orbit(BigInt(b)),z=x.find(t=>y.includes(t));
 return [String(z),x.indexOf(z),y.indexOf(z),...[a,b].map(n=>{let w=parity(BigInt(n),5);return [w,...complete(w)]})];
});
const expect=[["4",3,0,["11000",0,"3"],["00101",1,"4"]],["10",0,5,["01000",0,"10"],["11010",6,"75"]],["8",64,2,["11111",81,"318400215865581346424671"],["00000",0,"32"]]];
if(JSON.stringify(A)!==JSON.stringify(expect))throw Error(JSON.stringify(A));

```
