# Alternating parity gives an exact Gilbreath wall and a Zeckendorf bijection

Let D be adjacent absolute difference on a finite row of nonnegative integers. Call a row safe if its left entry stays in {0,1} all the way down. The [cap-two first-nonzero theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-ternary-first-nonzero-wall-certificate.md) can be supplemented by an uncapped theorem for alternating parity:

**If the row alternates even and odd, it is safe iff its initial entry is 0 or 1 and every adjacent difference is exactly 1.** Thus safe rows are precisely nearest-neighbor walks on the nonnegative integer path starting at 0 or 1. If all entries are bounded by H, their count at length n and fixed starting parity s is the s-th entry of A_H^(n−1)·1, where A_H is path adjacency on 0,…,H.

Proof: after one fold the row is odd; after two folds it is even. A nonzero all-even row cannot be safe, since its first nonzero slides left unchanged until it hits the wall. Thus D²a is zero, so Da is constant; its first entry must be 1 by oddness and safety. The converse holds because a row of ones becomes zero. Rows of length one or two obey the same criterion with the obvious empty constraints.

More generally, if the parity tape has period dividing 2^k, its parity vanishes after 2^k folds (Pascal mod 2 gives (1+S)^(2^k)=1+S^(2^k)). In that case safety is exactly the shallow wall test through depth 2^k−1 plus the condition that the row at depth 2^k is zero, if nonempty. In contrast to a cap-two test, the late condition is an exact equality, not a size bound. One can use a finite-state transfer with the last 2^k entries as state at any fixed height cap.

## The cap-three Zeckendorf code

Write a_i=2q_i+p_i with p_i alternating. Mark a site if it carries extreme 0 or 3, i.e. set x_i=1−q_i at even-parity sites and x_i=q_i at odd-parity sites. Two neighbors are both marked iff their difference is 3. Therefore the safe rows correspond exactly to the [archive's nonadjacent Zeckendorf words](https://github.com/eliottcassidy2000/math/blob/821295022002034bb132c66caa8340554adb5ded/05-knowledge/results/tournament_cube_zeckendorf_ferrers_packing_20261209.md), with the first bit forced by the starting parity:
- starts even: first bit forced to 1 and the next to 0, giving F_n;
- starts odd: first bit forced to 0, giving F_(n+1).

The bijection is coordinatewise and reflects the physical path. This is not a claim that Zeckendorf colors alone decide the wall on arbitrary rows. For any height cap the walk gives a transfer; without a cap the exact count is the ordinary ballot count. For starting heights 0 and 1 respectively the counts are binomial(n−1, floor((n−1)/2)) and binomial(n, floor(n/2)), by reflection.

## What it says for real prime gaps

If a verified Gilbreath prefix reaches a row of alternating parity, a single defect |a_(i+1)−a_i|≥3 prevents that *whole finite row* from serving as a safe certificate. Conversely, no cap is then needed to certify a safe row: adjacent unit differences and the first value suffice. No claim is made that actual prime truncations force such an alternating row. This is a structural comparison with the separately verified cap-two rows, not an infinite prime estimate.

## Replay
```js
function safe(a){while(a.length){if(a[0]>1)return false;a=a.slice(1).map((v,i)=>Math.abs(v-a[i]));}return true;}
const F=[0,1];for(let i=2;i<=16;i++)F.push(F[i-1]+F[i-2]);
for(let n=1;n<=14;n++)for(let s=0;s<2;s++){
 let c=0;
 for(let mask=0;mask<(1<<n);mask++){
   const a=Array.from({length:n},(_,i)=>((s+i)%2)+2*(mask>>i&1));
   const b=safe(a), test=a[0]<2&&!a.slice(1).some((v,i)=>Math.abs(v-a[i])===3);
   if(b!==test)throw Error("wall");
   c+=Number(b);
 }
 if(c!==F[n+s])throw Error("Fibonacci count");
}
```
