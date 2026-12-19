# Six hot cells per hidden bit under prime-wheel first cooling

[The prime-wheel alias](https://github.com/eliottcassidy2000/abstract-structures/blob/5e5a98990a79817f3c12ece8db2e74b1a1307809/abstract-concepts/gilbreath-first-cooling-prime-wheel-adjacent-pair-threshold.md) shows two screens can jointly erase distinguishing probes. [A seven-hot-cell repeatable construction](https://github.com/eliottcassidy2000/math/blob/9c175fba0c8fdc5681a897dbe94d5b9b4a582db6/research/gauss-gilbreath-prime-wheel-exponential-seven-hot-collisions.md) resets every surviving small input by stopping. Six suffice if the one allowed small survivor is tracked as an extra state.

Let p≡11 (mod 30) and allow half-gaps h>0 with gcd(p+2h,15)=1. In each six-cell block choose independently
```
A = (9,6,3,2,4,6),   B = (9,6,3,4,2,6).
```
For r blocks, the resulting 2^r fronts share the entire first-cooling function on the allowed half-gaps, the entire named parity row, the hot mask, histogram, maximum, apex, and even the outgoing scalar on all probes that do not cool. In particular their first-cooling functions agree on every hypothetical prime-valued probe when p>5. Width is 6r. All are reachable from positive synthetic half-gaps (invert the right front by adjoining sums of consecutive front cells and reading its first entry for the last gap).

**Proof.** Stop at the first output ≤1; all six old cells are hot. For 1≤h≤31, the full local transcript (stopping address, or surviving scalar) differs only at h=20,22,23. These are excluded respectively by 3,5,3. The common nonstops in that range are h=26,27,28, with surviving scalars 4,3,2; only 28 is allowed. At h≥32 both blocks simply subtract 30 and preserve the wheel class. The sole allowed small survivor leaves the wheel class but reaches h=2, which stops identically in the next block. This is enough for induction through arbitrary block choices, including equality of the final scalar on nonstops. The forbidden probe h=30j+20 for 0≤j<r subtracts 30 through j earlier blocks and reads bit j by stopping at zero-based local address 3 or 4. Thus the lost bits are independent. For any other odd base prime p>5, prepend d cold ones where 0≤d≤14 and p+2d≡11 (mod 30). Inputs h>d then enter the preceding proof at h−d; inputs h≤d enter at 0 or 1, which stop identically in both blocks. Positive-tape synthesis is not prime-tape realization.

```js
const A=[9,6,3,2,4,6],B=[9,6,3,4,2,6];
function f(a,h){
 for(let i=0;i<a.length;i++){h=Math.abs(h-a[i]);if(h<=1)return "c"+i;}
 return "s"+h;
}
const ok=h=>(11+2*h)%3&&(11+2*h)%5;
for(let i=1;i<=8;i++){
 const u=Array.from({length:i},()=>A).flat();
 for(let w=0;w<2**i;w++){
  const v=Array.from({length:i},(_,j)=>((w>>j)&1)?B:A).flat();
  for(let h=1;h<=30*i+3;h++)if(ok(h)&&f(u,h)!==f(v,h))throw Error("wheel");
  for(let j=0;j<i;j++)
   if(f(v,30*j+20)!==`c${6*j+(((w>>j)&1)?4:3)}`)throw Error("bit");
 }
}
```

## Older mechanisms to reuse

- [Run-length Golomb–Rice source](https://github.com/eliottcassidy2000/math/blob/9c4608d693d4049024e442353b68708a01e4b2c4/04-computation/tic/tic_gr3.c) parses an ordinary symbol and an escape separately. The wheel register likewise needs a special escape at 28→2, not just its affine continuation.
- [Cycle-moment / score boundary](https://github.com/eliottcassidy2000/math/blob/f727806f8b52287f361c36a8717e53d5f8a6b1f6/01-canon/theorems/THM-555-tiling-cycle-moment-hierarchy.md) distinguishes rich aggregate summaries from a hidden cycle-space coordinate. The fixed histogram here loses one bit in each block despite having the whole screened stopping function alongside it.
- [Marked tournament visit matching](https://github.com/eliottcassidy2000/math/blob/87580857ba59038fc656bcecddfe06c8333577bb/05-knowledge/results/chanpak_moonshine_prime_blocks_20261118/MARKED_VISIT_MATCHING.md) uses an exceptional return and a reusable block interface. Here the one low return terminates in the next block, while high returns activate independent options indefinitely.
