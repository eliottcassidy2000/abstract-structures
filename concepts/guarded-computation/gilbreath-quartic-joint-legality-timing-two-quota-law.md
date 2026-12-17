# Joint quartic legality and cyclic timing: the two-quota law

The [joint bank with faulty legality only](https://github.com/eliottcassidy2000/math/blob/560ad7ecb070e9ec9a207fe418ad042eed2bebae/research/heraclitus_quartic_joint_fixed_fault_bank_binomial_law.md) and [joint shared-erasure law on physical addresses](https://github.com/eliottcassidy2000/math/blob/da917d2da38444e141aa4de310b3b25a1863e695/research/littlewood-quartic-joint-timing-legality-erasure-budget.md) are two endpoints. Let q=1 if at most one representative per effective address mod 2145 may be used, or q=7 if all physical CRT addresses mod 15015 may be used. Require at least k distinct witnesses for each isolated owner conflict and at least h distinct correct maximizers for the arbitrary-start cyclic wait of each maximal legal palette, including the empty request. For 1≤h≤k≤15q the exact minimum is
```
8k + 4 max(0, h−6q, 2h−14q, 2h−4q−k).
```
With t wrong legality bits and s simultaneous whole-address erasures, take k=2t+s+1 and h=s+1. The timing readings at nonerased locations are exact; the formula does not correct erroneous timing values. The requested maximizers can be precomputed from the model, not inferred from faulty numerical reports.

On effective addresses, four shared erasures need 44 rather than 40 addresses if there are no wrong bits; with one possible wrong legality bit they need 56, the legality-only optimum at that fault budget. On full physical addresses h=k gives the known shared-erasure formula. Taking h=1 gives the prior case with fault-free timing and faulty legality.

## Named intersections

For opposite-request pair i there are two private legality supports L,R of size 15q each and two timing supports +,− of size 16q each. The eight timing supports are disjoint, the eight legality supports are disjoint, and the only overlaps within the pair are
```
L with −: 4q;   R with +: 6q;   R with −: 4q.
```
No other pair meets these classes. The nonempty palette maximizers follow the strongest singleton [temporal census](https://github.com/eliottcassidy2000/math/blob/12943cf54f1fd6716a1aae2690823476bcb298d0/research/heraclitus_quartic_alias_temporal_eight_phase_max_law.md). At the +66/−24 pair, the empty palette's timing set intersects each timing class in 8q positions, split 4q in the primary overlap (L with − or R with +) and 4q outside every legality support. The other timing classes do not witness the empty palette; they do not have to.

## Capacity proof

Trim an arbitrary successful bank to exactly k selected legality positions in each of L and R, and match its chosen overlap against the h requirements of each timing sign. Per pair the maximum number of shared positions is attained by assigning
```
a = min(h,4q) to L with −,
b = min(h,6q) to R with +,
c = min(4q,h−a,k−b) to R with −.
```
Filling the L-only opportunity first never reduces shared capacity: it uses none of R's k slots. On R, the positive positions are exclusive to that timing sign while a negative position can only exchange one-for-one with a positive; positive-first therefore attains the maximum. More formally, for any x≤a chosen on L the best subtotal is x+min(k,b+min(4q,h−x)), nondecreasing in x. The unavoidable additional cost per pair is 2h−a−b−c, equal to the displayed maximum. This lower bound counts distinct read addresses, not merely the number of labels.

For the upper bound choose the indicated intersection positions, preferring those with the empty-palette label in the distinguished pair. Fill remaining legality positions from their private supports. Fill the positive and negative deficiencies from outside the legality supports; their capacities are 10q and 8q, respectively. If a padded legality position already supplies a missing timing witness, that only helps. The empty-palette coverage is at least h: for h≤8q the two primary overlaps already give min(h,4q)+min(h,4q)≥h. For h>8q both give a total of 8q; outside the legality supports, its two labelled sets supply at least min(4q,h−6q)+min(4q,h−8q) more. This is at least h−8q throughout h≤15q. The count thereby pays both quotas with no extra empty-palette address.

Arithmetic replay:
```js
let cases=0;
for (const q of [1,7]) for(let k=1;k<=15*q;k++) for(let h=1;h<=k;h++){
 const a=Math.min(h,4*q),b=Math.min(h,6*q),c=Math.min(4*q,h-a,k-b);
 if(2*h-a-b-c!==Math.max(0,h-6*q,2*h-14*q,2*h-4*q-k))throw Error("budget");
 const empty=Math.min(a,4*q)+Math.min(b,4*q)+Math.min(h-b,4*q)+Math.min(h-a-c,4*q);
 if(empty<h)throw Error("empty");
 cases++;
}
console.log(cases); // 5685
```

## Independent archive connections

- [Dyadic guard-capacity floor](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/01-canon/theorems/THM-2076-guard-capacity-terminal-rank-floor.md) gets a dimension bound by charging the terminal guard. Here the analogous explicit terminal capacity is the 4q one-sided overlap; it cannot be reallocated by forgetting owner names.
- [Ternary detector Hamming weights](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/05-knowledge/results/absolute_ternary_detector_generalized_hamming_frontier_20261210.md) separates quotient rank from the support cost of keeping output. Here changing q changes the available physical supports even though effective read addresses have the same algebraic fingerprints.
- [Alexander–Gordian companion checks](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/04-computation/alexander_fibre_gordian_quotient_thm2317.py) separate a necessary invariant from the word cost on a named move graph. The exact analogue is that eight legality classes alone do not contain all numerical timing witnesses once their quotas are increased.

This is an exact modular certificate price. It neither establishes the quartic model at the Gilbreath wall nor implies a prime-run realization.
