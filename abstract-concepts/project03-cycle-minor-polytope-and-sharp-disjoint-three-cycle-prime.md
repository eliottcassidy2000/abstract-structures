# Cycle-minor polytope: sharper tame torsion bounds and exact smallest disjoint three-cycle fixture

**Proved in the saturated local Teichmüller model.** Extends [Euclid's sharp three-cycle threshold](https://github.com/eliottcassidy2000/absolute-shtuka/blob/94543993ef89bd6a83723ef59ac5535a24acabb1/research/euclid-project03-forest-cycle-reduction-sharp-three-cycle-torsion-threshold.md).

## Sharper minor bound by convexity instead of Euclidean norm

After a maximum-depth forest on the first two clocks, a rejected edge e defines a signed fundamental-cycle row of each residual clock. Let λ_e bound both its number of positive and negative traversals (for an ordinary simple cycle of length 2s take λ_e=s; for a ground loop take 1). The sum of positive entries and absolute sum of negative entries of any one residual-clock row are both <=λ_e, including when only some columns are retained. Thus the row lies in λ_e times the convex hull of 0, ±e_i and e_i-e_j. To see this, write it as the difference of two nonnegative vectors of l1 norm <=λ_e; each of those normalized vectors belongs to the standard simplex with 0 included.

For a k×k minor using only one remaining clock, determinant multilinearity reduces its maximum absolute value to choices of extreme rows from these polytopes. The resulting ±unit/incidence row matrix is a reduced directed edge-vertex incidence matrix (add a ground coordinate for rows with only one nonzero). Every square minor has determinant 0 or ±1: expand along a row of at most one nonzero entry, or if all rows consist of one plus and one minus their row sums vanish. Consequently
    |det C_I,J| <= product_(e in I) λ_e.
This improves the Euclidean Hadamard bound by 2^(k/2). For several residual clocks, with k_j selected columns from clock j, Laplace expansion by the column blocks yields the bound
    |det C_I,J| <= (k! / product_j k_j!) product_(e in I) λ_e.
Indeed each term is a product of single-clock minors over a partition of the selected rows among the clock blocks. If these bounds are strictly less than p for every nonzero minor, rational and residue ranks agree on every row subset, and Euclid's depth-ordered greedy deletion applies. The inequalities are sufficient, not necessary.

## Exact smallest prime in the disjoint three-cycle subclass

Specialize to q=2 regular polygon, three saturated clocks whose coset counts are (m,n,4), m,n odd coprime, m<n, and the first two shores consist of exactly three vertex-disjoint ordinary cycles with neither blind vertex used. This is deliberately the same geometric subclass as Euclid's finite fixture, not a global minimum of arbitrary three-clock torsion. Let their half-lengths be a,b,c. Then a+b+c<=m-1. If the three residual rows have a nonzero determinant divisible by p, the polytope bound and AM-GM give
    p <= abc <= ((m-1)/3)^3.
On the other hand p-1 is divisible by 8mn. Hence p>=8m(m+2)+1. The function (m-1)^3/(m(m+2)) is strictly increasing for m>1 (direct differentiation). At m=219 the cubic upper bound is below the lower bound; thus m>=221. To have p<404969 there are only the cases:
- m=221,n=223: candidate p=394265 is divisible by 5. n>=225 already exceeds the cubic bound.
- m=223,n=225: candidate p=401401 is divisible by 7. n>=227 gives p>=404969.
- m>=225: p>=8*225*227+1>404969.
Multiple positive factors of 8mn in p-1 only increase the candidates above 404969. Thus p>=404969 in the subclass.

**Attainment:** p=404969=1+8*223*227, q=2, coset counts (223,227,4), strides (908,892,50621). Three disjoint cycles of half-lengths (72,75,75) give residual signed third-shore rows
    [72,-1,0]
    [0,75,-1]
    [-31,0,75]
whose determinant is 72*75*75-31=404969 and whose first two rows' final two columns have unit determinant. Positive and negative sums are <=half-length; fill unused traversals with the blind third label. Allocate disjoint nonblind first/second labels in consecutive blocks of these lengths; the 222 and 226 labels suffice. Independent CRT addresses then realize all 444 distinct roots. Their 3-clock labels modulo p² were checked 1,332 times. Primitive root 3 has Teichmüller lift 137755469950 modulo p², and max CRT exponent modulo (p-1)/2 is 173196. At equal residual cap 2, the quotient after forest elimination has exactly one factor Z/p. The two polygon pivots are additional.

The 444 roots are also minimum for this subclass: a+b+c>=3 p^(1/3)>221 at every allowed prime, and equality at 222 is reached. This does not exclude smaller primes with cycles sharing vertices, distinct coset counts or additional clocks.

## Reproducible literal check
```js
const p=404969,n=p-1,M=n/2,m=[223,227,4],P=BigInt(p),Q=P*P;
function pow(a,b,q){a=BigInt(a);b=BigInt(b);let x=1n;while(b){if(b&1n)x=x*a%q;a=a*a%q;b>>=1n}return x}
for(let d=2;d*d<=p;d++)if(p%d===0)throw Error("prime");
for(let f of [2,223,227])if(pow(3,n/f,P)===1n)throw Error("primitive");
const z=pow(3,p,Q);if(z!==137755469950n||pow(z,n,Q)!==1n)throw Error("Teich");
const inv=(a,b)=>{for(let x=1;x<b;x++)if(a*x%b===1)return x;throw Error("CRT")};
const addr=r=>r.reduce((s,v,i)=>s+v*(M/m[i])*inv((M/m[i])%m[i],m[i]),0)%M;
let rows=[],off=0,R=[[72,-1,0],[0,75,-1],[-31,0,75]],sz=[72,75,75];
for(let i=0;i<3;i++){let s=sz[i],pos=[],neg=[];R[i].forEach((x,j)=>{for(let t=0;t<Math.abs(x);t++)(x>0?pos:neg).push(j+1)});while(pos.length<s)pos.push(0);while(neg.length<s)neg.push(0);
let check=[0,0,0];for(let j=0;j<s;j++){rows.push([off+j+1,off+j+1,pos[j]],[off+(j+1)%s+1,off+j+1,neg[j]]);if(pos[j])check[pos[j]-1]++;if(neg[j])check[neg[j]-1]--;}if(String(check)!==String(R[i]))throw Error("rows");off+=s}
let A=rows.map(addr);if(A.length!==444||new Set(A).size!==444||A.includes(0)||Math.max(...A)!==173196)throw Error("roots");
for(let i=0;i<rows.length;i++){let x=pow(z,A[i],Q);for(let j=0;j<3;j++){let h=n/m[j];if(pow(x,h,Q)!==pow(z,h*rows[i][j],Q))throw Error("label")}}
if(72*75*75-31!==p)throw Error("det");
```

## Three historical lenses
- [Ramified coset covers and exact modulus atlas](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/from-ramified-coset-covers-to-a-lift-compatible-modulus-atlas-codex-S67.md) emphasizes nonnested charts and the actual common integer lifts. Here CRT independence realizes the three signed circulations as common Teich roots; counts alone are insufficient.
- [Gaussian–Farey Pythagorean polarization](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/gaussian-farey-pythagorean-triangular-polarization-synthesis-death-star-20260808.md) identifies a normalized determinant gate versus its unscaled represented vectors. Here the relevant root cost is the named cycle length, not just a bound on individual coefficient magnitudes.
- [Trace-codifferent Plücker frontier](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/jc2-trace-codifferent-quadratic-plucker-frontier-codex-20260823.md) separates an exterior tensor from a decomposable pair and its component signs. Here determinant multilinearity over the actual signed incidence polytope, rather than a norm shadow, reveals the sharper extremal bound.

Local tame Smith computation only; no global shtuka existence claim.
