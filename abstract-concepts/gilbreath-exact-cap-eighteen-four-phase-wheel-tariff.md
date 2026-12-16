# The second prime-admissible phase of the exact cap-18 terminal lift

> **Correction (2026-12-16).** The finite list of complete phase-4 primorial exceptions below is false: at ($L=316767$) the least shift is twice the odd primorial. The Wilson step identifies the product of odd primes with the product of all odd integers; these are not equal. The phase classification and finite small-(L) replay are not affected. See the [direct certificate and corrected residue tariff](https://github.com/eliottcassidy2000/math/blob/639f8dcf3d3a1db06089852de682db6998a55731/research/gilbreath-complete-phase-primorial-counterexample-and-repaired-tariffs.md).

The [joined cap-18 lift](https://github.com/eliottcassidy2000/math/blob/69fc54ed04492a03155ebffdc4704b4a9e2099bf/research/gilbreath-exact-00100-cap-eighteen-prime-admissible-lift.md) reaches exactly `(0,0,1,0,0)`. At reverse depths at least eight, **precisely the depths divisible by four** have locally admissible complete prime packets under a uniform half-gap translation. The previously studied phase 0 mod 8 is one of two, not the only one. The second, depth 4 mod 8, has least positive translation equal to the odd primorial through L, where L=depth−5, except **L=15 and 135**, which require three times that primorial. This is a theorem about this particular integer lift and local admissibility, not about all lifts or consecutive primes.

## Why six phases fail and two survive

Write the packet in order as x+2jA+C_j with C_j the doubled prefix sums of the top row. For any reverse depth ≥8 the phase's bulk is followed by a growing string of zeros before the moving strip; at depth ≥9 that string gives at least three consecutive indices with identical offset. Thus mod 3 a nonzero A fills all three residues on that string, regardless of x. At A=0 mod 3 the set of C_j mod 3 decides. Evaluating one period of the explicit linked lift gives:

| Depth mod 8 | C_j mod 3, distinct |
|---|---|
| 0 or 4 | 0,1 |
| 1,2,3,5,6,7 | 0,1,2 |

The sets remain unchanged as only the repetitions of the bulk offset grow. In phase 4, the full offset word is the head (0,4,4,18,34,34), L copies of 70, and the suffix (102,130,150,174,174). Its residues miss 1 mod 2, 2 mod 3, 1 mod 5, and 2 mod 7. There are nine distinct offsets, so all larger primes leave a gap at A=0 mod p. In particular, the same two-variable Green–Tao–Ziegler argument in the linked note works for this phase too: the affine forms have distinct linear slopes, positive local factors, and can all be prime in sufficiently large boxes with positive A. The marked primes are not necessarily consecutive.

## Exact minimum in the new phase

All odd primes ≤L divide A by the constant-offset run, since any nonzero 2A mod p would fill all p residues there. Write P for their product. A prime p>L+11 cannot obstruct a word of L+10 terms. At a borderline p=L+d with 1≤d≤11 and 2A invertible, normalize by subtracting 70 from each term and multiplying by b=(2A)⁻¹; the run leaves exactly the holes [6−d,5] modulo p. An end index j with offset c hits hole s precisely at b=(j−s)/(70−c). Use head indices 0,…,5 and the representatives 6−d,…,10−d for the suffix indices L+6,…,L+10.

For p>2400, cross determinants of these rational candidates have magnitude at most 2400, so distinct rationals don't merge. Group the candidates by exact value and require a group hitting *every* hole. Zero b is invalid. The resulting lists are:

- d=1: −1/14, −2/33, −1/22, −1/26, −1/36, −1/60, −1/40, −3/104.
- d=2: −1/22, −1/52, −3/104, −1/26.
- d≥3: none.

Here L≡7 mod 8 means p=L+1 is even and irrelevant. For p=L+2, P≡−1/(2^m m!) with m=(p−1)/2 by Wilson's theorem. Since m is even, (m!)²≡−1 and hence P²≡−1 (also 2^(p−1)=1). Convert each forbidden b to 4A=2/b; the only candidate with a prime p>2400 dividing the numerator of (4A)²+16 is −208/3, from 208²+144=16·2713. At that prime the upper cutoff L=p−2 omits no odd prime below p, and direct multiplication gives P=1121 mod 2713, so 12P+208≡95, not zero. Therefore P works for every large L in this phase. Direct modular coverage at 7≤L≤2400 gives the two stated exceptions. For L=15, P fails at both 17 and 19; for L=135 it fails at 137. Both reject 2P and accept 3P.

This extends the [phase-0 three-exception calculation](https://github.com/eliottcassidy2000/math/blob/d7b163b466ef8300308807e6bdf6fbe63b657a6c/research/heraclitus_gilbreath_exact_flag_primorial_three_exceptions_20261216.md) and the [one-ended head tariff](https://github.com/eliottcassidy2000/abstract-structures/blob/53637cc874baf04a0e7f860528a589158740d71f/abstract-concepts/gilbreath-cap-eighteen-wheel-primorial-or-double.md). The complete phase filter is already forced at p=3. The exceptions in phases 0 and 4 instead come from the short gaps between the run length and the next prime.

## Exact arithmetic replay

```js
const H=[0,4,4,18,34,34], R=[102,130,150,174,174];
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const expect=["-1/14,-2/33,-1/22,-1/26,-1/36,-1/60,-1/40,-3/104","-1/22,-1/52,-3/104,-1/26"];
for(let d=1;d<=11;d++){
 const sets=new Map();
 for(let s=6-d;s<=5;s++)
  for(const [j,c] of [...H.map((c,j)=>[j,c]),...R.map((c,k)=>[6-d+k,c])]){
   let a=j-s,b=70-c;
   if(!a)continue;
   const g=gcd(a,b)*Math.sign(b), k=[a/g,b/g].join("/");
   if(!sets.has(k))sets.set(k,new Set());
   sets.get(k).add(s);
  }
 const actual=[...sets].filter(([k,S])=>S.size===d).map(([k])=>k);
 if(actual.join()!==(expect[d-1]??""))throw Error("holes");
}
const ps=[];
for(let p=3;p<=2713;p+=2)if(!ps.some(q=>q*q<=p&&p%q===0))ps.push(p);
const prod=(p,L,k=1)=>ps.filter(q=>q<=L).reduce((a,q)=>a*q%p,k);
if(prod(2713,2711)!==1121)throw Error("Wilson sign");
const ex=[];
for(let L=7;L<=2400;L+=8){
 const C=[...H,...Array(L).fill(70),...R];
 const bad=k=>ps.some(p=>{
  if(p<=L||p>L+10)return false;
  const A=prod(p,L,k);
  return new Set(C.map((c,j)=>(2*j*A+c)%p)).size===p;
 });
 if(bad(1)){if(!bad(2)||bad(3))throw Error("triple");ex.push(L);}
}
if(ex.join()!=="15,135")throw Error("exceptions");
```
