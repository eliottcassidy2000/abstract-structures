# A single last wall mark collapses the full cap-three fiber

Start from the [all-one hidden cube](https://github.com/eliottcassidy2000/abstract-structures/blob/7f47778846a976798b30e2edf4df167e66821221/abstract-concepts/gilbreath-wall-linear-modular-observer-obstruction.md), the [parity-run inverse](https://github.com/eliottcassidy2000/abstract-structures/blob/5cd87861464370f9d88519b4db653223de8ce186/abstract-concepts/gilbreath-cap-free-two-parity-run-inverse.md), and the [isolated pulse and its absorbing height-one mark](https://github.com/eliottcassidy2000/abstract-structures/blob/6852acbeb20de853ba595e99821dcf4f219eca1e/abstract-concepts/gilbreath-cap-three-single-contact-dyadic-delay.md).

Let the wall prefix be `c,1,…,1,e` of length j+1, c∈{1,2}, and e at age j. In cap 3, the fiber sizes for e=0,1,2,3 are exactly
```
2^j−1,  2^j,  1,  0.
```
In particular the final 0 and final 2 have **identical entire wall parity**, but opposite inverse behavior: the final 2 forces one top prefix, while the final 0 leaves every other top prefix of those parities. If c=1 the unique exceptional prefix is `1,0,…,0,3`; if c=2 it is `2,3,…,3,0`.

## Proof

Pascal inversion fixes the top parity word. Before the final entry, the prefix after c has all sites of parity opposite to c: these are {0,2} for c=1 and {1,3} for c=2. Any choices there realize the prefix c,1,…,1: in the case c=2 the initial comparison gives 1 and the remaining suffix differences lie in {0,2}. If the last top entry has the same parity as these suffix sites, e=1 and all 2^j choices are possible.

Otherwise the last top entry has parity opposite to that suffix. Its leftward leading effect is odd after each contact with a suffix sibling of even height, and has height 1 or 3. At the first contact, it has height 3 precisely on the pair 0,3: thus the last entry is 3 and the preceding suffix entry 0 for c=1, or the last entry is 0 and the preceding suffix entry 3 for c=2. Afterwards, 1 remains 1 under comparison with either 0 or 2, whereas 3 remains 3 only if its sibling is zero. With the nearest suffix endpoint fixed, the consecutive sibling heights on this edge vanish iff the preceding suffix entries are all equal to that endpoint: the first unequal entry in a constant prefix propagates its nonzero difference unchanged to the corresponding left boundary. Equivalently divide the suffix after subtracting its common parity by 2, and invert the binary Pascal wall reads. The last comparison is with wall height 1, giving 2 exactly on the surviving 3 and 0 otherwise. Age j=1 is simply the original comparison with c. This proves each count and the exact exceptional input.

## Extremal consequences

For length n≥3 the largest fiber has size 2^(n−1) and is attained **only** by `1,1,…,1` and `2,1,…,1`. The second-largest size is 2^(n−1)−1, attained **only** by those two words with the last 1 replaced by 0. Indeed each later height fixes one further top parity, so a prefix of length j+1 leaves at most 2^(n−1−j) extensions per allowed prefix. Any earlier non-1 departure therefore loses at least two choices from the full cube. For first wall value 0 or 3, the second wall height determines the second top entry exactly, so the full fiber is at most 2^(n−2).

Infinite interpretation: changing the final mark to 2 forces the full causal prefix, of arbitrarily large size if delayed. It does not determine the suffix beyond that prefix. This is an inverse statement for four integer heights, not a prime-gap distribution. A localized modular query can distinguish final 0 from 2 without resolving any preceding individual hidden bit; parity and quotient/carry must stay separate.

## Replay

```js
const cases = [];
for (let n=2;n<=9;n++) {
  const f = new Map();
  for (let m=0;m<4**n;m++) {
    const a=Array.from({length:n},(_,i)=>(m>>(2*i))&3);
    let w="";
    for (let t=0;t<n;t++){
      w+=a[0];
      for (let i=0;i<n-t-1;i++) a[i]=Math.abs(a[i]-a[i+1]);
    }
    f.set(w,(f.get(w)??0)+1);
  }
  const z=2**(n-1), targets=[z-1,z,1,0];
  for (let c of [1,2]) for (let e=0;e<=3;e++){
    if ((f.get(c+"1".repeat(n-2)+e)??0)!==targets[e]) throw Error("bad fiber");
  }
  if (n>=3){
    const high=[...f].filter(([,v])=>v>=z-1);
    if (high.length!==4||high.some(([w,v])=>!["1","2"].includes(w[0])||
      w.slice(1,-1)!=="1".repeat(n-2)||v!==targets[+w.at(-1)])) throw Error("bad extremum");
  }
  cases.push(4**n);
}
console.log(cases.reduce((a,b)=>a+b,0));
```
