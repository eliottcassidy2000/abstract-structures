# Weighted minimal erasure circuits in a Pascal read bank

Start with [Hardy's colored-rate comparison](https://github.com/eliottcassidy2000/math/blob/7083450d015e4a89f7b867df25fc9777af0e47d7/research/gilbreath-colored-erasure-optimal-uniform-rate.md), the [arbitrary marked deficit model](https://github.com/eliottcassidy2000/each-problem/blob/52c816601c7366fa274f7bc854a8e29249e839c7/gilbreath/arbitrary-deficit-erasure-rank-recursion.md), and [Hadamard's first four-column correction](https://github.com/eliottcassidy2000/math/blob/32827e6489efb9535cc50f9097938c49ee80d4b6/research/gilbreath-moving-erasure-seam-first-four-column-correction.md). Euler independently gave the recursive unweighted circuit classification. Here the weights remain attached to physical columns through every quotient, giving both a weighted circuit polynomial and a linear-time cheapest damaging set.

Take the marked columns z^j mod (1+z)^h for j=0,...,J−1, where J is the least power of two ≥h>0. A circuit means a minimal dependent set of distinct physical columns, not merely the support of some relation. Attach a weight w_j. Define C_h(q;w)=Σ_circuit q^|circuit| ∏_(j in circuit) w_j. When h=J there are no circuits: reducing monomials of degree <J by a degree-J polynomial preserves independence.

Otherwise set H=J/2, r=h−H, and K=next power of two ≥r. In any dependence, reducing to degree <H modulo (1+z)^H=1+z^H forces every opposite pair {j,j+H} to be either full or empty, since the H lower columns are a basis. A full pair is (1+z)^H z^j; removing the factor gives the mark z^j mod (1+z)^r. These short marks depend exactly on j mod K, with different residues giving distinct nonzero columns. A minimal relation there either consists of two physical copies of one mark, or selects one physical copy of each mark from a simple circuit.

Put A_j=w_j w_(j+H) for 0≤j<H, B_s=Σ_(j≡s mod K) A_j. The exact weighted recurrence is

    C_h(q;w) = q^4 Σ_s Σ_(i<j; i,j≡s mod K) A_i A_j + C_r(q²;B).

The grouped pair coefficient costs linear time using a running sum. All clock sizes decrease by at least half. Thus the total work is linear in J for maintaining the sparse polynomial (up to representation of the coefficients). This proves all positive circuit cardinalities are powers of two. It gives the first four-column count from Hadamard when w_j=1. Setting w_j to independent erasure probabilities makes the coefficient of q^d the expected number of erased circuits of size d. Under independent colored Poissons *conditioned on no duplicated label* take w_j=λ_j/(1+λ_j). This polynomial is **not** the failure probability; overlapping circuits can both be erased.

## Exact cheapest erasure, not just fewest erasures

For nonnegative read costs instead set A_j=c_j+c_(j+H). In each residue group, the repeated-mark circuit costs the two smallest A_j values in that group, summed (infinity for fewer than two). The recursive simple circuit uses the cheapest A_j from each group, then adds the selected costs. Take the minimum of these two possibilities. Backtracking returns a physical erasure set; this is again linear time, with no reliance on rowwise independent choices of a witness. It differs from choosing a bank beforehand or computing a probability law.

Example: h=11, J=16. The unweighted polynomial is 4q^4+16q^8. Give cost one to j=0,1,2,3 and j=8,9,10,11, and cost ten to every other label. The cheapest circuit is the eight cheap labels, costing eight. Any four-label circuit must take one cheap opposite pair and one expensive opposite pair in the same residue class mod four, costing 22. A minimal-cardinality failure is therefore almost three times as expensive as the optimal one.

Checked by enumerating all distinct column subsets on clocks up to 16, comparing 83 minimal supports with the recursion under both all-one and unequal product weights. This is a known-binary-carry read model, not an acquisition method for actual prime carries.

## Three archive checks

- [Zeckendorf tournament ribbon](https://github.com/eliottcassidy2000/math/blob/3b25d804b0185228df3ad104b83ac7c35c57e5d9/05-knowledge/results/zeckendorf_aliquot_permutohedron7_20261130/README.md): with positive spacers the count factors by seam, but a zero spacer deletes a specific forbidden run. Here a parallel-copy group supplies an additional local term not present in the simple matroid.
- [Tribonacci zero corridor](https://github.com/eliottcassidy2000/math/blob/f17a0f8bb99c7f4518b4e7609ddcb7ac9a5522f0/05-knowledge/results/session337_rooted_line_surfaces_20261114/ZERO_CORRIDOR.md): its marked transfer distinguishes two realizing words for target 53 even in one restricted family. Here separate physical lifts can realize the same short dependency, with different costs.
- [Seven-sector runner coupling](https://github.com/eliottcassidy2000/math/blob/328a59b4dc4608e8e4ae54f934791f238786743e/05-knowledge/results/lrc14_joint_coupling_kpswf7.out): the archived k=8 test already has rivals with greater total conductance than the maximizing consecutive set. Here replacing marked costs by their average can likewise miss the cheapest failure, though this is not a runner theorem.

## Replay

```js
function check(){
 let tested=0,table={};
 function circuits(h,w){
 const J=w.length;if(h===J)return {};
 const H=J/2,r=h-H;let K=1;while(K<r)K*=2;
 const group=Array(K).fill(0);let c4=0;
 for(let j=0;j<H;j++){const a=w[j]*w[j+H],s=j%K;c4+=group[s]*a;group[s]+=a;}
 const res={};if(c4)res[4]=c4;const sub=circuits(r,group);
 for(const [d,v]of Object.entries(sub))res[2*d]=(res[2*d]??0)+v;
 return res;
 }
 function rank(v,h){let r=0,a=Array(h).fill(0);for(let x of v)for(let j=h-1;j>=0;j--)if(x>>j&1){if(a[j])x^=a[j];else{a[j]=x;r++;break;}}return r;}
 for(let h=1;h<=16;h++){
 let J=1;while(J<h)J*=2;
 let col=[1];for(let j=1;j<J;j++)col[j]=(col[j-1]^(col[j-1]<<1))&((1<<h)-1);
 const ws=[Array(J).fill(1),Array.from({length:J},(_,j)=>1+((j*j+3*j+2)%4))], hs=[{},{}];
 for(let s=1;s<(1<<J);s++){let v=col.filter((_,j)=>s>>j&1);if(v.reduce((a,b)=>a^b,0)!==0)continue;
 if(rank(v,h)!==v.length-1)continue;
 for(let c=0;c<2;c++){let w=1;for(let j=0;j<J;j++)if(s>>j&1)w*=ws[c][j];hs[c][v.length]=(hs[c][v.length]??0)+w;}tested++;}
 for(let c=0;c<2;c++)if(JSON.stringify(hs[c])!==JSON.stringify(circuits(h,ws[c])))throw Error(JSON.stringify({h,c,hs:hs[c],f:circuits(h,ws[c])}));
 table[h]=hs[0];
 }
 return {tested,table};
}
console.log(check());
```
