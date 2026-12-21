# A shifted Pascal bank corrects one lie and one erasure on every even dyadic fibre

This extends the [optimal one-error dyadic bank](https://github.com/eliottcassidy2000/math/blob/c64c8627208edc2d63227584abad0aafa8cf9ff6/research/hadamard-gilbreath-optimal-dyadic-phase-address-bank.md), and the [exact four-phase mixed-fault result](https://github.com/eliottcassidy2000/abstract-structures/blob/04ff3a21e174462dc86b5f3395167149547902da/concepts/marked-path-jet-comparison/gilbreath-two-row-one-lie-one-erasure-seven-eight.md).

Let h=2^k, k>=2. Take a full affine even-parity h-phase fibre with at least h base cells, at depth d. The optimal number of distinct physical reads to correct one erroneous report and one announced erasure is **h+k+1**. The fixed bank below attains it; the lower bound allows arbitrary adaptive binary queries. For [Weil's 128 actual-prime lanes](https://github.com/eliottcassidy2000/math/blob/cb39126bca1bf0be1dcb9aeedceac253ba51eecc/research/weil-gilbreath-depth25-full-chord-fibre-and-optimal-prefixes.md) this means twelve reports.

Read the first h cells of depth d. Put t_j=h−1−2^j, and use these k+1 additional cells, writing (relative depth, position):
```
(t_{k-1},0), (t_0,0), (t_j,2^{j-1}) for 1<=j<k.
```
Each is available inside the first h base cells because t_j+2^{j-1}<=h−1. For h=8,d=25 the extra cells are (28,0), (31,0), (30,1), (28,2) in absolute depths.

**Proof.** Let b_j(x) be phase x's jth binary digit. Lucas's rule says the support of (t_j,i) consists of the phases with b_j(x−i)=0, interpreted cyclically. Ignore the complements in the address columns for the argument, since they change neither mutual distances nor constancy of address parity. Subtracting 2^{j−1} changes bit j exactly on a borrow from bit j−1:
```
b_j(x−2^{j−1}) = b_j(x) XOR (1 XOR b_{j−1}(x)).
```
The k+1 check columns XOR to a constant by telescoping. The address is injective: knowing b_0, then using each shifted column in increasing j, determines all higher bits. Thus any pair of phases has address distance at least two. A weight-two change already affects two base reads, so it has distance at least four after the checks. Any heavier nonzero even change has at least four base differences. Distance four corrects a lie plus an erasure. Affine offsets cancel from pairwise differences.

**Lower bound.** Erase the first report. If the total budget were at most h+k, the remaining h+k−1 adaptive binary reports would have to distinguish 2^(h−1) words despite one wrong report. Each word needs h+k distinct transcripts, more than the 2^k per candidate allowed by the binary transcript count. This applies to padded decision trees and does not require linear probes.

**Depth 31 is sharp for a twelve-report fixed bank retaining all eight base phases.** Its four extra phase checks must give eight addresses at pairwise distance at least two. Such a maximum independent set in the four-cube is a parity class: by regularity its complement is also independent, so connectedness forces the two colour classes. Each check is therefore balanced and the XOR of the four checks is constant on phase positions. Through relative depth five, balanced Pascal masks come only from t=3 or t=5; their translated supports have, respectively, two or four transitions around the eight phases. Comparing opposite phases, the number of t=3 masks must be even, and at least two to distinguish opposite phases. Hence there are at most twelve transitions summed over the four checks. But eight distinct equal-parity addresses require at least two transitions at each cyclic phase step, sixteen total. This depth lower bound is for banks that keep all eight base positions, not arbitrary fixed banks omitting some of them.

```js
const probe=(k)=>{const h=2**k;let Q=[[h-1-2**(k-1),0],[h-2,0]];for(let j=1;j<k;j++)Q.push([h-1-2**j,2**(j-1)]);const u=Array.from({length:h},(_,x)=>Q.reduce((c,[t,i],j)=>c|((((x-i+h)%h&t)=== (x-i+h)%h)?1<<j:0),0));let min=99;for(let i=0;i<h;i++)for(let j=i+1;j<h;j++) min=Math.min(min,(u[i]^u[j]).toString(2).replace(/0/g,"").length);return {Q,u,min}};
for(let k=2;k<=8;k++)if(probe(k).min!==2)throw Error(k);
```

This is a parity certificate for an already-realized finite fibre; it does not certify absolute row heights or resolve the wall.

## Archive links

- [April: bipartite independence complexes in a tournament homology link](https://github.com/eliottcassidy2000/math/blob/3ab225f2b051f55b41ed389088c20fb6ae5b6cd7/01-canon/theorems/THM-290-beta1-beta3-seesaw-proof.md)
- [July: finite Gröbner tests on bounded moment patterns](https://github.com/eliottcassidy2000/math/blob/5cdee166bfad1d2f5ba3dd43d6fa9c01e3214c1d/01-canon/theorems/THM-1740-gmc2-on-bounded-charge-and-degree-is-a-finite-grobner-test.md)
- [November: converse fibres and the audit of first Hamilton-count creators](https://github.com/eliottcassidy2000/math/blob/cd8761ba12855d61038424b0c692783c0b098ba0/01-canon/theorems/THM-4922-first-creators-of-hamiltonian-path-counts-converse-fibers-endpoint-genealogy.md)
