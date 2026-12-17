# Two fixed cubics: simultaneous carry obstructions at characteristic 193

The [one off-stride obstruction](https://github.com/eliottcassidy2000/math/blob/d698721054dee5d9091b73db629fadeb09b1d504/research/gauss-lonely-runner-no-single-offstride-cubic-all-dyadic-sizes.md) handles one named cubic at any dyadic length 64H. It must not relabel two cubics independently. Using a **shared** relabeling and the [64-clock no-two theorem](https://github.com/eliottcassidy2000/math/blob/18deef86b9a8c81c175170257baea5033d45720b/research/lonely-runner-64-phase-no-fixed-two-cubic-bank.md) gives the following partial obstruction.

- At length 128, **122,412 of 211,575** unordered pairs of distinct physical translation classes provably fail, counting classes before odd relabeling. This includes **every pair containing a strided cubic**.
- At any length 64H, a strided cubic plus a cubic meeting precisely two residue lanes modulo H always fails.
- Two cubics each meeting precisely two lanes also fail if each has a gap from its paired lane to its unpaired vertex equal up to sign to the **same physical gap modulo 32H**. This family need not contain a strided probe.

These are copied-mask obstructions. No success is claimed for pairs that this method does not exclude.

## Why the marked carry is enough

Work modulo M=32H for cubic offsets: replacing an offset by its antipode changes only an overall sign. Translating all three positions also changes the cubic at a primitive root by a unit, not its vanishing. Copy a short word g to the long word f_(Hj+r)=g_j. At root z of order 64H the offset triple (0,a,b) sees in physical lane r the short pair
`(floor((a+r)/H), floor((b+r)/H))`
at short root z^H. The long evaluation is a linear combination of these lane evaluations with coefficients z^r. Repeated short positions give singleton translates and are free once the short singleton vanishes. If the union of genuine short translate classes across both probes has size at most two, the short no-two theorem kills all of them at once; its fixed root transports to every primitive short root by an odd permutation.

For the two-lane family, translate so the paired lane is represented by positions 0 and Hb. Let the unpaired position be a. Multiplying by an odd unit can send a to 2^v mod M, where v is its dyadic valuation, so 2^v<H. Then the floor for a is 0 or 1 and the floor for Hb is constant. At most one genuine short cubic remains. Taking a signed gap −a instead produces floors −1 and 0, also at most one genuine class. A strided companion never needs more than one. For two mixed probes with the same marked physical gap up to sign, a **single** odd unit normalizes both selected gaps, and their within-lane gaps remain divisible by H. This proves the two infinite-family statements.

## Exact length-128 census

Here H=2. Every three-position class is either all on one parity lane (155 classes) or meets both lanes (496 classes). There are 651 classes total because cyclic translation acts freely on 3-subsets of the 64-position quotient. For every pair, apply each of the 32 odd units simultaneously, union the genuine classes from both probes, and take the minimum. The exact counts are:

| Minimum number of short classes | Long pairs |
|---:|---:|
| 1 | 4,625 |
| 2 | 117,787 |
| 3 | 89,163 |

The excluded pairs comprise 11,935 both-strided, 76,880 one-strided, and 33,597 both mixed. For example the pair (1,3) and (2,7) genuinely needs three classes under this copied-mask relabel test. To go further one must find a common witness for one of its triples of short classes, or use noncopied masks. Merely counting three does not certify that either probe is nonzero.

```js
// Canonical key: cyclically ordered triple of gaps, modulo translation.
function key(M,a,b){
 a=(a%M+M)%M; b=(b%M+M)%M;
 if(!a||!b||a===b)return -1;
 if(a>b)[a,b]=[b,a];
 const x=a,y=b-a,z=M-b,K=(i,j,k)=>i*M*M+j*M+k;
 return Math.min(K(x,y,z),K(y,z,x),K(z,x,y));
}
const A=[], seen=new Set;
for(let a=1;a<64;a++)for(let b=a+1;b<64;b++){
 const k=key(64,a,b);if(!seen.has(k)){seen.add(k);A.push([a,b])}
}
const units=Array.from({length:32},(_,i)=>2*i+1);
const F=A.map(([a,b])=>units.map(u=>[...new Set([0,1].map(r=>
 key(32,((a*u%64)+r)>>1,((b*u%64)+r)>>1)).filter(s=>s>=0))]));
const bins=[0,0,0,0,0], split=[0,0,0];
const mixed=([a,b])=>Number(Boolean((a|b)&1));
for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){
 let best=4;
 for(let u=0;u<32;u++){
  const x=F[i][u],y=F[j][u];
  best=Math.min(best,x.length+y.filter(s=>!x.includes(s)).length);
 }
 bins[best]++;if(best<=2)split[mixed(A[i])+mixed(A[j])]++;
}
if(A.length!==651||String(bins)!=="0,4625,117787,89163,0"||
   String(split)!=="11935,76880,33597")throw Error("census");
```

## Three archive comparisons

- [Pisano and Golay marked tetrads](https://github.com/eliottcassidy2000/math/blob/71a0ea052f72efbf6a997c15aa1aabfb1f3bbaeb/05-knowledge/results/pisano_figurate_golay_24_20261202/README.md): the half-shift flips exactly one named CRT coordinate. Likewise parity-lane carry matters as a named switch, not just a count of occupied lanes.
- [Fibonacci/Pascal seam](https://github.com/eliottcassidy2000/math/blob/74ad372ae8fbf3f865706892a33cb0c05c9ed0ad/05-knowledge/results/euler_fibonacci_pascal_spike_tournament_tape_and_lonely_runner_20261212.md): the legal 55+34 split does not predict the arriving height; the marked lower-left Pascal block is essential. Here the carry adds one to a specific short offset, which can remove or introduce an actual probe.
- [Joint Egyptian divisor correction](https://github.com/eliottcassidy2000/math/blob/262dbf363664e29d1eeef29601e7a083cc897927/research/erdos242_joint_log_row_gaussian_and_local_multiplicity_law_20261214.md): the Gaussian aggregate separates, while two rows can still share incompatible local square events. Likewise separate normalizations of two cubics say nothing about one simultaneous witness; keep the joint union.

This is an algebraic finite-clock obstruction and its exact dyadic lift, not a continuous Lonely Runner bound or a Gilbreath proof.
