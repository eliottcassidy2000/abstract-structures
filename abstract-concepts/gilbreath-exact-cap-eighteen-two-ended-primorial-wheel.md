# Exact prime-wheel price of the cap-18 terminal packet, including its right strip

In the [exact terminal cap-18 lift](https://github.com/eliottcassidy2000/math/blob/69fc54ed04492a03155ebffdc4704b4a9e2099bf/research/gilbreath-exact-00100-cap-eighteen-prime-admissible-lift.md), a row at positive reverse depth divisible by eight has six head offsets, L consecutive occurrences of middle offset 70, and five right offsets. Here L≡3 mod 8 and L≥3. The marked integers are x+2jA+C_j after adding A to each half-gap:
```
head:  0,0,4,18,34,34
bulk:  L copies of 70
right: 102,130,150,174,190.
```
Write P_L for the product of odd primes at most L. The **least positive locally admissible translation** is **P_L or 2P_L at every L≥11 in this progression**. The first depth is exceptional: at L=3 it is 4P_3=12. This checks both ends of the exact packet, extending the [head-only periodic tariff](https://github.com/eliottcassidy2000/abstract-structures/blob/53637cc874baf04a0e7f860528a589158740d71f/abstract-concepts/gilbreath-cap-eighteen-wheel-primorial-or-double.md).

For L>1112 the exact test is short: the only prime that can spoil P_L is p=L+2, if prime (so p≡5 mod 8). At that prime the forbidden residues of 4P_L are **−35, −104, and −80**. The first comes from the head alone, the second combines the two ends, and the third comes from the right strip alone.

## Proof

An odd prime p≤L would see every class in the middle progression unless p divides A. Consequently P_L divides every admissible A. If p divides A, the unsubstituted offset set misses a class: check p=2,3,5,7 and count ten distinct offsets for p≥11. The prime 2 is harmless. Primes greater than L+11 have more classes than terms.

For p=L+d with 1≤d≤11 and p not dividing A, subtract 70 and scale by b=(2A)^(-1). The middle misses just the representatives 6−d,…,5. At a missing s, head index j contributes the candidate b=(j−s)/(70−C_j). The right term k=0,…,4 has index 6+k−d modulo p and offset E_k, so contributes b=(s−6−k+d)/(E_k−70). Discard b=0. Distinct rational candidates cannot coincide modulo p>1112, as the maximum absolute cross-determinant in the replay is 1112. Collisions are grouped before looking for a common b covering every missing class.

For L≡3 mod 8 only even d matter, and only d=2 admits any bad value. Its b values are −2/35, −1/52, −1/40, from head–head, head–right, and right–right pairs respectively. Converted to 4A they are the listed residues; none is twice another modulo p>1112, so A=P_L and A=2P_L cannot both fail. The finite check through L=1112 gives multipliers greater than one only at L=3,315,659, with multipliers 4,2,2.

This prices local admissibility for fixed A. The [finite-complexity prime-forms theorem](https://annals.math.princeton.edu/2010/171-3/p08) used in the exact lift allows the two variables x and A to vary. It does not imply that this least fixed A ever gives simultaneous primality, or that the marked primes are consecutive. The skipped-integer condition remains separate.

## Exact replay

```js
const C=[0,0,4,18,34,34],E=[102,130,150,174,190];
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const A=[],bad={};
for(let d=1;d<=11;d++){
 const R=new Map();
 function add(n,q,s){if(!n)return;const g=gcd(n,q),k=[n/g,q/g].join("/");
  A.push([n/g,q/g]);if(!R.has(k))R.set(k,new Set());R.get(k).add(s);}
 for(let s=6-d;s<=5;s++){
  C.forEach((c,j)=>add(j-s,70-c,s));
  E.forEach((e,k)=>add(s-6-k+d,e-70,s));
 }
 bad[d]=[...R].filter(([k,rs])=>rs.size===d).map(([k])=>k).sort();
}
let B=0;for(const [a,b] of A)for(const [c,d] of A)B=Math.max(B,Math.abs(a*d-b*c));
if(B!==1112)throw Error("cross-determinants");
if(bad[2].join()!==["-2/35","-1/52","-1/40"].sort().join()||[4,6,8,10].some(d=>bad[d].length))
 throw Error("borderline table");
const prime=p=>{if(p<2)return false;for(let j=2;j*j<=p;j++)if(p%j===0)return false;return true;};
const primes=Array.from({length:1125},(_,j)=>j+1).filter(p=>p>2&&prime(p));
function pass(L,t){
 for(const p of primes)if(L<p&&p<=L+11){
  let a=t;for(const q of primes){if(q>L)break;a=a*q%p;}
  const off=C.concat(Array(L).fill(70),E);
  if(new Set(off.map((c,j)=>(c+2*j*a)%p)).size===p)return false;
 }
 return true;
}
const exceptions=[];
for(let L=3;L<=1112;L+=8){
 let t=1;while(t<=4&&!pass(L,t))t++;
 if(t>4)throw Error("wrong multiplier");
 if(t>1)exceptions.push([L,t]);
}
if(JSON.stringify(exceptions)!=="[[3,4],[315,2],[659,2]]")throw Error("finite exceptions");
```
