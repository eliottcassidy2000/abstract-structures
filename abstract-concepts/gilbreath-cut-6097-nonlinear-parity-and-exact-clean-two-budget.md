# The cut-6097 residue penalty survives nonlinear reporting

Work in the translated-pair model: a packet of n arbitrary Boolean reports on a fixed physical panel must produce Hamming distance at least d for **every** pair whose difference is in the named rejected set. The finite exact law at cut 6097 is the same for arbitrary reports as for XOR reports:

    N(d) = ceil(13d/10) + [d = 3 mod 10].

This is a transmission bound, not a statement about all prime gaps, and it does not cover an observer allowed to memorize only one genuine input and compare to it.

## Proof

Start with the exact weighted certificate from [Hardy's corrected all-distance law](https://github.com/eliottcassidy2000/math/blob/2bdc8378a4b0f7f4f3d21635a9a4f4b02ca9c617/research/hardy-gilbreath-linear-packets-distance-five-seven-circuit.md). It puts total integer weight 13 on nine named differences. A linear form hits weighted sum at most 10. For an arbitrary Boolean report, its *average* weighted separation over all translations is also at most 10: by the [Fourier separation identity](https://github.com/eliottcassidy2000/math/blob/11b2133b680b27859e21cce583e8e68d01188610/research/euler-gilbreath-translation-invariant-nonlinear-fractional-bound.md), the averages of the individual directions are a convex combination of those for linear forms. The target distance therefore gives 13d≤10n even for an arbitrary packet.

The ordinary parity bit makes this bound strictly stronger on precisely the unresolved residue. Append the XOR of all n output bits as one new Boolean report, without accessing any new physical bit. This increases any odd output distance by one and keeps even distances unchanged. Hence for **any** bad-pair graph, nonlinear or linear:

    N(2r) = N(2r−1)+1.

The reverse inequality is puncturing one output coordinate of a distance-2r packet. Apply the fractional lower bound at distance d+1 when d=10k+3. It gives N(d)+1≥ceil(13(d+1)/10)=13k+6, hence N(d)≥13k+5. That is one above ceil(13d/10). At all other residues the original lower bound suffices. Hardy's explicit linear constructions supply the upper bounds at every distance.

This proves the penalty by an argument not requiring each nonlinear column to obey the same individual parity relations as a linear column. It also gives the elementary general lower bound for odd d: N(d)≥ceil(ρ(d+1))−1 whenever n≥ρd is a valid bound for all packets.

## All clean-two cuts

The [physical-mask census](https://github.com/eliottcassidy2000/math/blob/228ab318c66228017100ce8a7c24c405e4fe1643/research/weil-gilbreath-distance-seven-cut-6097-corrected-census.md) and Hardy's weighted certificates split the clean-two class into 2,695 triangle cases, 21 cuts of slope 5/4, one cut of slope 7/6, and cut 6097. For the triangle even arbitrary Boolean reports separate at most two of the three adjacent input pairs per coordinate. For all 22 other triangle-free cuts the matching linear upper bounds already attain the fractional lower bounds at every distance. Thus the exact aggregate for arbitrary translated-pair reports is

    2695 ceil(3d/2) + 21 ceil(5d/4) + ceil(7d/6)
      + ceil(13d/10) + [d = 3 mod 10].

It gives 29,853 and 32,571 at distances seven and eight respectively, and gains exactly 244,273 when distance increases by 60. This is the clean-two subset, not a whole-panel total.

## Short certificate replay

The weighted nine masks in order can be encoded in an F2 basis for the span of the seventeen source discrepancies. The vectors and weights are

    2, 17, 49, 82, 65, 34, 225, 97, 147
    1, 1, 1, 1, 1, 1, 3, 1, 3.

The following check independently tests the only numerical lower-bound certificate needed for the exceptional cut. Reconstruct the source coordinates first with Hardy's program if desired.

```js
const v=[2,17,49,82,65,34,225,97,147], w=[1,1,1,1,1,1,3,1,3];
const parity=x=>{let p=0;for(;x;x&=x-1)p^=1;return p;};
let max=0;
for(let a=0;a<512;a++)
  max=Math.max(max,v.reduce((s,x,i)=>s+w[i]*parity(a&x),0));
if(max!==10||w.reduce((a,b)=>a+b,0)!==13)throw Error("certificate");
```
