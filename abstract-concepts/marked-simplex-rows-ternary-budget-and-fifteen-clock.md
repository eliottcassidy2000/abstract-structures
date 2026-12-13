# Keep the marks: fifteen-site motion and a sharp mixed-simplex gate

**Read first.** The [Petersen torsion atlas](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/petersen_torsion_ogg_prime_roles_20261208/README.md) names Petersen edges as pairs of the six geometric 5-torsion directions; five bypass classes have three marks each. The [Berggren–Platonic atlas](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/three_to_five_duality_berggren_platonic_petersen_faces_20261208.md) handles a different 2+1+2 duality fold, and [carry axes](https://github.com/eliottcassidy2000/math/blob/4bc940cf989e677dad6a0f71942af9b70dc98052/05-knowledge/results/carry_prime_axes_simplex_polygonal_local_global_pollock_20261208.md) gives one-rank carry gates and two-slot local results. Do not combine counts without keeping their operators.

## A motion on fifteen marks has a determinant cost

Identify the fifteen nonzero vectors of F₄² with F₁₆×, and multiply by a primitive generator α. This is a 15-cycle; multiplication by α⁵ is the fifth step and gives five scalar triangles on the F₄-lines. Fix the alternating determinant form used in the [physical Petersen dictionary](https://github.com/eliottcassidy2000/math/commit/c0ba62490742b48a665217b8a39834ff1373f73e). The determinant of multiplication by α as an F₄-linear operator is the norm α⁵, an element of order three. For a step k not divisible by five, det(1,αᵏ) is nonzero. Therefore
```
det(αⁱ, αⁱ⁺ᵏ) = (α⁵)ⁱ det(1,αᵏ)
```
takes each of the three nonzero values exactly five times. Thus any generator-step 15-cycle retains exactly five physical determinant-one edges. The other ten are present only if the detector is allowed to switch determinant colors. At k=5 all determinants vanish and the marked scalar triangles, not the physical Petersen edges, are read. The *physical* lift of a fixed pentagon instead has cycles 5+10. Same vertex carrier, different mark and motion. In particular neither the Ogg prime labels nor a rational torsion partition is automatically invariant under a proposed fifteen-step operator.

## Five simplex dimensions on the same rows: six are necessary at modulus 36

At dimension list D=(2,3,6,18,36), put B(n)=(binom(n,d)) indexed by d in D; use the **same** top index n for all five entries. An unmarked choice of independent index at each dimension is a different problem. Allow zero rows (n=0), so “at most” and “exactly with padding” coincide.

Exact shortest-row census on the entire target module:

| Value modulus | Distinct one-row views | Max of minimum row counts | One hardest target, in order D |
|---:|---:|---:|---|
| 2 | 14 | 2 | (1,1,0,1,1) |
| 3 | 36 | 4 | (2,0,2,2,1) |
| 4 | 66 | 4 | (0,1,2,3,1) |
| 8 | 178 | 4 | (0,6,7,3,7) |
| 9 | 168 | 6 | (2,5,0,0,2) |

The mod-3 obstruction is visible without search. Write the low four trits of n as a,b,c,d. By Lucas the row is
```
([a=2], b, [b=2], [c=2], c*d) in F₃⁵.
```
In at most three rows, a target with rank-six output 2 forces exactly two b=2; the rank-three output can then be 1 or 2, but not 0. With four rows choose the count of b=2 to be the prescribed rank-six target (0, 1 or 2); at least two remaining b∈{0,1} yield any rank-three total. Choose a and c independently for the other indicator totals, making at least one c nonzero (use a spare c=1 if needed), and set the corresponding d to reach any rank-36 total. The sharp height-free mod-9 claim is finite-exact by the replay below.

Both mod 4 and mod 9 can be lifted into the **same six rows** using the Chinese remainder theorem on their top indices. Thus six rows are sharp at modulus 36, and also at modulus 72 (combine mod 8 with mod 9). To prove the finite scans cover every possible input, Vandermonde gives period p^(s+floor(log_p 36)) modulo p^s: for every 1≤j≤36, the binomial coefficient of the shift has valuation s+floor(log_p 36)−v_p(j)≥s. The relevant input periods for modulus 36 are 128 and 243 and combine to 31,104, unlike the 36-state Sierpiński exponent cover. In fact the common input period 31,104 is minimal: for rank 36, shifting by 64 modulo 4 or by 81 modulo 9 leaves a single first-order Vandermonde term at j=32 or j=27, exposed by n=4 or n=9 respectively.

The same no-carry mechanism gives a separate positive result for the pure ternary dimensions **3,9,27**. More generally for D=p^k and any a in [0,D), the map t↦binom(a+Dt,D) is a bijective p-adic isometry on each such fixed low-digit branch. For a shift Dp^s, only j=D contributes mod p^(s+1) in Vandermonde, and binom(Dp^s,D)/p^s≡1 mod p by Lucas on binom(Dp^s−1,D−1). Thus a single higher input digit acts by the same leading unit on the new output digit. This is a digit-by-digit local selector, **not** bounded positive integer representation. At p=2 the Lucas support of a binomial coefficient is exactly the Pascal/Sierpiński triangle: an entire marked lower-digit pattern is accepted iff no addition carry is required. This Pascal rule (additive Rule 90) is not Rule 30 or the seven-prime covering test for 78,557.

## Replay for the mixed rows

```js
const D=[2,3,6,18,36];
function count(m,P) {
 const pack=v=>v.reduceRight((t,b)=>t*m+b,0);
 const unpack=n=>D.map(()=>{let b=n%m;n=(n-b)/m;return b;});
 const vals=new Set, row=Array(37).fill(0);row[0]=1;
 for(let n=0;n<P;n++){
  vals.add(pack(D.map(d=>row[d])));
  for(let j=36;j;j--)row[j]=(row[j]+row[j-1])%m;
 }
 const V=[...vals].filter(Boolean).map(unpack);
 const seen=new Int8Array(m**5),Q=[0],layers=[1];seen[0]=1;let last=0;
 for(const x of Q){
  const b=unpack(x),k=seen[x];
  for(const v of V){
   const y=pack(v.map((s,j)=>(s+b[j])%m));
   if(!seen[y]){seen[y]=k+1;Q.push(y);layers[k]=(layers[k]??0)+1;last=y;}
  }
 }
 if(Q.length!==m**5)throw Error("uncovered vector");
 return [m,vals.size,layers,unpack(last)];
}
for(const x of [[2,64],[3,81],[4,128],[8,256],[9,243]])console.log(count(...x));
```

## Boundaries of the larger analogy

The curvature test for three regular Euclidean tilings versus five Platonic solids is distinct from the Moore diameter-two identity (degree two gives C₅, degree three gives Petersen) and from the orientation quotient of the eight four-vertex tournament tilings (before converse: 1,1,1,5; after merging the two nonself-converse classes: 1,2,5). The [archived Fermat-to-Berggren proof](https://github.com/eliottcassidy2000/math/blob/4bc940cf989e677dad6a0f71942af9b70dc98052/05-knowledge/results/fermat_bott_simplex_pollock_20261209.md) shows the sixth candidate F₅ is composite and reads compositeness as multiple primitive addresses; it does not exclude a sixth Fermat prime at some later index. Nor do the local simplex budgets prove Pollock's conjecture or certify 78,557 globally least. Those bounded arithmetic problems are the next layer, not deductions from the geometry.
