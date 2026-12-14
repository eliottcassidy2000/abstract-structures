# An exact two-block Pascal price can exceed every three-read projection price

Combine the [one-slot XOR word metric](gilbreath-phase-word-pulse-metric.md) with the [two-block XOR toll](https://github.com/eliottcassidy2000/math/blob/c5fec7e7a2d1b5223a3973a9f9449b8fe2f4eb20/research/gilbreath_two_block_lucas_xor_toll_certificate_20261214.md). If D is the low Lucas bank, the correct two-block bank on one shared high slot is

    {(g,0),(0,g),(g,g): g in D}.

This is the exact word metric of the relaxed two-block read, not an assertion that every block choice is legal for a moving pulse. A pulse lands in one slot and uses the same marked gate in the two blocks it reaches. The shortest word in this joint dictionary is therefore a lower bound on required pulses, and summing these costs across slots is safe. Compare this with the projection bound ceil((d(a)+d(b)+d(a XOR b))/2), which is also safe but can choose incompatible minimizing gates for the three reads.

For P=16,r=8, read the W=8 phases in reflected order as in the one-slot card. The bank has 50 nonzero words. With phase zero as the least significant bit, a=7,b=74 gives all three marginal costs 2, but joint cost 4, not 3. The discrepancy occurs on 11,616 of the 65,536 ordered pairs. The marked tournament XOR comparison is still exact in each marginal; what has to be kept is the *same* gate in its two occurrences.

The [short-range Newton transfer](https://github.com/eliottcassidy2000/math/commit/e5cacd21ce684babd1ec500eb7ee42317bae6caa) also applies to this paired bank: replace one pending bit per coefficient by a two-bit block label, and at each gate allow labels 01,10,11. The state count is then at most 4^r rather than 4^W when r is small. This is a complementary regime to the explicit Cayley replay below.

## Actual prime checks

For every candidate s,w, transform two aligned M-blocks and add joint prices slot by slot. The minimal joint total at P=16,M=512,r=8 is 1,540, versus a minimum 1,457 for the separate projections. In fact on *every* candidate (s,w) the joint price adds at least 57. Reading the first 24,592 odd-prime signs certifies at least 1,531 odd siblings for routes to the newest nine gaps at every n≥24,600. The first-failure collar turns that into a necessary prime gap of at least 3,066 when the last earlier black depth is at most 8.

At P=32,M=512,r=24, the same comparison raises 1,441 to 1,468 pulses, or 1,443 odd siblings at n≥49,208. The gain is at least 20 on every candidate. At P=64,M=1024,r=56, the same 57-word bank raises the pulse floor from 2,887 to 2,963, and adds at least 44 on every candidate. It certifies 2,906 odd siblings for the newest 57 gaps at n≥196,728. These remain fixed-width.

Replay: take the one-slot card's dictionary D and packed transforms C. Extend the sieve to P(3M+1) labels and each C[y] through the last sliding window over 3M+1 time rows. At each candidate (s,w) read the two words a,b as in that card, with starts w and w+M. Use the following in place of the slotwise single-block cost.
```js
function pairPrice(bank,W) {
 const L=1<<W,dist=new Int16Array(L*L).fill(-1),q=new Uint32Array(L*L);
 const gen=[...bank].flatMap(g=>[g,g*L,g*(L+1)]);
 dist[0]=0;let n=1;
 for(let i=0;i<n;i++)for(const g of gen){
   const j=q[i]^g;if(dist[j]<0){dist[j]=dist[q[i]]+1;q[n++]=j;}
 }
 if(n!==L*L)throw Error("unspanned slot");
 return (a,b)=>dist[a+L*b];
}
```
