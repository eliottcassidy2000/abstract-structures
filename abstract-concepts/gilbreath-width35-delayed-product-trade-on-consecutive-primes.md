# The fifth-append product trade occurs on consecutive primes

The [width-35 binary product census](https://github.com/eliottcassidy2000/math/blob/e70a713ed7d51adc3162e45c1e30971e5cc49d7d/research/hardy-gilbreath-width35-guarded-product-parity-clock-code.md) has three distinct difference clocks. Its slowest clock is now realized by two genuine consecutive-prime windows.

Use half-gaps of odd primes. Write (D) for the unsigned adjacent-difference operator and call the final entry after iterating (D) the apex. At width 35 multiply (4i+2) and (4i+4), separately, over the zero-based odd half-gap sites (i). The two windows below have identical products and first/last three parity bits. Their old exact apices are both 1. The old masks differ only by the signed replacement ({7,17,25}\to{8,12,31}).

| Start | Last prime including five appends | New half-gaps | Apex, old through five appends |
|---:|---:|---|---|
| 51933457 | 51934283 | 14, 6, 16, 9, 2 | 1, 1, 0, 0, 1, 1 |
| 116331107 | 116331857 | 12, 8, 22, 3, 14 | 1, 1, 0, 0, 1, 0 |

Both continuations have parity 00010 (the half-gaps are not equal). The actual integer readouts, not just their parity, agree at every earlier time. The shared products are `18861790222080881000883653404262400000` and `100127102227226582151104555699404800000`. The two identities for the differing factors alone are (30\cdot70\cdot102=34\cdot50\cdot126) and (32\cdot72\cdot104=36\cdot52\cdot128).

For any five common appended **parities**, the difference at append (t) is the XOR of `binom(34+t,i) mod 2` over the six changed sites. This is because absolute difference reduces to XOR. At (t=0,1,2,3,4,5) this gives (0,0,0,0,0,1), independent of the appended values. The displayed witnesses therefore attain the binary worst-case waiting time on real data. This is not a counterexample to Gilbreath: these are interior prime-gap triangles, not the wall rooted at 2. It does not realize the second signed trade or prove a pair with identical integer continuations.

## Exact certificate

```js
const windows = [
 {
  "start": 51933457,
  "old": [
   5,
   28,
   3,
   21,
   15,
   9,
   14,
   3,
   12,
   6,
   15,
   9,
   22,
   15,
   20,
   3,
   3,
   7,
   2,
   10,
   3,
   8,
   9,
   1,
   9,
   3,
   2,
   9,
   19,
   5,
   18,
   10,
   14,
   15,
   19
  ],
  "hist": [
   14,
   6,
   16,
   9,
   2
  ]
 },
 {
  "start": 116331107,
  "old": [
   3,
   10,
   3,
   11,
   9,
   1,
   8,
   18,
   3,
   22,
   9,
   5,
   3,
   31,
   14,
   1,
   9,
   12,
   18,
   12,
   5,
   24,
   1,
   5,
   3,
   28,
   2,
   3,
   3,
   15,
   6,
   1,
   2,
   3,
   13
  ],
  "hist": [
   12,
   8,
   22,
   3,
   14
  ]
 }
];
const apex = a => {
  while (a.length>1) a=a.slice(1).map((x,i)=>Math.abs(x-a[i]));
  return a[0];
};
const prime = x => {
  if(x<2) return false;
  for(let d=2;d*d<=x;++d) if(x%d===0) return false;
  return true;
};
for(const {start,old,hist} of windows){
  const ps=[start];
  for(const g of [...old,...hist]) ps.push(ps.at(-1)+2*g);
  const actual=[];
  for(let x=start;x<=ps.at(-1);++x) if(prime(x)) actual.push(x);
  if(String(ps)!==String(actual)) throw Error("not consecutive");
  console.log([2,4].map(c=>old.reduce((p,g,i)=>g%2?p*BigInt(4*i+c):p,1n)));
  console.log([...Array(6)].map((_,k)=>apex([...old,...hist.slice(0,k)])));
}
```

## Archive bridges

- [Anti-Rédei reversal](https://github.com/eliottcassidy2000/math/blob/dc83d63867764a4c73032bc65eb4bf67ef2ab7ac/01-canon/theorems/THM-647-anti-redei-theorem.md): a fixed-point parity argument guarantees a survivor, but not its integer multiplicity. Here the parity clock guarantees a distinction, but the actual values require separate replay.
- [Two-anchor Farey tails](https://github.com/eliottcassidy2000/math/blob/652149a992702a70290b6e8c0af7619643c58ede/07-reflections/the-two-anchor-tail-made-exact-and-the-observer-breaks-the-mirror-opus-S138.md): two marked positions distinguish distributions a single marginal misses. Here it matters that the appended parity words match jointly, not merely that their aggregate frequencies match.
- [Tournament flip-chain spectrum](https://github.com/eliottcassidy2000/math/blob/ff1b389f6ff3ae8f73959ebc6c631bfbb01276ee/05-knowledge/results/flip_markov_s116n.out): both clocks are governed by Boolean characters. The tournament eigenvalues depend only on support size, but the Lucas observation distinguishes addresses within that size: two trades with six switched bits have different first read times.
