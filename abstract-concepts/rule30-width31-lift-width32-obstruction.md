# One more site preserves the equality word, then width 32 excludes it

The [width-29 equality certificate](https://github.com/eliottcassidy2000/math/blob/a604d51156c49888e17a7068114a3785a22c1f71/research/rule30-width29-exact-one-sixth-and-finite-sharpness.md) gives the periodic gap word `134141113411`: two size-three gaps out of twelve and a period of 37 samples. Under center alternation and free exterior, the **same observable word** has exact periodic lifts at widths 30 and 31. Width 32 forbids it even from an arbitrary starting strip with freely supplied exterior. Thus the width-29 upper gap fraction 1/6 is also sharp for widths 30 and 31. The exclusion is only of this word, not of all width-32 equality words, center alternation, or an actual singleton-seed prize.

## The registered witness fails before the observable word does

Keeping the entire supplied width-29 trajectory fixed, allow the extra site's initial bit and every new exterior bit to vary. The extra-site reachable sets after ticks 21–25 are {0,1}, {0,1}, {0,1}, {1}, empty (one-based ticks). This follows by testing the two right inputs to each Rule 30 update and insisting the old width-29 trajectory be preserved at each step. In contrast, width 30 can restart at the same numerical phase-zero state and use a **different sequence of interior states**. The width-31 certificate also starts there.

| Width | State at phase zero and at period return | Exterior bits (one per tick) |
|---|---:|---|
| 30 | 214032345 | `00010100110000010000010010001010000000000000000000000000000000100100000000` |
| 31 | 214032345 | `00000001000101000000000000100000000000000000001000100011000000110000100100` |

## Arbitrary-start exclusion at width 32

Use an exact width-24 projection of the first prefix samples, restore all 256 assignments of the outer eight bits, and then apply width-32 transitions. Projection can only enlarge the prefix possibilities because its exterior is free. Each subsequent step retains exactly the states meeting its sample before applying both ticks and arbitrary exterior inputs. The runs have no assumed equality of initial and terminal state.

| Skip initial gaps before rotating | Prefix projection samples | Restored state count | First empty sample |
|---:|---:|---:|---:|
| 0 | 111 | 977152 | 208 |
| 4 | 84 | 177920 | 158 |
| 8 | 84 | 933376 | 184 |

The last eight bank sizes are `1242,1489,1761,2021,2322,2771,3292,0` in each case. The 158-sample exclusion stops at a mark, so its complete forbidden factor is `411134111341411134111341411134111341411134111341411` including the terminal mark.

Use the width-24 `fullScan` from [the 83-sample exclusion](https://github.com/eliottcassidy2000/math/blob/534989c81ecd1f02949ad04ae40607b98336f3fb/research/weil-rule30-width29-independent-rotated-one-sixth-cut.md), replacing the lift with the unsigned implementation below. Index the least significant site next to the alternating center, then tick with center inputs zero followed by one.

```js
const word="134141113411";
const sample=w=>[...w].map(g=>"1"+"0".repeat(+g)).join("");
const F=(s,c,e,w)=>((((s<<1)|c)^(s|((s>>>1)|(e?2**(w-1):0))))>>>0)%(2**w);
function replay(w,s,E) {
  const T=sample(word),s0=s;
  if(E.length!==2*T.length)throw Error("exterior length");
  for(let i=0;i<T.length;i++){
    if((s&1)!==+T[i])throw Error("observed mark");
    s=F(F(s,0,+E[2*i],w),1,+E[2*i+1],w);
  }
  if(s!==s0)throw Error("period");
}
replay(30,214032345,"00010100110000010000010010001010000000000000000000000000000000100100000000");
replay(31,214032345,"00000001000101000000000000100000000000000000001000100011000000110000100100");
function scan32(skip,prefix) {
  const w=word.slice(skip)+word.slice(0,skip),T=sample(w);
  let B=new Set(fullScan(w,0,prefix).states.flatMap(
    s=>Array.from({length:256},(_,i)=>s+i*2**24)));
  const counts=[B.size];
  for(let i=prefix;i<235&&B.size;i++){
    const N=new Set;
    for(const s of B)if((s&1)===+T[i%T.length]){
      for(const e of [0,1])for(const g of [0,1])
        N.add(F(F(s,0,e,32),1,g,32));
    }
    B=N;counts.push(B.size);
  }
  if(B.size)throw Error("not excluded");
  return [prefix+counts.length-1,counts[0],counts.slice(-8)];
}
```

## The precise Rule 90 and Gilbreath comparison

For Rule 90, given two adjacent temporal columns L,C of a common period, the right column is forced by R(t)=C(t+1) XOR L(t), and it has the same common period. Rule 150 adds C(t) to that XOR. Thus any consistent periodic finite strip for either rule extends to the right at the level of that registered trajectory. Rule 30 instead prescribes R only when C is zero; when C is one it tests consistency of the left and next bits. That lost nonlinear consistency explains why a Rule 90 parity shadow of absolute differences cannot alone rule out or certify an integer Gilbreath lift. Nothing here restricts actual consecutive prime gaps unconditionally.

Three older archive tests:
- [Staircase reliability audit](https://github.com/eliottcassidy2000/math/blob/a29f06c0e7f50e8f5df4cf6e27dc8cfa4aea5a8f/05-knowledge/results/staircase_reliability_audit.out): agreement of a statistic at a boundary fails when the edge is internal; compare a gap word and a fixed interior trajectory before widening.
- [Lonely Runner top-gap margin](https://github.com/eliottcassidy2000/math/blob/427aadb6686f30cf1bb97378ea26cbf22a1f3a78/01-canon/theorems/THM-1002-quantitative-top-gap-margin-deathstar-S56.md): there one connected component exceeds a single forbidden arc. Here empty continuation must be shown for the entire bank; one failed registered orbit cannot give this conclusion.
- [Square-sum interval attachment](https://github.com/eliottcassidy2000/math/blob/872938a77cb5b714d2652afb8425cf14237da3b6/05-knowledge/results/session158_creative_20261103/square_overlap/CONTIGUOUS.md): a marked endpoint hypothesis makes attaching another interval iterable. In the strip the analogous check is the full phase-zero return, not just seeing the same output mark twice.
