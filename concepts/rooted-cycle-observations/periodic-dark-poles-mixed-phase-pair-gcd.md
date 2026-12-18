# Exact phase-pair compression for periodically weighted dark poles

Extend the [same-phase gcd theorem](https://github.com/eliottcassidy2000/math/blob/2fb32313a55172711f79cfb27471059284d7291c/research/tournament-clock-periodic-dark-poles-repeated-off-grid-phase.md) to arbitrary mark phases on a path with positive p-periodic masses. The universally hidden gap parameters are the common spectrum of the physical Dirichlet blocks, by the [block-spectrum theorem](https://github.com/eliottcassidy2000/math/blob/8eb8de9606eb33e3172320234d6baddcfa6c717c/research/tournament-clock-universal-dark-poles-common-block-spectrum.md). There are at most p²+p polynomials to keep, no matter how many marks and lengths occur.

## Compression

Let D(a,l) be the Dirichlet characteristic polynomial of a block of length l beginning at phase a, with boundary sites not included in the determinant. For each observed ordered pair of boundary phases (a,b), keep one block of **shortest** length L_ab. For each resulting endpoint phase b, form
```
h_b = gcd { (l − L_ab)/p : observed blocks (a,b,l), over all a }.
```
Start the gcd at zero. For h_b>0 add D(b,p h_b) to the kept polynomials; for h_b=0 add nothing. The gcd of the kept polynomials has exactly the original universally hidden values, with multiplicity one.

Fix a shortest block (a,b,L). At a root of D(a,L), start the recurrence from x_0=0,x_1=1. Its value at the shorter right endpoint is zero, but the following value cannot be zero because every transfer is invertible. Thus the longer interval of length L+pk has zero at its endpoint exactly when the extension starting at phase b with zero initial boundary has zero after pk steps. Equivalently the second condition is D(b,pk)=0. This uses the actual right-end phase even if the length residue is nonzero. Over all phase pairs ending at b the new conditions have the same period-block transfer. Cayley–Hamilton writes its lower-left entry after k periods as its original lower-left entry times U_(k−1)(trace/2). Common Chebyshev zeros correspond to common rational angles with denominator dividing the gcd of the k's. Keeping D(b,p h_b) is exactly equivalent. Each remaining polynomial is a real simple positive Jacobi spectrum, so the statement is an ordinary polynomial gcd up to units.

## Period-three examples in both directions

Use diagonal 2 and off-diagonals −1. Block lengths (2,4,5,7) force D(2,3) and D(0,3), because each of two phase pairs occurs with lengths differing by three. Those two quadratics are (2−λ m_0)(2−λ m_1)−1 and (2−λ m_1)(2−λ m_2)−1. If m_0≠m_2, they have no shared root: subtracting would force λ=0 or 2−λ m_1=0, neither of which is a root. No dark pole survives.

Conversely, with masses (2,2,1) assigned to phases (0,1,2), the blocks of lengths (2,2,5,11,2,5,2,11,5) visit all three phases and retain exactly the pole λ=1. At this value the left-normalized solution has zeros at every 9q, 9q+2 and 9q+4. This follows by direct nine-step transfer: the solution starting (x_1,x_0)=(1,0) returns to the same state after nine steps. The first length-two block admits only λ=1, so no other root can survive. Inserting any number of (2,2,5) blocks at a phase-0 boundary retains the pole; phase multiplicity alone is not enough to remove it.

## Exact replay

Integer coefficients, primitive pseudo-remainders, 1,200 seeded positive mass/length lists and both named fixtures. The common pole here is the generalized eigenvalue λ, reciprocal to the corresponding budget parameter in the block theorem.
```js
const abs=x=>x<0n?-x:x;
function gcd(a,b){while(b)[a,b]=[b,a%b];return abs(a)}
function trim(a){while(a.at(-1)===0n)a.pop();return a}
function norm(a){a=trim(a);if(!a.length)return a;let g=a.reduce(gcd,0n);if(a.at(-1)<0n)g=-g;return a.map(v=>v/g)}
function rem(a,b){a=a.slice();while(a.length>=b.length){
 let k=a.length-b.length,x=a.at(-1),y=b.at(-1);a=a.map(v=>v*y);
 for(let i=0;i<b.length;i++)a[i+k]-=x*b[i];a=norm(a);
}return a}
function pg(a,b){while(b.length)[a,b]=[b,rem(a,b)];return norm(a)}
function D(m,a,l){let q=[],f=[1n];for(let j=1;j<l;j++){
 let w=Array(f.length+1).fill(0n),r=BigInt(m[(a+j)%m.length]);
 for(let i=0;i<f.length;i++){w[i]+=2n*f[i];w[i+1]-=r*f[i];}
 for(let i=0;i<q.length;i++)w[i]-=q[i];[q,f]=[f,w];}return f;}
function test(m,L){const p=m.length,G=new Map(),H=Array(p).fill(0);let at=0,R=[];
 for(let l of L){let b=(at+l)%p,k=at*p+b;R.push(D(m,at,l));if(!G.has(k))G.set(k,[]);G.get(k).push(l);at=b;}
 let S=[];for(const [k,V] of G){let l=Math.min(...V),b=k%p;S.push(D(m,Math.floor(k/p),l));for(const v of V)H[b]=Number(gcd(BigInt(H[b]),BigInt((v-l)/p)));}
 for(let b=0;b<p;b++)if(H[b])S.push(D(m,b,p*H[b]));
 let r=R.reduce(pg,[]),s=S.reduce(pg,[]);if(r.toString()!==s.toString())throw [m,L,r,s];return r;}
let z=1923;function rand(n){z=(Math.imul(z,1664525)+1013904223)>>>0;return (z>>>4)%n}
for(let i=0;i<1200;i++){let p=2+rand(5),m=Array.from({length:p},()=>1+rand(6));test(m,Array.from({length:2+rand(16)},()=>2+rand(22)))}
if(test([1,2,3],[2,4,5,7]).toString()!=="1")throw Error("period-three exclusion");
if(test([2,2,1],[2,2,5,11,2,5,2,11,5]).toString()!=="-1,1")throw Error("mixed-phase example");
```

## Three archive translations

- [Succinct MC3 cycle division](https://github.com/eliottcassidy2000/math/blob/ef6b57828e5df12caad9efb7609df66639f25668/research/mc3-succinct-cycle-division-two-coprime-anchors-hardness.md) keeps arithmetic anchor buckets before testing compatibility. Here the anchor is the shortest interval **of each ordered phase pair**, and the only transportable gcd is a difference gcd after that anchor vanishes.
- [The signed ternary Golay centroid stabilizer](https://github.com/eliottcassidy2000/math/blob/c275ecc75826257b8c213ef6e4a1d746eff3e265/05-knowledge/results/hadamard_ternary_golay_11_centroid_signed_stabilizer_20261212.md) distinguishes a global sign from separate pointwise signs. Likewise the trace of the period transfer is phase-independent but its lower-left entry is not; merging all endpoint phase factors would lose information.
- [Fixed-total Pollock shells](https://github.com/eliottcassidy2000/math/blob/5212063934d6807bfa0bd11954d75235c4156355/05-knowledge/results/weil_pollock_fixed_total_quadratic_shell_collision_scale_20261210.md) isolate a common quadratic term before checking the true cubic remainder. Here the Chebyshev trace register is common and the physical Dirichlet phase register is the extra test. No Pollock or arithmetic shtuka implication is claimed.
