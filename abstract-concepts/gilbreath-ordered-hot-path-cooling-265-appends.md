# Ordered hot paths cool the first 32 edges early and certify 265 appends

At the actual prime **299,903**, keep future half-gaps capped at 64 and start the depth clock at the old binary suffix (absolute depth 8). The uniform pulse-price schedule tops out at [248 appends](https://github.com/eliottcassidy2000/abstract-structures/blob/037e6ac929bdd4886691364085cb082761c6d950/abstract-concepts/gilbreath-unrestricted-multistage-schedule-248-appends.md); [exact small-width prices](https://github.com/eliottcassidy2000/math/blob/24b556535fd4be82676544d5e1a4c3b96467e49c/research/cauchy-gilbreath-small-width-cooling-prices-249-appends.md) give 249. A different change pays for each part of a hot path using the actual ordered parity word instead of its total pulse count. It cools the first 32 new edges by relative depth **850**, rather than **5,102** from the original uniform count. With ordinary pulse scheduling thereafter, this certifies **265** capped appends in order.

## Proof of the ordered path cutoff

Number the new strip columns (j=1,2,\ldots) outward from the given binary input, and retain parity from the original tape. If a cell is hot, follow its larger actual parent backwards. The total of sibling heights on the path is at most (64-2=62). Viewed forwards, a path has vertical segments and can move outward from (j-1) to (j) at most once per column. A vertical segment at column (j) and times ([a,b)) pays actual heights of column (j-1). Their parity is a ((j-1))-fold binary integration of the original boundary, even if their integer values are not yet binary. Its exact minimum weight on ([a,b)) is the [linear-period folded reserve](https://github.com/eliottcassidy2000/abstract-structures/blob/45029df2b68d88129234201d866407a0dd70194f/abstract-concepts/gilbreath-nondyadic-ordered-pulse-reserve-min-plus.md), used here as a **lower** bound on the integer toll.

Let (F_j(m)) be the latest end time that the relaxed path can reach at column (j) with toll at most (m), (0\le m\le62). Set (F_0(m)=-1). For every split (u\le m), enter at (a=F_{j-1}(u)+1), pricing the diagonal move at zero, and binary-search the latest (b) whose vertical window weight is at most (m-u); take the maximum. The direct launch at time zero is also allowed, and is dominated by a later entry with no more budget (the split (u=0) suffices to account for that option). Later entry only removes nonnegative pulse costs from the query interval, so earlier entries of the same toll need not be kept. Independently minimizing phases on each segment and ignoring diagonal tolls intentionally relax the integer problem. They can prolong the model path but cannot exclude any actual hot path. Thus after (1+\max_{j\le d}F_j(62)) the entire width-(d) strip is binary.

For the scanned old suffix, the relative cutoffs for widths (1,2,3,7,15,31,32) are (129,138,161,222,363,817,850). This is **not** an exact last-hot-time claim. It is a stronger sufficient cutoff for this ordered tape.

## Certified extension schedule

Once the first 32 new edges are binary at relative depth 850, apply the [earliest-depth scheduler](https://github.com/eliottcassidy2000/abstract-structures/blob/037e6ac929bdd4886691364085cb082761c6d950/abstract-concepts/gilbreath-unrestricted-multistage-schedule-248-appends.md) with this additional initial state. The following columns are batch size, cumulative append count, relative depth, guaranteed vertical pulse count, and ordinary strict threshold. The first line instead uses the ordered hot-path proof.

```
32	32	850	path
15	47	2245	616	615
15	62	3709	616	615
15	77	5209	616	615
15	92	6744	616	615
15	107	8318	616	615
15	122	9863	616	615
15	137	11466	616	615
7	144	12289	276	275
15	159	13942	616	615
15	174	15604	616	615
15	189	17282	616	615
15	204	18995	616	615
15	219	20739	616	615
15	234	22503	616	615
31	265	26193	1488	1487
```

## Replay outline

Build (B) exactly as in the linked shared suffix certificate. For each (j), construct a particular binary integration of order (j-1) as in the folded reserve card; form its per-residue prefix counts, so a window query folds only its own times. Use this query for `weight(a,b)` below. The query can use the full available parity word, even before the integer cells cool. The upper horizon here is the original suffix length (N=25979).

```js
let F=new Int32Array(63).fill(-1), late=-1;
for(let j=1;j<=32;j++){
 const weight=makeFoldedWindowCounter(B,j-1);
 const G=new Int32Array(63), cache=new Map();
 for(let m=0;m<=62;m++)for(let u=0;u<=m;u++){
   const a=Math.min(N,F[u]+1), c=m-u, key=64*a+c;
   if(!cache.has(key)){
     let lo=a, hi=N+1;
     while(hi-lo>1){
       const b=(lo+hi)>>1;
       if(weight(a,b)<=c)lo=b;else hi=b;
     }
     cache.set(key,lo);
   }
   G[m]=Math.max(G[m],cache.get(key));
 }
 F=G;late=Math.max(late,F[62]); // late+1 is a certified binary cutoff
}
```

The extension past 249 does not use lower caps in selected slots. It is an ordered-boundary improvement on a known finite prime prefix. It still does not show how prime arithmetic produces these guards indefinitely.

## Extending the ordered first stage: 281 appends

Running the same first-stage path recursion through width 192, then feeding each certified entrance time to the threshold scheduler, gives a stronger finite certificate of **281 capped appends**. The maximizing first stage in this search uses width 99: its ordered path upper bound on hot time is 5430, so all 99 edges are binary at relative depth 5431. The remaining schedule is:

```
99	99	5431	path
15	114	6966	616	615
15	129	8557	616	615
15	144	10139	616	615
15	159	11784	616	615
15	174	13514	616	615
31	205	17067	1488	1487
15	220	18856	616	615
15	235	20639	616	615
15	250	22408	616	615
31	281	26119	1488	1487
```

The columns have the same meanings as above. This is a guarantee from an expanded initial-stage search, not an optimum over uses of ordered cooling at later stages. Some checks on the first-stage cutoff function are: 62 edges by 2359, 95 by 5034, 127 by 8669, and 192 by 19207. All depths are relative to the start of the original binary suffix.
