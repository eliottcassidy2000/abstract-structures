# Seven Fano positions for addresses, fourteen for addition

**Atlas intake.** The [Farey odd-link card](farey-odd-link-parity-two-fano-registers.md) identifies the obstruction register with U⊕U*, U=F₂³, and the [Fano–tiling gap card](farey-fano-registers-tiling-cube-equivariance-gap.md) shows that neither the six-cube nor the natural even-word *linear* extension on one Fano plane gives a split equivariant linear register. Its two-board repair gives 14 positions but does not claim optimality. Separate two operations: reindexing the addresses, and preserving their addition.

## Sharp equivariant address length: seven

Let the positions be the seven nonzero vectors. The following assignment of (u,φ) to subsets is GL(U)-equivariant.

| input type | output subset |
|---|---|
| (0,0) | empty |
| u≠0, φ=0 | {u} |
| u=0, φ≠0 | nonzero points of ker φ |
| u,φ nonzero, φ(u)=0 | the two other nonzero points of ker φ |
| φ(u)=1 | the three other points of the affine plane φ=1 |

The pair in row four recovers its missing point by vector sum, and its line determines φ. In row five, the three points are a basis: dependence of three distinct nonzero binary vectors would mean their sum is zero, but applying φ gives one. The unique functional with value one on all three recovers φ; their sum is the missing point u. Thus this is a bijection onto the subsets of size at most three, of cardinality 64. Taking the unique even member of the complement pair instead gives an equivariant set bijection onto the even-weight words. Neither choice need respect addition.

Seven is optimal even allowing all graph symmetries of the target cube, not just coordinate permutations. GL(U)'s seven-rotation acts nontrivially on the register, so an equivariant faithful address set requires a target action with an element of order seven. The cube action on m positions has order 2^m·m!, so m<7 is impossible. The radius-three ball itself is not an adjacency identification with the original six-cube.

## Sharp equivariant additive length: fourteen

For a linear map to a coordinate-permutation cube, each position is a linear functional in (U⊕U*)* = U*⊕U. The coordinate multiset must be invariant. Its nonzero orbits under GL(U) have sizes 7 and 7 on the two pure axes, and 21 and 28 on the mixed pairs: after fixing a nonzero vector there are three nonzero functionals killing it and four giving one. Each indicated type is transitive by completing a basis in the kernel and a direction outside (including the specified vector in the appropriate part). If a mixed functional is used there are already at least 21 positions. Otherwise one needs both pure orbits for injectivity, hence at least 14. Evaluating each half on the seven nonzero arguments of its dual attains 14, as in the old two-board construction. Zero coordinates and repeated positions do not help. This remains sharp for an affine cube action: translate the image of the fixed zero to zero, after which every acting cube symmetry fixes the origin and is a permutation of coordinates.

On the single seven-point action, even the restriction to the vector axis cannot be linear and injective: the stabilizer of u has point orbits {u} and its complement. A nonzero injective equivariant linear value would have to be either the singleton or its complement, with the choice uniform by transitivity. The images of x,y then have XOR {x,y}, not the prescribed value at x+y. In contrast, in the even-word version the pure dual axis maps linearly to the indicator of φ=1. Thus the one-board recipe can keep one of the two linear laws, but must encode the other nonlinearly in this coordinate action.

**Exact replay.** Enumerating the 64 addresses gives 1,7,21,35 distinct subsets of weights 0,1,2,3. For each of the 168 invertible binary matrices g, apply g to the point positions, and replace (u,φ) by (gu,φ∘g⁻¹). Direct comparison succeeds on all 10,752 address/action pairs. The proof above gives the lower bounds without a census.

**Transfer limit.** A six-bit coincidence does not identify the dynamics of flips. Nor does an equivariant address bijection between a split module and a nonsplit one preserve linear seams, sums, or Frobenius comparison. Use seven positions for the symmetric **set**, fourteen when transporting **addition** as well. This statement compares fixed finite carriers; it does not assert anything about the density of Farey matching obstructions or construct an absolute shtuka.

## The sharp seven-position tradeoff: physical flips versus XOR

