# Periodic Gilbreath checkerboards and one shared wrong read

This combines the [span-22 checkerboard and its mod-4 read](https://github.com/eliottcassidy2000/abstract-structures/blob/948870c4bee2be3ae58046c0a98786f67cbb78dc/concepts/marked-path-jet-comparison/gilbreath-span22-checkerboard-prime-lifts.md) with [Hadamard's repeatable five-way wheel construction](https://github.com/eliottcassidy2000/math/blob/05ca401fd27120ab1e950d7941a70bcd8b0c928f/research/hadamard-gilbreath-five-way-repeatable-any-finite-wheel.md) and [Gauss's shared-fault calculation](https://github.com/eliottcassidy2000/math/blob/ea96b9e3a207614f0ccd0a07bec0e7d090379fd3/research/gauss-gilbreath-repeatable-five-way-honest-and-fault-budgets.md). All carriers here are finite-wheel, not actual prime streams.

## Carrier, exact words, and parity

Use the fixed incoming history 3435 at each checkerboard root. The union's full signed offsets are -30, -24, -16, -10, 0, 2, 6, 12, 14, 20, 26, 30, 36, 44. For the wheel W=1155 m, with m a squarefree product of primes not dividing 1155, the exact number of available all-four sites for this fixed history in one half-span-W period is
```
N(W)=3 product_{p|m}(p − |A mod p|).
```
Use odd positions 1+2h. The allowed roots modulo 1155 in h are 173, 803, 1118; the three cyclic root spacings are 630, 315, 210. Thus even after lifting, the 37-cell-wide marked packets do not overlap. Added primes contribute respectively 2,5,7,11 factors at 13,17,19,23, giving 2310 sites through 23. Every factor is positive because A is admissible.

To fill one period, use all wheel-legal positions outside the fixed packets, and select a chosen legal path inside each packet. The required cap is the largest cyclic gap of the allowed half-position residues of W: no wheel carrier can cross one of those holes at a smaller cap. The construction attains it because its outside pieces use the wheel and all packet half-gaps are at most 5; the largest gap at W=1155 is 7 and cannot decrease on a stronger wheel. The fixed history resets the input state, and every branch resets the same terminal state. Hence the N sites switch independently. There are 4^N chosen raw tapes, all with the **same fourth row modulo 2**. Their **2^N distinct exact fourth rows** each have 2^N preimages within this constructed family: at each site the exact word reads x⊕y but cannot tell x and y separately. No assertion of global fiber maximality is needed.

At W=1155 the shortest such cycle containing all three specified history-3435 sites has 219 gaps at half-gap cap 7. The three connectors have lengths 31,105,50; the packets consume 11 gaps each. For a connector, greedy advance to the furthest allowed site within cap is optimal: by induction it reaches at least as far after each step as any other legal walk to the same target. Since the packets do not overlap, the connector minima add.

## One fault over N sites

Ask only the six physical Boolean slots per site (two each for x,y,x⊕y, after normalization). At most one single answer may be false across the entire product, independently of position or type. No rereading is needed. The exact worst-case adaptive cost is **3N+2**; on honest reports **3N** reads suffice and are always necessary. A fixed bank needs **5N**.

For the upper bound, at each site read one representative of each of the three types. Even parity at every site excludes any one error; an odd parity identifies the single faulty site. At that site there are exactly three possible addresses, and the other physical copies of two types resolve them without any more errors.

For the lower bound, every honest transcript requires three distinct types at every site. Otherwise an address differing only at that site survives with at most one disagreement. Take an optimal strategy with no queries after a unique address remains. If it has an honest transcript of length at least 3N+1, change its last answer: the honest target stays viable with one disagreement, and at least one alternative just eliminated by the last honest answer stays viable on the changed answer. Thus one more read is required. Otherwise every honest transcript has length 3N with no redundant slot. Change the last answer. At the final site the queried triple has odd parity and three valid even-parity neighbors, all compatible with the preceding observations. Two further Boolean reads are necessary. Finally, in a fixed bank, two addresses can differ at a single site; hence every site needs the local distance-three minimum five, attained independently.

## Three archive transfers

- [Self-flip tournament free-bit counts](https://github.com/eliottcassidy2000/math/blob/37ca61604276281685e81c6faa0a72e85aa8d370/05-knowledge/results/sf_n8_verification.out) separate switch multiplicity from isomorphism-class counts. Here 4^N physical tapes differ from the number of exact observed words.
- [Common joint deck and residual carriers](https://github.com/eliottcassidy2000/math/blob/a6e51b3ac51ed18b908eee0d8c38eff66dd0bffd/01-canon/theorems/THM-4281-rectangle-common-joint-deck-endpoint-670-bridge.md) distinguishes a common cover from residual entry. Likewise the entire wheel envelope is common but does not enforce prime adjacency.
- [Pell scales and information retained at the limit](https://github.com/eliottcassidy2000/math/blob/b4eb117d0b8c939626a315db52812e4f0d27343d/05-knowledge/results/pell_zeta_scale_20261011.md) motivates specifying the quotient: parity kills the switch record; exact fourth-row labels retain only its XOR.

## Literal base period replay

```js
const W=1155,A=[-30,-24,-16,-10,0,2,6,12,14,20,26,30,36,44],ok=n=>[3,5,7,11].every(p=>n%p);
const roots=Array.from({length:W},(_,h)=>h).filter(h=>A.every(a=>ok(1+2*h+a)));
const V=Array.from({length:W},(_,h)=>h).filter(h=>ok(1+2*h));
const J=Math.max(...V.map((v,i)=>(V[(i+1)%V.length]-v+W)%W));
const bounds=roots.flatMap(r=>[r-15,r+22]);bounds.unshift(bounds.at(-1)-W);
let lengths=[];
for(let i=0;i<bounds.length-1;i++){
 let [a,b]=bounds.slice(i,i+2),n=0;if(i%2){lengths.push(11);continue;}
 while(a<b){let z=Math.min(b,a+J);while(z>a&&!ok(1+2*z))z--;if(z===a)throw Error("bridge");a=z;n++}lengths.push(n);
}
if(roots.join()!=="173,803,1118"||J!==7||lengths.join()!=="31,11,105,11,50,11")throw Error("period");
```
