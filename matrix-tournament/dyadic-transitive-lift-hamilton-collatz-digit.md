# The first nonconstant Hamilton digit under a dyadic transitive lift

The [dyadic trace lift](https://github.com/eliottcassidy2000/abstract-structures/blob/6b257eca567e49bd54ab93bfedd242633ca3f788/matrix-tournament/dyadic-hidden-unit-six-vertex-seed-and-strong-lift.md) has an unexpectedly different Hamilton readout. Let A[T_s] replace every vertex of a tournament A by a transitive s-vertex block. Use H for the number of directed Hamiltonian paths. If a=v₂(s)≥3, then for **every nonempty A**
```
H(A[T_s]) ≡ 1 + 2^(a+3) · (C(A)/2)  (mod 2^(a+4)),
```
where C(A) counts directed walks visiting one vertex exactly three times and every other vertex exactly once, summed over the choice of repeated vertex. C(A) is always even. Therefore all Hamilton counts agree through their first a+3 binary digits, and the next digit reads the two ordered excursions modulo the swap. A five-vertex example makes that digit nonzero. This is independent of the trace precision of the seed.

## Compress the Hamilton path to its block word

Compress each maximal run in one transitive block. The resulting skeleton is a directed walk on A visiting every block at least once. If it visits block i on k_i runs, the ways to allocate its labelled vertices to those runs are U_(k_i)=k_i! S(s,k_i), with S the Stirling number of the second kind: a surjection to the ordered runs, then the internal order of each run is forced. Thus every skeleton carries weight ∏ U_(k_i).

Put R=a+4; since s≥2^a≥R, even j have j^s≡0 modulo 2^R. For odd j, j^s≡1 modulo 2^(a+2) and
```
(j^s−1)/2^(a+2) ≡ (j²−1)/8  (mod 2).
```
The last identity follows by repeatedly factoring differences of squares (each later plus factor contributes 2 times an odd unit), then raising to the odd part of s. Inclusion-exclusion in the surjection formula consequently gives
```
U_k ≡ (−2)^(k−1) + 2^(a+2) e_k  (mod 2^R),
e_1=e_2=0 mod 4,   e_3 odd,   e_4 even.
```
Here the first term comes from the alternating sum over odd j only. For e_3 and e_4, the odd j=1 contributes zero and j=3 contributes an odd digit times binom(3,3) or binom(4,3), respectively. No restriction on e_k for k≥5 is needed.

## The reference sum is exactly 1 over the 2-adics

Temporarily substitute U_k=(−2)^(k−1). The weight of a skeleton of length l edges on n base vertices is (−2)^(l+1−n). Inclusion-exclusion over the visited set makes the total equal to (−2)^(1−n) times
```
sum_(S subset V) (−1)^(n−|S|) · 1ᵀ (I+2A_S)^−1 1 .
```
This converges 2-adically. The empty term is zero. For M=I+2A_S, the tournament identity gives M+Mᵀ=2J. Set x=M^−1 1 and L=1ᵀ x. Then xᵀMx=L and the symmetric part gives L=L². Since M≡I (mod 2), L is exactly 1 for odd |S| and 0 for even |S|. The displayed sum is therefore (−2)^(n−1), giving the reference value 1.

## The first two correction bits

Modulo 2^R, at most one factor may use the perturbation 2^(a+2)e_k. The other reference factors can have at most one extra run in total, or contribute a factor four that kills the correction. The perturbation at k=1 or 2 contributes nothing. The k−1 excursions between repeated visits to the exceptional vertex can be freely permuted. If all other vertices occur once, those excursions are distinct. They are still distinct if just one other vertex occurs twice, since two identical excursions would repeat at least two *other* vertices (no directed digons). Thus the weight has a combinatorial multiple (k−1)! from permuting excursions.

If there is one other extra run, its factor 2 and the even excursion multiplicity kill the term. With no other repeats, k≥5 gives a factor four from (k−1)!, and k=4 gives one factor two from the factorial and another from even e_4. Only k=3 remains, with odd e_3 and exactly the stated C(A). Walk terms with a run count exceeding s cause no issue: both its true weight and its reference weight vanish at this modulus when k>s. This proves the congruence.

## Sharpness and Collatz interpretation

Take the five-vertex tournament with only increasing-index arcs **1→3 and 1→5** (all other increasing-index pairs point backwards). Its contributing skeletons are exactly 1321541 and 1541321, so C=2. On fewer than five base vertices two excursions cannot use the required four distinct other vertices. Hence the first possible nonzero exceptional digit really occurs on five base vertices, for every a≥3.

For the shortcut Collatz map, the finite parity word of length d is determined bijectively by the starting residue mod 2^d (in each step the two dyadic lifts agree on earlier parities and flip the next parity). Thus all paths counts of these lifted tournaments share the same first a+3 Collatz parity readings as 1; at the next reading the five-vertex example separates. For every nontransitive example H>1, the first drop is at step two since H≡1 mod 4. This is a precise finite arithmetic signature, not a convergence result for arbitrary tournament counts or arbitrary integers.

## Tiny sharpness replay (Node.js)

```js
const A=[[2,4],[0],[1],[0,1,2],[1,2,3]],got=[];
function walk(W){
 if(W.length===7){
   const counts=[0,0,0,0,0];
   for(const x of W)counts[x]++;
   if(counts.filter(x=>x===1).length===4 && counts.includes(3))
     got.push(W.map(x=>x+1).join(""));
   return;
 }
 for(const j of A[W.at(-1)])walk([...W,j]);
}
for(let v=0;v<5;v++)walk([v]);
if(got.sort().join()!=="1321541,1541321")throw Error("missing excursion witness");
console.log(got);
```

An independent weighted-walk replay constructs Stirling numbers by recurrence, then counts every skeleton with nonzero weight at the requested modulus. It does not use the excursion congruence.

```js
function Hmod(A,s,r){const n=A.length,m=2**r; let U=Array(s+1).fill(0);U[0]=1;for(let h=1;h<=s;h++){let V=Array(s+1).fill(0);for(let k=1;k<=h;k++)V[k]=k*(U[k]+U[k-1])%m;U=V;}
let K=s,v=0;for(let k=1;k<=s;k++){let x=k;while(x%2===0){x/=2;v++;}if(v>=r){K=k-1;break;}}
const B=K+1,p=Array.from({length:n},(_,i)=>B**i),init=new Map(),cap=n*K;
for(let j=0;j<n;j++)init.set(p[j]*n+j,1);
let F=init,H=0;
for(let t=1;t<=cap;t++){const N=new Map();for(const [key,c]of F){if(!c)continue;let b=Math.floor(key/n),v=key%n,W=1;const h=p.map(k=>Math.floor(b/k)%B);
for(const x of h)W=W*U[x]%m;H=(H+c*W)%m;
for(const j of A[v])if(h[j]<K){let z=(b+p[j])*n+j;N.set(z,((N.get(z)||0)+c)%m);}}
F=N;}return H;}
const witness=[[2,4],[0],[1],[0,1,2],[1,2,3]], triangle=[[1],[2],[0]];
for(const [s,r] of [[8,7],[16,8],[24,7]]){
 const got=Hmod(witness,s,r), clean=Hmod(triangle,s,r);
 if(got!==1+2**(r-1)||clean!==1)throw Error("weighted run replay");
 console.log({s,got,clean});
}
```