The one-plane classification also makes the lost addition measurable. Normalize E(0)=∅ by complementing every output if needed. With the named point action, there are exactly 16 equivariant injections of the register into the seven-position cube. Each is the table above with an independent complement decision on its four nonzero orbit types.

To see exhaustivity, a point stabilizer has point orbits of sizes 1,6 and a line stabilizer sizes 3,4. The orthogonal flag stabilizer has sizes 1,2,4 (choose x=e₁, φ=e₃*, and triangular matrices fixing the flag); to give an orbit of size 21 its subset must be the pair or its complement, since the other unions of these three point-orbits have larger stabilizer. For a nonorthogonal pair the stabilizer is GL(ker φ) with orbits 1,3,3: of the two triples, one is a line, with orbit seven, and the other is noncollinear, with orbit 28. Again only the specified triple or its complement fits. This also applies dually to the named line action, exchanging the two input registers.

For each of the sixteen choices count the ordered pairs (x,y) for which E(x+y)=E(x)⊕E(y) and the edges in the single-bit flip graph induced by its image. The two criteria conflict:

- Maximum XOR agreement is **1408/4096 = 11/32**. Both maximizing charts disconnect: the even-set chart has no single flips; the other chart has 56 flips in eight disjoint eight-vertex components.
- Among connected charts, maximum XOR agreement is **820/4096**, attained by the radius-three ball (154 flips).
- Maximum possible flips is **161**, attained by complementing just the pure-covector row from the table. It stays connected and has 778/4096 XOR agreement. Thus the radius-three chart is not optimal for number of flips, even though it is best for XOR among connected charts.

Bit-order in the following replay is vector, covector, orthogonal mixed, nonorthogonal mixed. It depends only on the elementary encoding above.
     
```js
const A=Array.from({length:64},(_,i)=>i),P=[1,2,3,4,5,6,7];
const par=x=>(0x6996>>x)&1;
const word=S=>S.reduce((a,x)=>a|1<<(x-1),0);
function rec(i) {
 const u=i&7,f=i>>3;
 if(i===0)return [0,0];
 if(!f)return [1,word([u])];
 if(!u)return [2,word(P.filter(x=>!par(f&x)))];
 if(!par(u&f))return [3,word(P.filter(x=>!par(f&x)&&x!==u))];
 return [4,word(P.filter(x=>par(f&x)&&x!==u))];
}
const rows=[];
for(let c=0;c<16;c++){
 const E=A.map(i=>{const [k,w]=rec(i);return w^((k>0&&(c>>(k-1)&1))?127:0)});
 let agree=0,flips=0;
 for(const x of A)for(const y of A)agree+=+(E[x^y]===(E[x]^E[y]));
 const seen=new Set(E),sizes=[];
 for(const x of E){
   for(let b=0;b<7;b++)if(E.includes(x^(1<<b)))flips++;
   if(!seen.delete(x))continue;
   const C=[x];for(let j=0;j<C.length;j++)for(let b=0;b<7;b++){
     const y=C[j]^(1<<b);if(seen.delete(y))C.push(y);
   }sizes.push(C.length);
 }
 rows.push([c,agree,flips/2,sizes]);
}
if(Math.max(...rows.map(x=>x[1]))!==1408||
   Math.max(...rows.filter(x=>x[3].length===1).map(x=>x[1]))!==820||
   Math.max(...rows.map(x=>x[2]))!==161)throw Error("not the sharp census");
```

The independent [Euclid radius-three construction and even chart](https://github.com/eliottcassidy2000/abstract-structures/blob/ed37027801316346da488f520bae97d06397de40/abstract-concepts/farey-fano-registers-tiling-cube-equivariance-gap.md#a-connected-optimal-width-chart-the-radius-three-ball) and [Lagrange sharp-width analysis](https://github.com/eliottcassidy2000/abstract-structures/blob/856e4aaa82b28727f8e26cbc73e7895b8f97a106/abstract-concepts/farey-fano-seven-addresses-fourteen-linear-coordinates.md) were reported concurrently. This calculation specifies the next tradeoff within seven point coordinates rather than duplicating their width result.
