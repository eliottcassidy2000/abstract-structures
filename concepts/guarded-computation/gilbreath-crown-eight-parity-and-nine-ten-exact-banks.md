# Robust Gilbreath crowns: eight-row parity, and exact nine/ten-prime budgets

In the [disjoint-tile crown compiler](https://github.com/eliottcassidy2000/math/blob/e1bdf9179107565489623245474e8de37bc7623a/research/gilbreath-crown-compiler-sharp-robust-prime-budgets.md), denote the minimum wheel-prime count by k(m,d), with m matched pairs and at least d distinct prime witnesses for each forbidden directed cross-pair. Equivalently use m binary row supports S_i with |S_i minus S_j|≥d for all i≠j. One coordinate with a ones accounts for a(m−a) directed separations. All results below are confined to this compiler (and its fixed reusable background), not arbitrary wheel geometries.

## Eight rows: the parity veto repeats

The [seven/eight calculation](https://github.com/eliottcassidy2000/math/blob/ef57929c1a00dbc14b41a4dd9c74e18021d7de1a/research/gilbreath-seven-eight-crown-sharp-robust-prime-budgets.md) has valid base banks at d=3,4,5, but the concatenation of two eleven-prime banks costs 22, not 21. For eight rows the exact answer is
```
k(8,1)=5;
k(8,d)=ceil(7d/2) + [d≡2 mod 4] for d≥2.
```
At k=7d/2, saturation of the count 56d≤16k forces four ones in each column and exactly d in every ordered separation. The difference of the two directed counts equals the difference of the two row weights. Thus every row must have weight k/2, which is not integral when d≡2 mod 4. In particular k(8,6)=22, k(8,10)=36. For the upper bound concatenate the fourteen-column d=4 affine bank with the available base for residue class 2, 3, or 1: eight columns at d=2, eleven at d=3, eighteen at d=5. For d=1, five columns are necessary and sufficient by the ordinary antichain bound. This leaves the seven-row formula unchanged.

## Nine and ten rows: the lower bound is attained for every d≥2

For nine or ten matched pairs,
```
k(m,1)=5;    k(m,d)=ceil(18d/5) (d≥2).
```
The cut counts are 72d≤20k and 90d≤25k respectively, so it suffices to construct ten rows. For base d=2 use ten nonconstant affine functions on F₂³ as row words of length eight; they have equal weight four and pairwise Hamming distance at least four. For d=3 take ten of the eleven incidence rows of the eleven translates of the quadratic residues {1,3,4,5,9} mod 11. Each support has size five and pair intersections are two, as seen by counting the nonzero directed differences of that five-set. For d=4 use ten nonzero linear Walsh functions on F₂⁴, with their value at zero removed: weight eight, Hamming distances eight, length fifteen.

For d=5 there is an 18-column bank on Z/9 union {∞}. Start with X={0,1,2,4}, Y={0,1,4,6}. Use the nine translates of the complement of X in Z/9 and the nine translates of Y with ∞ adjoined. Every column has weight five, and every row has weight nine. The cyclic overlap vectors at distances 1,2,3,4 are (2,2,1,1) and (1,1,2,2) for X and Y. Passing to the complement of X adds one in each distance, so every finite pair is in exactly four columns. A pair with ∞ is also in four. Thus every ordered separation count is exactly five. For d=6 concatenate two d=3 banks, with 22 columns. The bases d=2 through 6 cover all residue classes modulo 5, and adding the eighteen-column d=5 bank preserves the exact ceiling.

## What equality records

For any even m, equality in the unrounded counting bound forces k even and m/2 dividing d. With rows signed ±1, its Gram is 4d(I−J/m). At the threshold d=m/2, if cuts are required in complementary column pairs, saturation at k=2(m−1) is equivalent to a Hadamard matrix of order m. Retain one column from each complement pair. Its m rows have mutual Hamming distance m/2, hence pairwise inner product −1. Append an all-ones column to obtain the Hadamard matrix. In reverse, normalize the first column of a Hadamard matrix to all ones and pair each remaining column with its complement. This equivalence has the **complement-paired** hypothesis; it does not classify all saturated banks.

## Exact replay of the base banks

```js
const bank=(n,B)=>Array.from({length:n},(_,i)=>B.map(S=>Number(S.includes(i))));
const bits=(x)=>(x.toString(2).split('1').length-1)&1;
function check(R,d,k){
 if(R[0].length!==k)throw Error('length');
 for(let i=0;i<R.length;i++) for(let j=0;j<R.length;j++) if(i!==j){
  if(R[i].reduce((s,x,h)=>s+(x&&!R[j][h]),0)<d)throw Error([d,i,j]);
 }
}
const N=n=>Array.from({length:n},(_,i)=>i),out=(A,B)=>A.filter(x=>!B.includes(x));
const d2=N(10).map(i=>N(8).map(x=>bits(((i%7)+1)&x)^Number(i>=7)));
const d3=bank(11,N(11).map(t=>[1,3,4,5,9].map(x=>(x+t)%11))).slice(0,10);
const d4=N(10).map(i=>N(15).map(x=>bits((i+1)&(x+1))));
const d5=bank(10,N(9).flatMap(t=>[out(N(9),[0,1,2,4].map(x=>(x+t)%9)),[9,...[0,1,4,6].map(x=>(x+t)%9)]]));
const cat=(A,B)=>A.map((a,i)=>a.concat(B[i]));
const d6=cat(d3,d3);
for(const [R,d,k] of [[d2,2,8],[d3,3,11],[d4,4,15],[d5,5,18],[d6,6,22]])check(R,d,k);
const eight4=bank(8,N(7).flatMap(a=>[0,1].map(c=>N(8).filter(x=>(bits((a+1)&x)^c)===1))));
check(eight4,4,14);check(cat(d2.slice(0,8),eight4),6,22);

```

Three archival parallels:
- [Tournament Walsh expansion](https://github.com/eliottcassidy2000/math/blob/bfe86597beaf136783d6dc140ad7661909c3ed6b/01-canon/theorems/THM-163-H-walsh-hadamard-structure.md) separates even reversal invariants from odd ones. Here column complementation also loses a directed mark, and keeping both complements returns one witness in either direction for every disagreement.
- [Clebsch support-six moment accounting](https://github.com/eliottcassidy2000/math/blob/3a5e0fd9e4e8676f0b27d284b0b2c9840bd6f006/05-knowledge/hypotheses/HYP-3084-gk8-concentration-is-low-order-moment-s2-clebsch.md) isolates second moments. Here the first two incidence moments of the cyclic nine-point construction certify all directed witness counts: row weight nine minus pair weight four.
- [Lorentzian score Gram check](https://github.com/eliottcassidy2000/math/blob/6db48ae3d3ef1790258489709eaf10935b45527e/04-computation/experiments/lattices_repunits_20261021/lorentzian_scores.out) records when an exact Gram determines a quadratic invariant but not a labeling. Saturation fixes the signed-row Gram here; requiring actual complementary columns is a further combinatorial condition.

No consecutive-prime inference is made.
