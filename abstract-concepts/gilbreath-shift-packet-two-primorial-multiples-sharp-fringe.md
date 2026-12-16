# Two primorial multiples suffice for every shifted packet of at least eleven endpoints

The [three actual ten-prime packets](https://github.com/eliottcassidy2000/math/blob/6cbe1a8f3e3bbda63a0f49b59f20d01f6c7d86ce/research/gilbreath-shift-fifteen-three-certified-ten-prime-packets.md) motivate the [primorial-spine and six-position-fringe theorem](https://github.com/eliottcassidy2000/math/blob/bc09b2df3218518a8d42b32067f974b3448d49ef/research/gilbreath-shift-packet-exact-primorial-tail-window.md), which guarantees one of the first thirteen multiples for sufficiently long packets. Here the **first two** always suffice once there are eleven endpoints. Two is sharp. The improvement comes from intersecting simultaneous coverage constraints, rather than treating every fringe prime and missing residue as an independent obstruction.

Let the physical offsets be twice the half-offsets (v_j+j a), with head v=(0,0,2,9,17,17) and constant tail 35 of length t=L−6. Write P for the product of odd primes ≤t. As in the spine theorem every locally admissible a is divisible by P, and only primes p with t<p≤t+6 need testing after that. At p dividing a the offsets use the five residue candidates {0,2,9,17,35}, missing a class even at 3 and 5.

## The missing predecessor positions

For p>t and a nonzero modulo p, subtract 35 and divide by a from each half-offset. The tail normalizes to indices 6 through 5+t. If k=p−t, precisely the predecessor positions r=6−k,…,5 are missing modulo p. An early term j supplies r iff (r−j)a=v_j−35. For p>116, an early term with r=j never supplies r, since the nonzero constants have absolute value ≤35. The candidate values of 60a for r=5,4,3 respectively are the following exact integers reduced mod p:
```
5 : -420, -525,  -660,  -780, -1080
4 : -525, -700,  -990, -1560,  1080
3 : -700,-1050, -1980,  1080,   540
```
All prime factors of the nonzero row-5 minus row-4 differences, and of the nonzero differences between −525 and row 3, are at most 107. Therefore the only common value of rows 5 and 4 modulo p>116 is −525; it is not in row 3. For such p:
- k=1: the five forbidden values of 4a are −28,−35,−44,−52,−72.
- k=2: the only forbidden value of 4a is −35.
- k≥3: no obstruction.

The only potentially active prime is therefore one of t+1 and t+2; these are consecutive, so at most one is an odd prime. At k=2 it cannot exclude both P and 2P. At k=1 let S={−28,−35,−44,−52,−72}. To exclude both shifts would require s,s' in S with 2s=s' modulo p. Every 2s−s' is nonzero with absolute value at most 116. Thus both shifts cannot be excluded.

## Small cases and sharpness

The direct finite check for 5≤t≤116 uses no prime tuples or simulated prime endpoints. The first multiplier is 2 at L=11,12,16,21,22,42,58,88 and 1 at all other L in that finite range. In particular, at L=11, P=15 fails and 30 passes; this recovers the next local shift after the ten-prime packets, not an eleven-prime packet.

For larger lengths the rule above is exact using just the shifted primorial modulo one prime. Example: at L=354, t=348 and p=349, P≡−13 (mod 349), so 4P≡−52 is forbidden. Since p=t+1, it is the isolated five-choice fringe, not the two-position intersection. There is no claim that the exceptional lengths have a particular density.

```js
const H=[0,0,2,9,17,17], R=r=>H.flatMap((x,j)=>r===j?[]:[60*(x-35)/(r-j)]);
const A=R(5),B=R(4),C=R(3),S=A.map(x=>x/15);
const prime=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true};
const ps=Array.from({length:2000},(_,i)=>i+3).filter(n=>n%2&&prime(n));
const diffs=[...A.flatMap(x=>B.map(y=>x-y)),...C.map(y=>-525-y)].filter(Boolean);
if(diffs.some(x=>ps.some(p=>p>107&&x%p===0))||
  S.some(x=>S.some(y=>!((2*x-y))||Math.abs(2*x-y)>116)))throw Error("fringe");
const P=(t,p)=>ps.filter(q=>q<=t).reduce((m,q)=>m*q%p,1);
const finite=[];
for(let t=5;t<=116;t++){
  const good=m=>ps.filter(p=>p<=t+6).every(p=>{
    const a=m*P(t,p)%p;
    return new Set([...H,...Array(t).fill(35)].map((v,j)=>(v+j*a)%p)).size<p;
  });
  if(!good(1)){if(!good(2))throw Error(t);finite.push(t+6);}
}
if(finite.join()!=="11,12,16,21,22,42,58,88"||P(348,349)!==336)throw Error("receipt");
```

This is an all-length bound on the shift needed to avoid local obstructions. It does not bound the first starting prime, guarantee that marked primes are consecutive, or imply Gilbreath's conjecture. The main structural operation is retaining the names of missing sites and intersecting their rescue conditions, the same reason the [partial-wheel search](https://github.com/eliottcassidy2000/math/blob/956328f9089aa3fd299b26ad6e05690884e2e559/research/gilbreath-shift-fifteen-ten-prime-search-replay-and-shift-thirty.md) carried the individual unfilled sites instead of merging them.

## Moving the plateau: the factor-two law is not universal

The constant-35 result was obtained independently in this pass and by [Hadamard](https://github.com/eliottcassidy2000/math/blob/290481a678bba6622e05055c747b7cb20fe7ccd0/research/gilbreath-constant-tail-all-length-primorial-shift-law.md), [Euler](https://github.com/eliottcassidy2000/math/blob/457f3ed5c38614ac319d8d5c4cd9f5c664c04c25/research/gilbreath-local-primorial-law-all-prefix-lengths.md), [Gauss](https://github.com/eliottcassidy2000/math/blob/e467ca0ed14b9493f35185d325329ed15e28a580/research/gilbreath-flat-tail-six-hole-local-wheel.md) and [Weierstrass](https://github.com/eliottcassidy2000/math/blob/9d743140834ffa75f43d43304dcf321119a878e7/research/gilbreath-primorial-fringe-two-shift-sharp.md). Here is the variation where the obstruction actually changes.

Keep the same head but replace 35 by an arbitrary integer v>17. The necessary small-prime condition is v not congruent to 1 modulo 3 once t≥3; otherwise 3 divides a and the head plus plateau covers mod 3. If that condition passes, primes dividing a admit the marks, so the same spine applies. For each fixed v, outside finitely many primes, the preceding residue equations can instead be read as rational intersections: scale by 60 and exclude prime divisors of all nonzero row differences and all nonzero doubling differences. For r=5,4,3 compare the affine expressions 60(H[j]−v)/(r−j), omitting j=r. The only row-5/row-4 identity as affine functions is −15v, i.e. the shift residue −v/4. Solving the pairwise linear equalities over the integers gives the following **complete exceptions among permitted v>17**:

| v | What changes for sufficiently large primes |
|---|---|
| 20 | One-hole bad residues include both −3 and −6. |
| 27 | Two-hole bad residues are −27/4 and −9, with −9 also filling the third hole, but not the fourth. |
| 32 | Two-hole bad residues are −8 and −15. |
| 45 | One-hole bad residues include both −9 and −18. |
| 47 | One-hole bad residues include both −15 and −30. |

At v=18 another pair of expressions meets, but at the already-present value −v/4; it does not change the set. For every other permitted v the original proof eventually gives the first-or-second law: no obstruction with three missing positions, one possible residue with two, and a five-entry one-hole set with no doubled pair. The finite prime cutoff now depends on v.

**Actual local failure at v=20.** Take t=60, L=66. The sole fringe prime is 61, and P (the product of odd primes through 59) is −3 mod 61. Both P and 2P fail; 3P has residue −9 and passes. The minimum shift is therefore exactly 3P. This is not a prime realization, but it shows that the sharp factor of two comes from the arithmetic of the original head and plateau, not just from having six initial sites and a long flat tail.

```js
const H=[0,0,2,9,17,17], R=(r,v)=>new Set(H.flatMap((x,j)=>r===j?[]:[60*(x-v)/(r-j)]));
for(const [v,b,c,d] of [[18,1,0,0],[20,1,0,1],[27,2,1,0],[32,2,0,0],[35,1,0,0],[45,1,0,1],[47,1,0,1]]){
 const A=R(5,v),B=R(4,v),C=R(3,v),D=R(2,v);
 const J=[...A].filter(x=>B.has(x));
 if(J.length!==b||J.filter(x=>C.has(x)).length!==c||J.some(x=>C.has(x)&&D.has(x))||
    [...A].filter(x=>A.has(2*x)).length!==d)throw Error(v);
}
const q=[3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59];
const P=q.reduce((x,p)=>x*p%61,1);
const n=m=>new Set([...H,...Array(60).fill(20)].map((v,j)=>(v+j*m*P)%61)).size;
if(P!==58||n(1)!==61||n(2)!==61||n(3)===61)throw Error("minimum is not 3P");
```
