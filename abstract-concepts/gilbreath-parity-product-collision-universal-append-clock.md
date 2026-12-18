# An actual prime product collision separates for every common first append

Start from [Hadamard's verified 35-half-gap windows](https://github.com/eliottcassidy2000/math/blob/042d9280df59d0c9051ce357d94b556a0ad77cd7/research/gilbreath-actual-prime-parity-product-and-exit-collision.md), beginning at 26292551 and 84578393. They have equal mandatory products, equal three-bit parity collars at both ends, and equal exact old apex 1. Their next actual half-gaps are not equal. This note asks what appends separate their *hypothetical* continuation maps.

## Every first append, and the complete parity clock

The difference of their ordered odd-bit indicator rows has support D={3,4,6,7,8,12,13,17,19,25}, zero-indexed from the physical left. For any two extensions with the same ordered parity sequence of appended gaps, the difference of the apex parities after t appends is the sum modulo 2 of binomial(34+t,i) over i in D. Indeed |a−b| reduces to a+b in the field of two elements, and the appended source differences vanish there. The Pascal parity rule follows by expanding (1+X)^N as the product of 1+X^(2^j) over the binary digits j of N. Since every i in D is below 32, the rule depends only on t modulo 32. Its exact nonzero classes are

    1,2,3,6,7,8,10,13,15,17,18,22,23,24,25,26   (mod 32).

The least period is 32, since **3 and 19** differ (only 3 is listed). Thus one shared append always gives unequal integer apices, with no bound needed on the append and no search in its value. At the other classes equality of parity is not equality of height. The class list is a special-case horizon result complementary to the [future Pascal inversion](https://github.com/eliottcassidy2000/math/blob/49aa85ba0a2a27639297cf9ce011fc910180a7df/research/gilbreath-product-collars-future-apex-information-lower-bound.md).

## Exact short probe range and bounded literal search

Replay of the old right diagonals gives sums 29 and 100 respectively. For each integer 0≤x≤30, the next apices are (1,0) for x even and (0,1) for x odd. At x=31 the first becomes 2. For x≥100, each absolute fold stays on its subtractive branch, so the next apices are x−29 and x−100. In particular the difference is 71 there.

A bounded search for the *same literal actual next gap* through final prime 210000000 found no pair for this particular parity trade satisfying old apices 1 and new apices 0,1. The scan considers both assignments of the two trade arms and keys on every unchanged parity position and the actual next half-gap. It checks 9,798 windows that fit one arm and have old apex 1 and new apex in {0,1}. This is not an exclusion for other trades, larger primes, or pairs with larger new apices. The clock above does not need this search.

```js
const H=[[9,9,3,4,15,15,3,5,10,6,5,7,12,12,8,3,7,11,7,24,3,8,10,12,8,7,6,5,6,3,1,5,6,9,9],[3,1,11,27,10,3,18,26,13,6,5,19,5,3,4,9,5,30,19,3,15,2,12,10,14,6,28,5,16,17,9,3,28,29,1]];
const edge=g=>{const w=[];while(g.length){w.push(g.at(-1));g=g.slice(1).map((x,i)=>Math.abs(x-g[i]));}return w};
const E=H.map(edge),P=(x,j)=>E[j].reduce((a,b)=>Math.abs(a-b),x);
const diff=H[0].flatMap((x,i)=>((x^H[1][i])&1)?[i]:[]);
const residues=Array.from({length:32},(_,t)=>t).filter(t=>diff.filter(i=>(i&~(34+t))===0).length%2);
if(residues.join()!=="1,2,3,6,7,8,10,13,15,17,18,22,23,24,25,26")throw Error("clock");
for(let x=0;x<=30;x++)if(P(x,0)!==1-x%2||P(x,1)!==x%2)throw Error("short probe");
if(P(31,0)!==2||E.map(a=>a.reduce((x,y)=>x+y)).join()!=="29,100")throw Error("threshold");
```

Three independent historical mechanisms:
- [LCM packing capacity](https://github.com/eliottcassidy2000/math/blob/e87f0c8dd8ec501c249bde03e150e1616a09f4dd/05-knowledge/results/lcm_packing_capacity_macmini_20260703.out) distinguishes an arithmetic feasibility ceiling from realized witnesses. Likewise the mandatory-product trade certifies algebraic equality without locating its common prime append.
- [Pollock defect-pair descent](https://github.com/eliottcassidy2000/math/blob/25da9f2ce6016872945098ad178cf1392253c5f7/07-reflections/pollock-tetrahedral-defect-pair-descent.md) tracks the difference between two competing shell anchors, rather than their individual failure. Here subtracting the two tapes cancels every common input and leaves exactly one parity trade.
- [Collatz stitched sheets](https://github.com/eliottcassidy2000/math/blob/28a8e9691c478b94510f88d8433c4e6e65bc0637/05-knowledge/results/collatz_spectrum_equality_and_stitched_sheets_20261005.md) uses a literal sign flip between two marked central cells. Here modular phase likewise sees a sign separation that a common scalar product does not; there is no transfer of Collatz dynamics.

This is a local prime-window obstruction, not an assertion about the prime-2 wall or the 21 receipts.
