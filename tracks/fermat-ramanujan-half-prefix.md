# Generalized Ramanujan on GL_n: a half-prefix observer

**Open in general over number fields.** For cuspidal automorphic representations with unitary central character, the target is temperedness at **every** place. The test below concerns a finite **unramified** place only. At such a place, in unitary normalization, temperedness is equivalent to every Satake parameter having modulus one. Recent research still uses the general conjecture conditionally ([Dasaratha et al.](https://arxiv.org/abs/2609.10446)); do not read an old explicit bound as a current best bound.

## A sharp number of stride reads in the spectral model

Let α_1,…,α_n be normalized Satake parameters, ρ=max|α_i|, t_j=Σ_i α_i^j. For n≥2 put h=floor(n/2), and
```
M_k = max(1, max_{1≤j≤h} |t_(kj)|^(1/j)).
rho^k < 2 M_k ≤ 2n rho^k.
```
In particular `|t_k|,...,|t_(hk)|≤n` certifies `rho≤(2n)^(1/k)`. Such a bound for any unbounded sequence of strides forces temperedness. A single finite stride only bounds non-temperedness; it cannot establish the unbounded-stride premise.

**Proof.** The unitary contragredient is the complex conjugate. The normalized Satake multiset is therefore invariant under α↦1/conj(α). For z_i=α_i^k and E_j the elementary symmetric functions, E_(n−j)=E_n conj(E_j) and |E_n|=1. Newton identities give |E_j|≤M_k^j inductively for j≤h: each of the j terms in jE_j has magnitude ≤M_k^j. Reciprocity bounds the remaining coefficients by M_k^(n−j)≤M_k^j. A root with |z|≥2M_k gives 1≤Σ_{j=1}^n (M_k/|z|)^j<1, a contradiction. The direct estimate |t_(kj)|≤nρ^(kj) gives the other inequality, since ρ≥1. If E_n is known, the h exact reads recover the entire characteristic polynomial of the powered multiset.

**Sharp prefix length among reciprocal multisets.** Let ζ be a primitive h-th root and R>1. The lists (Rζ^a,R^(-1)ζ^a) and (ζ^a,ζ^a), with a=0,…,h−1 in both lists, have determinant one and agree through t_(h−1)=0. Append one to both in odd dimension. Only the second is tempered. This is not a construction of a non-tempered cuspidal automorphic representation.

Tensor products multiply these reads; the dual square gives |t_k|². These are the local unramified Rankin–Selberg logarithmic Euler coefficients with the log-norm factor removed. Positivity alone does not bound every prime-power coefficient uniformly. The [scalar Frobenius clock](https://github.com/eliottcassidy2000/math/blob/344d133a619a2c3da76ae3d2d602170526d67754/05-knowledge/results/weil_lambda_scalar_frobenius_minimum_unramified_degree_20261210.md) detects ratios that are roots of unity, a stronger and distinct property from all moduli being one.

## Read the proof moves, not just the theorem

- [Laurent Lafforgue, Introduction, Chapter IV and Theorem VI.10](https://www.laurentlafforgue.org/math/fulltext.pdf): the function-field rank induction uses converse theorems and starts with class field theory; the two-legged shtuka Hecke pieces, Frobenius fixed-point traces and purity turn the normalized eigenvalue assertion into geometric weight zero. This resolves the function-field case, not the number-field conjecture via analogy.
- [Shin, Theorem 1.2 and Corollary 7.9](https://annals.math.princeton.edu/2011/173-3/p09): in the appropriate cohomological conjugate-self-dual CM sector, stabilized Igusa traces and unitary Shimura cohomology supply the Galois data. Purity and semisimplified local–global compatibility yield finite-place temperedness, which helps strengthen compatibility. Do not extrapolate to arbitrary cuspidal representations.
- [Blomer–Brumley, §1.3](https://annals.math.princeton.edu/2011/174-1/p18): averaging twists at infinite as well as finite places avoids the loss from counting ray classes in the presence of global units. This is an analytic bound, not full temperedness.
- [Past Ferrers/reciprocity transfer test](https://github.com/eliottcassidy2000/math/blob/344d133a619a2c3da76ae3d2d602170526d67754/05-knowledge/results/ferrers_reciprocity_aliquot_decimal_shtuka_20261209/TRANSFER_TEST.md): absolute trace, weight/purity and conductor estimates must each be built separately. A finite Newton detector supplies a target, not the needed absolute geometry.

## Replay

Checks 1,512 exact powered reciprocal real spectra by reconstructing the high coefficients in Newton coordinates and comparing independently with the root-product polynomial. Complex reciprocal cases are covered by the proof, not this replay.

```js
const Q=(a,b=1n)=>{function g(u,v){while(v)[u,v]=[v,u%v];return u<0n?-u:u;}const d=g(a,b);return b<0n?[-a/d,-b/d]:[a/d,b/d];};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),mul=([a,b],[c,d])=>Q(a*c,b*d),pow=([a,b],k)=>Q(a**BigInt(k),b**BigInt(k)),eq=(x,y)=>String(x)===String(y);
const poly=z=>{const e=Array.from({length:z.length+1},(_,k)=>Q(BigInt(!k)));for(const a of z)for(let i=z.length;i>=1;i--)e[i]=add(e[i],mul(a,e[i-1]));return e;};
let checked=0;
for(let n=2;n<=10;n++)for(let seed=1;seed<=24;seed++)for(let k=1;k<=7;k++){
 const z=[];for(let j=0;j<(n>>1);j++){const a=BigInt(1+(seed+j*7)%9);z.push(Q(a),Q(1n,a));}
 if(n%2)z.push(Q(1n));const y=z.map(t=>pow(t,k)),n0=n>>1, e=[Q(1n)], p=[];
 for(let j=1;j<=n0;j++)p[j]=y.reduce((s,x)=>add(s,pow(x,j)),Q(0n));
 for(let j=1;j<=n0;j++){let t=Q(0n);for(let l=1;l<=j;l++)t=add(t,mul(Q(l%2?1n:-1n),mul(e[j-l],p[l])));e[j]=mul(t,Q(1n,BigInt(j)));}
 for(let j=n0+1;j<=n;j++)e[j]=e[n-j];
 if(!poly(y).every((t,i)=>eq(t,e[i])))throw Error("half-prefix reconstruction");checked++;
}
console.log(checked);
```
