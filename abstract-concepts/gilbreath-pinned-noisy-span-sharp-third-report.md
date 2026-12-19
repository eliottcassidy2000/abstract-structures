# Two corrupted-span candidates already occur on actual primes

Start from the [cap-14 endpoint-and-span pin audit](https://github.com/eliottcassidy2000/math/blob/be986d521f41e698034d9e7d8fc8801ad74dbb6f/research/littlewood-gilbreath-pins-remove-cap-fourteen-collisions-all-widths.md) and the [all-width hereditary pair recursion](https://github.com/eliottcassidy2000/math/blob/7ee82dc7fa804c7b71828235bb1bb6cc611b3d3c/research/fermat-gilbreath-parity-sign-collision-extinction-all-widths.md). Keep both exact endpoint half-gaps, top-row parity and all exact comparison signs, ordinary gap cap 14, and at most two ordinary gaps above 8. Read the span through residues with at most one wrong answer. This is span noise, distinct from a wrong trusted direction.

## First failure: width 3, on actual consecutive primes

The half-gap words (3,4,2) and (3,6,2) are consecutive-prime windows (83,89,97,101) and (991,997,1009,1013). Their pinned transcripts agree: parity (1,0,0), signs (+,−) on top and (+) next. The left heights are (3,1,1) and (3,3,1), so the first *positive* hot depths are never and 1. Physical spans are 18 and 22. For any two moduli q,r, the report (18 mod q,22 mod r) is within one wrong residue of each word. Two reports never correct one unrestricted error whenever the trusted fiber has unlike labels, no matter how large or coprime the moduli. Widths 1 and 2 have the entire input pinned, proving sharpness.

## Full cutoff; exact third-report repair

Filter the hereditary comparison collision bank **after** building each width, keeping pairs with both endpoints equal and distinct first-positive-hot labels. The unordered pair counts and nonzero physical span differences are:

| Width | Pairs | Absolute differences |
|---:|---:|---|
| 1–2 | 0 | — |
| 3 | 2 | 4 |
| 4 | 2 | 4 |
| 5 | 7 | 4,8 |
| 6 | 7 | 4,8,12 |
| 7 | 3 | 8,12 |
| 8 | 4 | 8,12 |
| 9 | 2 | 8,12 |
| 10 | 1 | 8 |
| 11 | 1 | 8 |
| ≥12 | 0 | — |

The terminal pair is (1,2,3,4,3,2,1,2,4,5,3) and (1,2,3,4,3,2,1,2,6,7,3), labeled never and 8, with physical spans 60 and 68. For widths above 16, the empty unrestricted width-16 bank already certifies the claim. The cutoff is for admissible tapes; a width-11 actual-prime witness is not needed for the upper bound.

The complete difference set is {4,8,12}. A modulus that is supposed to be one of an exactly-three-residue correcting bank for *all* widths must not divide any member of this set. Indeed, every unlike pair must differ in all three reads. Conversely, this condition on each modulus suffices by distance three. For increasing pairwise coprime **physical-span** moduli, the componentwise smallest choice is (5,7,9). For **half-span**, the differences are {2,4,6}, and the componentwise smallest choice is (5,7,8). Repeating the same modulus is not necessary. For two wrong residues one may similarly use five distinct primes at least 5; the error threshold comes from transcript distance, not from reconstructing the full span by CRT.

There is also a mixed repair: use physical span mod 5 and 7 and one adaptively *selected* second-bit cell (the choice depends only on the trusted transcript; at most one error total among the three fresh reads). In every ambiguous pinned transcript of the table, the bitwise intersection of all unlike-pair second-bit XOR masks is nonzero. Choose its first site in top-to-bottom, left-to-right order. Together with the two residues the fresh reads have distance three across labels. The two residues alone cannot replace this third read.

## Replay

In the linked replay, replace its existing summary of each width with this filter (use its existing measure, including the full second-bit mask and first-positive label):

```js
const groups=new Map(), differences=new Set();
let count=0;
const sum=w=>w.reduce((a,b)=>a+b,0);
for(const [u,v] of P.values()) {
  const [key,A,j]=measure(u), [,B,k]=measure(v);
  if(j===k || u[0]!==v[0] || u.at(-1)!==v.at(-1))continue;
  ++count;
  differences.add(2*Math.abs(sum(u)-sum(v)));
  const pin=key+':'+u[0]+':'+u.at(-1);
  groups.set(pin,(groups.get(pin)??(-1n)) & (A^B));
}
if([...groups.values()].some(x=>x===0n))throw Error('no single separator');
console.log(n,count,[...differences].sort((a,b)=>a-b));
```

A sibling test for the [depth-21 equal-height pair](https://github.com/eliottcassidy2000/abstract-structures/blob/9cd89fa592b8df9bcf2288a4c5e35022653ff0fb/abstract-concepts/gilbreath-translated-first-hit-21-and-minimal-interloper-wheel.md): the two-exception budget is already used, so a right extension can add only ordinary gap 2,4,6,8. These exhaust a required residue system modulo 3,11,7,3 respectively. No new guard prime can repair a *required-site* covering obstruction in that direction. On the left, the only admissible one-column extension adds gap 6 (gaps 2,4,8 exhaust mod 3,7,3 respectively). That new column is already hot in row zero, so it is not a delayed-first-hit extension. It would be a different question to add a two-column collar or relax the exception budget.

These are interior observation and admissibility results, not a first-hit bound for the prime-2 wall.

## Two exact continuations on the old minimum guard, then a forced stop

The preceding two-exception obstruction is sharp in the exception budget. Allow **one** more ordinary gap above eight. On the right the only admissible first extension (among gaps 2,4,…,14) is **10**: the shorter four are excluded above, and 12,14 exhaust mod 5,3 respectively. The old unique minimum wheel (x \equiv 269567 \pmod{930930}) already makes the new site at offset 126 a unit, and guards the four new interlopers at offsets 118,120,122,124 by 3,11,7,3, respectively. Append **6** next: offset 132 is a unit and offsets 128,130 are guarded by 5,3. Both extended sets pass the full admissibility test; it suffices to check primes through 23 because they have at most 26 required sites.

No smaller guard product can work for either extension: restricting any guard for the longer word to the old interval gives a guard for the old word. Thus the **same unique minimum modulus and phase** persist twice. The left edge at depths 20–24, as available, is `0,2,0,2,2`; first hit remains 21 and the two new apices are 2. In particular they are not new first hits. A third extension on this modulus is impossible even if the size cap and exception budget are removed: the next even unguarded offset on the unique phase is 134, which therefore has to be a required site. But the enlarged required set would occupy all 17 residue classes mod 17. Thus any further admissible continuation needs a strictly larger guard product (if one exists). This does not exclude continuations on another wheel or assert occurrence on actual primes.

The arithmetic check uses the original required offsets listed in the linked depth-21 card. Append 126 and 132, check their residues against the six odd wheel primes, and carry out the same occupied-residue test for all primes up to the number of required sites. For the failure, include 134; the occupied residues modulo 17 are exactly all of 0 through 16.

Parallel independent checks of the noisy-span budget: [Littlewood](https://github.com/eliottcassidy2000/math/blob/357168c8a1bec990daced41e5226f7a11a999dc0/research/littlewood-gilbreath-noisy-span-residues-sharp-three.md) supplies an actual-prime witness for the displacement 12; [Mordell's audit](https://github.com/eliottcassidy2000/math/blob/35e0b9b7e3a18639d155312c72372ae18540fb56/research/gilbreath-pinned-noisy-span-exact-residue-budget.md) strengthens the mixed read to full word recovery in its width range when the added bit is trusted. The mixed read above budgets the error across all three reports, and only claims label recovery.

## Full-word mixed-error upgrade

Drop only `j===k ||` from the filter in the replay. Now count every distinct pinned pair, regardless of label. Its absolute span differences still belong to exactly {4,8,12}, and the intersection test still succeeds for every nonsingleton pinned transcript. At widths 1–11 the numbers of such transcripts are `0,0,8,10,19,12,6,8,4,2,2`; none survive from 12 onward. Hence the same two residues and one transcript-selected second bit recover the **whole half-gap word** when any one of the three reports is wrong, not only the first-hot label. The lower bound of three worst-case fresh reports still follows from the actual width-3 pair. This shares the joint fault budget of the preceding theorem: there is not permission for a separate error in the trusted transcript.
