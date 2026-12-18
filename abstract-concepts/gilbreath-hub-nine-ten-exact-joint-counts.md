# Exact physical counts at nine and ten hub returns

The [eight-return decision diagram](https://github.com/eliottcassidy2000/abstract-structures/blob/d69f965c4f0ed58cd8f12fd959b2c9145ee725ba/abstract-concepts/gilbreath-hub-decision-diagram-five-seven-eight.md) first counts the reopening after depths six and seven. [Constructive witnesses at nine and ten](https://github.com/eliottcassidy2000/math/blob/614e70847ffc6ee40421b4c46546fd664b4c7ec3/research/heraclitus-gilbreath-hub-admissibility-reopens-at-eight.md) show that reopening continues. Counting all physical words gives:

| Returns | Individually permissive non-base primes up to the automatic cutoff | Exact joint tuple count |
| ---: | ---: | ---: |
| 8 | 173 | 2,436,627,360,422 |
| 9 | 198 | 6,151,258,763,816 |
| 10 | 218 | 493,196,637,016 |

In each row, only the primes that tolerate the whole depth on some individual word are tested. Each such prime can choose its own start, but the physical tuple must be the same. At ten returns the absolute survivor count drops more than twelvefold even though there is one extra word slot. This is not a hereditary count: a depth changes the prime bank.

**Replay.** Generate blocks using the pinned [108-word hub generator](https://github.com/eliottcassidy2000/math/blob/97d9112c5e8921cc5d35df01e1e93cdf74ef31e0/research/gilbreath-cap291-hub-five-blocks-exact-next-prime-clock.md). Run the definitions `O`, `gen`, and `solve` from the pinned eight-return card; its cutoff 180m+1 is already parameterized. Run the following check. The trace is the list of strict changes in that iteration order, not a minimum-bank claim.
```js
const tests=[
 [9,198,"6151258763816",[293,349,257,389,337,269,419,347,331,397,359,307,317,283,313,353,401,379,461,431,433,449]],
 [10,218,"493196637016",[293,257,389,337,419,331,347,359,307,397,283,317,379,373,313,353,431,433,449]]
];
for(const [m,p,n,trace] of tests){
 const z=solve(m);
 if(z.all!==p||z.val!==n||z.trace.map(x=>x[0]).join()!==trace.join())throw Error([m,z.val]);
}
```
The model gives CRT-compatible starting residues for each finite tested bank, not actual consecutive-prime endpoint realizations and not a Gilbreath leading-entry proof.
