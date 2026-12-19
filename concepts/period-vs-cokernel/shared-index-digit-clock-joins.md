# Shared index digits: join local clocks before multiplying their counts

**Carrier.** A periodic read has period (m_i) and a permitted residue list (A_i\subseteq\mathbb Z/m_i). A return length is one common integer, not a separate choice for each clock.

**Mark.** For each pair retain the labeled residue modulo (d_{ij}=\gcd(m_i,m_j)). A tuple from the lists is compatible exactly when its marks agree along every edge (d_{ij}>1), by the generalized Chinese remainder theorem. Each compatible tuple represents exactly one residue on the lcm period. Periods need not be minimal.

**Move.** If the graph of edges (d_{ij}>1) is a tree, eliminate leaves. A leaf sends its histogram of allowed values modulo the parent edge label. After receiving the child histograms, a node multiplies their entries evaluated at its own residue, then sums these weights into bins for the parent edge. This gives the exact count by induction on the tree size. A disconnected forest is a product of the counts of its components. At a node with two child labels, separate histograms of its own residues generally cannot replace their *joint* histogram.

**Three-clock exact test.** In the [Chan–Pak uniform return bank](https://github.com/eliottcassidy2000/math/blob/8cd619d74e6cfc096644683d647db5fff0b468d8/research/chan-pak-uniform-return-asymmetric-37-67-square-exclusion.md), require some shore count to vanish at each of (31^2,37^2,67). Choices of shore may differ. Index from return length 2. These lists have respective sizes 31, 48, 62 and periods (331\cdot31, 469\cdot37, 1519). The only edges go from the 67 clock to the other two, with digits modulo 31 and 7. Let the two leaf messages be (a(i),b(j)). The exact count on the lcm period is
[
  \sum_{r\in A_{67}} a(r\bmod31)b(r\bmod7)=368.
]
The two one-edge sums are 52 and 436. Multiplying those and dividing by 62 would instead give (52\cdot436/62\approx365.68). Thus even *conditionally on the center clock vanishing*, the two leaf tests need not be independent. If the center read is strengthened to (67^2), the 37 edge alone has no matching residues, an exact asymmetric veto. This is not a result about producing prime path counts.

**Cycle control.** For moduli 6, 15 and 10, retain ({0,1},{0,1},{5,6}), respectively. Think of variables in ({0,1}) read modulo (2,3,5): the first two lists impose (x_2=x_3=x_5), the third imposes (x_2\ne x_5). Every pair of lists joins, but all three do not. The edge histograms even agree; one has to retain joint marks.

**Archive dictionary.** The [marked lattice's block-cut decoder](https://github.com/eliottcassidy2000/math/blob/8f3f8e5ba2f2f67e0e91f57f6aac902061a2ba18/research/erdos600_hall_articulation_scalar_messages_local_defects_20261214.md) also eliminates across a boundary, but sends a continuous scalar constraint, not a CRT counting histogram. [Integral projection at finitely many places](https://github.com/eliottcassidy2000/absolute-shtuka/blob/eff837da2f6283347ee32eef0591f6239fd9e3d6/research/common-idempotent-finite-prime-smith-lift-and-all-prime-obstruction.md) instead selects a shared row and then asks for uniform height; the finitely many clocks here impose no such height guarantee. In each case the useful question is which boundary coordinate must remain named.

```js
const seeds=[[81281,95481,190337],[82467,97335,193995],[83673,99225,197721]];
function zeros(q,L){
  const v=seeds.map(t=>t.map(x=>x%q)),start=JSON.stringify(v),z=[];
  for(let n=0;n<L;n++){
    if(v.some(([x])=>x===0))z.push(n);
    v.forEach(([x,y,t],j)=>v[j]=[y,t,(x+y+t)%q]);
  }
  if(JSON.stringify(v)!==start)throw Error("period");
  return z;
}
const n31=zeros(961,331*31),n37=zeros(1369,469*37),n67=zeros(67,1519);
function hist(A,m){let h=Array(m).fill(0);for(const n of A)h[n%m]++;return h;}
const a=hist(n31,31),b=hist(n37,7);
const result=[n31.length,n37.length,n67.length,
 n67.reduce((s,n)=>s+a[n%31],0),
 n67.reduce((s,n)=>s+b[n%7],0),
 n67.reduce((s,n)=>s+a[n%31]*b[n%7],0)];
if(result.join()!=="31,48,62,52,436,368")throw Error(result);
```
