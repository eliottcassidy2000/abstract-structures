# Width-52 Rule 90: four and five XOR sidecars, exactly

The phase is time mod 36 in the late width-52 impulse orbit. Each physical site can be reported at most once; each sidecar is one direct XOR of sites in the true snapshot. Any one report, including an XOR, may lie. This extends [the one-to-three result](https://github.com/eliottcassidy2000/math/blob/7b79ce55f6d7c294f42a7cd88bf50dcbf3b87833/research/littlewood-rule90-width52-xor-sidecar-one-lie.md) in precisely its model.

The exact report totals for **four** and **five** direct XOR reads are **30** and **25**. In the five-XOR optimum five logical positions have *no* physical copy read, although their signals still enter the sidecar. Neither value concerns recovery of the full snapshot or the currently active divisor marks without the phase.

## Lower bound: disjoint balls, including omitted positions

There are 12 logical even mirror pairs and 13 logical odd pairs. Let m_i be the number of physical reads at pair i, and c_i be its h-bit column in the sidecar. A difference with support J has report distance sum m_i + wt(XOR of c_i over J). The available even singleton, even pair and odd pair differences of distinct phases are as in the linked proof. Each forces distance ≥3.

In either bank let z be the number of positions with m_i=0. Their columns are distance ≥3 apart, so their closed Hamming balls of radius 1 are disjoint. A position with m_i=1 must use a column outside all those balls; moreover single-copy columns are distinct. In the even bank every zero-copy column has weight ≥3 by the singleton requirement, hence each entire ball lies among the E=2^h−1−h columns of weight ≥2. These are also the only allowed single-copy columns. In the odd bank take E=2^h. Consequently there are exactly E−(h+1)z candidate singleton columns prior to cross-bank checks, and the number of physical reads in that bank is at least

    n−z + max(0, n−z−[E−(h+1)z]),     0≤z≤floor(E/(h+1)).

For h=4 the bound gives minima 13 and 13, so 30 reports after adding the sidecars. For h=5 the minima are 10 and 10, giving 25. This general bound for larger h need not be tight; it does not contain mixed even–odd constraints.

## Constructions and replay

At h=4, put one physical copy on eleven even pairs with the eleven columns of weight ≥2, and double the twelfth with any nonzero column. Put one physical copy on all odd pairs with any thirteen distinct columns. A mixed difference contains at least one even and two odd logical positions and thus pays at least three physical reads. Within each shore, singleton and pair inequalities cover all possible obstructions.

At h=5, the following ordered list of [m_i,c_i] attains 25. Sites are ordered 4,8,…,24; 2,6,…,22; 1,3,…,25, with the mirror copy at 52−i. For each c_i use the first representative in every XOR specified by a set bit, even at an omitted physical coordinate.

    [[1,24],[0,21],[1,6],[1,7],[1,15],[1,18],[1,28],[1,30],[1,13],[0,27],[1,10],[1,22],[0,18],[1,30],[1,7],[1,6],[1,10],[1,11],[1,0],[1,15],[0,12],[1,5],[1,21],[0,25],[1,23]]

The mixed check matters for this witness: omitting signals invalidates the argument that three logical nonzeros automatically pay for three reports. This stand-alone replay verifies all distinct-phase pairs and does not search for or assume the witness.

```js
const m=[[1,24],[0,21],[1,6],[1,7],[1,15],[1,18],[1,28],[1,30],[1,13],[0,27],[1,10],[1,22],[0,18],[1,30],[1,7],[1,6],[1,10],[1,11],[1,0],[1,15],[0,12],[1,5],[1,21],[0,25],[1,23]];
const sites=[...Array.from({length:6},(_,j)=>4*j+4),
             ...Array.from({length:6},(_,j)=>4*j+2),
             ...Array.from({length:13},(_,j)=>2*j+1)];
const M=(1n<<52n)-1n, rot=(a,k)=>((a<<k)|(a>>(52n-k)))&M;
let x=1n, W=[];
for(let t=0;t<254;t++){
  if(t>=2) W.push([sites.reduce((w,i,j)=>w|Number((x>>BigInt(i))&1n)<<j,0),t%36]);
  x=rot(x,1n)^rot(x,51n);
}
const pc=x=>x.toString(2).replace(/0/g,'').length;
let count=0,min=52;
for(let i=0;i<W.length;i++) for(let j=0;j<i;j++){
  if(W[i][1]===W[j][1]) continue;
  count++;
  const d=W[i][0]^W[j][0];
  let w=0,c=0;
  for(let b=0;b<25;b++) if(d>>b&1){w+=m[b][0]; c^=m[b][1];}
  min=Math.min(min,w+pc(c));
}
if(count!==30870||min!==3||m.reduce((w,[n])=>w+n,5)!==25) throw Error("sidecar");
```

## Archive controls

1. [Elliptic pair-of-pants boundary count](https://github.com/eliottcassidy2000/math/blob/98fe39706aa44fe585cdf4221a7334fabf125f61/05-knowledge/results/fermat_pair_of_pants_elliptic_roth_five_fermat_20261211.md): compatibility is a relation on all three sides. Here the two banks' lower bounds would give a false general recipe for a witness unless mixed supports are replayed.
2. [Local Hamming repair on the degree-three shell](https://github.com/eliottcassidy2000/math/blob/98fe39706aa44fe585cdf4221a7334fabf125f61/research/weil-polynomial-hamming-repair-lowest-degree-shell.md): labeled centers are part of the constraint. In the sidecar proof the packing balls are around *omitted* columns, not physical sites and not uniformly around all chosen labels.
3. [Gilbreath reset pulse](https://github.com/eliottcassidy2000/math/blob/98fe39706aa44fe585cdf4221a7334fabf125f61/research/weil-gilbreath-next-prime-reset-seam-and-pulse-wheel.md): the marked boundary retains exact information not contained in the visible Pascal support. The analogy is the missing observation, not a transfer from the 252-state cycle to a prime-gap theorem.
