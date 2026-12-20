# The nine-CM trace bank needs exactly thirteen lanes for one erasure

[Shannon's Sperner construction](https://github.com/eliottcassidy2000/math/blob/e4d636f169a7a5fe4aaff835e5c15c129b19931a/research/shannon-elliptic-sparse-multiquadratic-lanes-and-sperner-erasure.md) needs fourteen lanes when the original nine coordinate lanes are kept. If the bank may be redesigned, the exact global minimum is **thirteen**. The saving comes from replacing the backbone by triangle relations in a binary projective geometry. This uses the established [trace-lane spanning criterion](https://github.com/eliottcassidy2000/math/blob/38b0e6fb901e812284cfa5e653cffbfa32451989/research/riemann-elliptic-multiquadratic-lanes-and-unique-mod24-triple.md), and addresses identification from an infinite exact stream after a known erasure, not an algorithm for BSD or rational rank.

Let G be the 9×n matrix whose columns are distinct nonzero observed lanes, expressed in the nine named CM coordinates. Its row space C is a binary linear code of dimension 9; the rows c_i are the evaluation vectors of the nine CM characters. Robustness says every nonzero word of C has weight at least two, and for each i and x∈C outside {0,c_i},
     
    |support(x) outside support(c_i)| ≥ 2.
     
Indeed a nonzero linear form must remain visible after an erasure; on the i-th CM kernel the distinct nonzero restricted forms are exactly those outside the span of c_i.

## Lower bound without a backbone

Take a parity-check matrix H for C, of rank m=n−9. A zero column of H gives a weight-one word, impossible. If H had equal columns at a,b, it would give a weight-two codeword w supported there. Every c_i meeting {a,b} must equal w: otherwise w has at most one nonzero outside c_i. Some c_i does meet the pair because the lanes are nonzero. Since the c_i are a basis, exactly that one row meets either member. Consequently the two columns of G coincide, forbidden. Thus H has only distinct nonzero columns, and n≤2^(n−9)−1. For n≤12 this is impossible.

## Thirteen lanes from nine projective lines

Use thirteen distinct nonzero columns of F₂⁴ for H:
     
    1,2,4,8,3,5,6,7,9,10,11,12,13
     
where labels are binary integers. Choose the nine triples (v,a,v XOR a) for v=3,5,6,7,9,10,11,12,13 and a its least nonzero bit. Their incidence vectors are in ker H, and are independent because each relation's largest label in the displayed order is its own v. Use these as the nine named rows of G.

Each triple is the complete nonzero part of its two-dimensional subspace. The only codewords supported entirely there are zero and the triple itself. A codeword meeting its complement at exactly one position would require that outside column of H to lie in the same two-dimensional subspace, impossible. Thus the robust restricted tests hold. Every nonzero word also has weight ≥3 since H has no zero or repeated columns. The observed lane columns are distinct and nonzero, as is verified directly:
     
    347,37,134,176,1,2,12,8,16,96,64,384,256
     
Bit i is the i-th named CM character value. These thirteen classes have density 13/512. This is an exact arithmetic readout design based on the named CM basis, with no claim about finite point-count prediction.

```js
const S=[347,37,134,176,1,2,12,8,16,96,64,384,256];
function size(T){
  let A=new Set([0]);for(const t of T)for(const a of [...A])A.add(a^t);return A.size;
}
if(new Set(S).size!==13||S.includes(0))throw Error("lanes");
for(let j=0;j<S.length;j++){
 const T=S.filter((_,i)=>i!==j);
 if(size(T)!==512)throw Error("ambient");
 for(let i=0;i<9;i++)if(size(T.filter(t=>!(t>>i&1)))!==256)throw Error("kernel");
}
```
