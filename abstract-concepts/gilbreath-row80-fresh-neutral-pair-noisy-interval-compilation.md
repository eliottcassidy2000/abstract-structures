# Simulate a noisy interval reread with two fresh anchored bits

At row 80 on the linked 262,144-half-gap fixture with full odd-prime wheel through 47, **40 distinct adaptive intervals suffice for two wrong replies**, improving the [49-attempt fresh-chord bound](https://github.com/eliottcassidy2000/abstract-structures/blob/f6088cf9e90a36d5e78cab24556782669211d716/abstract-concepts/gilbreath-row80-circulant-fresh-chord-many-lies.md). The sharp lower bound is at least 38, by the reread-allowed lower bound. More generally **14t+12+2e** distinct intervals suffice for 1≤t≤22 lies and e announced erasures provided t+e≤220034. For one lie with no erasures the separate 25-attempt construction is better. These are upper bounds for distinct intervals.

Keep the 24 marks of [Hadamard's signed bank](https://github.com/eliottcassidy2000/math/blob/7f078d3213ff4dd48ccf6ddcd28f44a08fc9b94e/research/hadamard-gilbreath-row80-fixed-interval-mixed-fault-circulants.md), and use [Lagrange’s sharp logical protocol with rereads](https://github.com/eliottcassidy2000/math/blob/09cdd38bb4acd3065e28b3d2539cb72a34dda557/research/lagrange-gilbreath-row80-sharp-adaptive-all-lies-rereads.md). For t≤22 its initial degree-(t+1) bank is simple, with 12(t+1) distinct intervals; there are at most t additional successful logical queries.

To obtain a second answer to an already attempted interval between marked cuts u and v, query each mark against a fresh forced-neutral cut, not necessarily the same neutral cut. These two bits ask whether the corresponding mark moves at all. Disagreement of the original interval is their XOR for equal-sign marks and their OR for opposite-sign marks. Indeed the signed displacements in two-half-gap units are either zero or their one prescribed sign, and their difference is zero modulo 3 exactly when both are zero or both are equal. This compiles every logical reread using two unused physical intervals.

An erased original bank edge is also replaced by the two anchored bits. On an erased anchored bit, change only its neutral endpoint. Never reuse a physical edge and never share an input bit among logical outputs. A wrong logical bit can arise only from a wrong physical bit. Therefore at most t logical bits are wrong, including when both constituent bits lie, and no logical erasure survives. If s out of the e erasures happen in original bank edges, physical cost is at most 12(t+1)+2(t+s)+(e−s)≤14t+12+2e. For any one marked cut there are at most t+s successful anchored checks plus at most e−s erased ones, so t+e available anchors suffice.

## Forced-anchor census

The [wheel frontier source](https://github.com/eliottcassidy2000/math/blob/be221769285ec7f445a5470a6841f49720cf63b9/research/heraclitus-gilbreath-wheel47-exact-binary-deadline-distribution.md) constructs the coarse array low. The following forward scan proves 220058 cuts forced without inspecting a future gap or the terminal prime. For the upper bound discard all 24 marked cuts whether forced or not. No actual gap report is needed to use a forced residue.
```js
const Q=[3,5,7,11,13,17,19,23,29,31,37,41,43,47];
let cur=[3], anchor=[0], maxWidth=1;
for(const [i,l] of low.entries()){
 const next=new Set();
 for(const x of cur) for(const h of (l<3?[l]:[l,l+2])){
  const z=x+2*h;
  if(Q.every(q=>z===q||z%q)) next.add(z);
 }
 cur=[...next];
 if(cur.length===1) anchor.push(i+1);
 maxWidth=Math.max(maxWidth,cur.length);
}
if(anchor.length!==220058||maxWidth!==4) throw Error("anchor census");
```

Archive comparisons: [Boolean-square refiner](https://github.com/eliottcassidy2000/math/commit/81086220d686f85da5a0ab3cf261abf905b72249) separates the physical state constraints from the Boolean readout; [balanced Collatz carry swaps](https://github.com/eliottcassidy2000/math/commit/cf47d8595837f9cac21c6f95ce05f09ea11e3d80) retain the local move that determines the change; [signed seam carrying](https://github.com/eliottcassidy2000/math/commit/083b0ce216d499beb810b77da33ff90879a949e4) separates the large projected quantity from the local remainder needed for decoding. Neither the finite strategy nor the anchor count proves infinite Gilbreath.
