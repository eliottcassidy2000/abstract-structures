# A six-point packing bound for invisible companion cofactors

In the [131→263 minimum example](https://github.com/eliottcassidy2000/math/commit/dff072d2576459bb47d05b923821bbaae1dc905a), a split cofactor can remain invisible to the full Egyptian row. The generic pigeonhole cap was 131 divisors. At this particular row the forced divisor box gives a stronger unconditional cap: **if the full count is three, then τ(U)≤22**, where X=786 U with exact frozen factors 2,3,131 and P≡−1 mod 263.

Work in G=(Z/263)^×/{±1}, a group of order 131. The residues of the centered frozen box from 2,3,131, modulo sign, form
```
B={ [2^i 3^j] : −2≤i≤2, −1≤j≤1 }.
```
Here 131≡−1/2, and the P coordinate can supply either sign, so every element of B (which is inverse-symmetric) gives at least one contact in the full row. At the grouped minimum three, **no** centered cofactor ratio except 1,U,U⁻¹ can land in B. Such a ratio would have at least one actual solution outside the grouped exponent box and thus add an inversion pair.

Take the six-point set
```
C={ [2^i 3^j] : 0≤i≤2, 0≤j≤1 }.
```
These classes are distinct and C/C=B. Let D be the literal divisors of U other than U itself. For distinct a,b∈D, a/b is different from 1,U,U⁻¹, and it is a physical centered cofactor ratio because both divide U. Consequently the sets [a]C for a∈D are pairwise disjoint: intersection would force [a/b]∈B. Therefore 6(τ(U)−1)≤131, giving τ(U)≤22. This applies to all factorization types in the fixed stratum, not just semiprimes.

**Six is locally optimal for this packing argument.** One cannot choose seven translates per divisor by looking for a larger C with C/C⊆B. The following exhaustive check in a group of order 131 normalizes a clique to contain the identity and checks only subsets of the 14 nonidentity candidate neighbors:
```js
const r=263, rep=x=>Math.min(x,r-x);
const B=new Set(), A=[];
for(let a=1;a<r;a=a*5%r){ A.push(rep(a)); if(a*5%r===1) break; }
if(A.length!==262 || new Set(A.slice(0,131)).size!==131) throw Error("generator");
for(let i=0;i<=2;i++)for(let j=0;j<=1;j++)
for(let k=0;k<=2;k++)for(let l=0;l<=1;l++) {
 let u=2**(i+2-k)*3**(j+1-l)%r;
 // Multiply by inverse of 12 mod 263.
 B.add(rep(u*22%r));
}
const H=A.slice(0,131).map((a,i)=>B.has(a)?i:-1).filter(i=>i>0);
let best=1;
for(let m=0;m<1<<H.length;m++){
 const J=H.filter((_,i)=>m>>i&1);
 if (J.length+1>best && J.every(i=>J.every(j=>B.has(A[(i-j+131)%131])))) best=J.length+1;
}
if(best!==6)throw Error("clique size");
```
The bound 22 need not be sharp for genuine divisor boxes. It is a packing improvement using the entire fixed residue support, rather than merely testing whether two divisors coincide modulo sign. Sharpness for larger factorization types remains open.
