# The cap-18 Gilbreath wheel tariff is always the odd primorial or twice it

For the [cap-18 affine prime packet](https://github.com/eliottcassidy2000/abstract-structures/blob/d58146f56506e0cbf7bb37801053cc6580ac752d/abstract-concepts/gilbreath-cap-eighteen-exact-affine-prime-wheel-tariff.md), let L≥71 be the number of tail terms, and P_L the product of the odd primes at most L. The least positive locally admissible translation A is **always P_L or 2P_L**. Here locally admissible means that for each prime there exists a starting residue avoiding it in every marked term; it does not assert primality of a fixed translate, and does not imply consecutivity.

More precisely, for a borderline prime p=L+d>700, 1≤d≤6, if A is nonzero mod p the *only* forbidden residues for b=(2A)^(-1) are
```
d=1: −1/14, −2/35, −1/22, −1/26, −1/36
d=2: −2/35
d≥3: none.
```
At most one of L+1,L+2 is prime, and the two candidates A=P_L,2P_L cannot both be forbidden there. The residue table is exact, not just a union bound.

## Derivation

Write the packet as x+2jA+C_j, j=0,…,L+5, with six head offsets (0,0,4,18,34,34) and tail offset 70 thereafter. All odd primes up to L force p|A by the length-L constant-gap tail. If p|A the five distinct offsets miss a class at every prime. Primes greater than L+6 are harmless. So only the listed borderline primes need analysis.

After subtracting the common tail center and multiplying by b, the tail occupies residues 6,…,L+5. Its missing residues are the interval [6−d,5]. A head with index j hits an integer s in this interval iff
```
b ≡ (j−s)/(70−C_j) (mod p).
```
There are at most 36 such named rational candidates. Denominators are at most 70 and numerators have magnitude at most five. Hence distinct candidates cannot coincide modulo p>700: their nonzero cross determinant has magnitude at most 700. Discard b=0, and group the rational pairs by value. Only a group covering every s can be bad. This yields the table above.

The d=1 list, converted to A and multiplied by four, is {−28,−35,−44,−52,−72}. None is double another over the rationals; the same holds modulo p>700 since the differences involved have magnitude less than 700. The d=2 singleton likewise cannot contain both A=P_L and A=2P_L. Thus when L>700, one of the two multipliers works. For 71≤L≤700 the finite check below settles both candidates directly, with no determinant approximation. P_L is the exact lower bound from the tail, so the least admissible multiplier is always one or two.

## An exact paired-exception test at large primes

For p>700 and L=p−1 or p−2, the two odd primorials P_L both equal the product of odd primes strictly below p (because p−1 is even). Thus **one** residue at p, namely 4P_(p−1)≡−35 mod p, forces both lengths L=p−2 and L=p−1 to use the doubled primorial. Each of the other four forbidden residues only affects L=p−1. Any other 4P_(p−1) residue affects neither length. This is a named prime-by-prime arithmetic test, not a distribution claim about primorial residues modulo the next prime.

## Finite replay

```js
function prime(p) {
  if(p<2)return false;
  for(let d=2;d*d<=p;d++)if(p%d===0)return false;
  return true;
}
const C=[0,0,4,18,34,34], primes=[];
for(let p=3;p<=706;p+=2)if(prime(p))primes.push(p);
function good(L,k){
 for(const p of primes)if(L<p&&p<=L+6){
   let a=k;
   for(const q of primes){if(q>L)break;a=a*q%p;}
   const off=new Set(Array.from({length:L+6},(_,j)=>(2*j*a+(C[j]??70))%p));
   if(off.size===p)return false;
 }
 return true;
}
for(let L=71;L<=700;L++)if(!good(L,1)&&!good(L,2))throw Error(L);
```

The factor of two is real, e.g. L=82. The [prime/nonprime probe results](https://github.com/eliottcassidy2000/math/blob/d1f88f921c7e66d8379ab1fa0545471e3de187a6/research/gilbreath-cap-eighteen-affine-prime-composite-probes.md) and the actual consecutive-prime scan should not be read as fixed-A prime-packet theorems. This result completely settles the modular price of the head, not the prime-gap realization problem.
