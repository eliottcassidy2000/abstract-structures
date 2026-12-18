# Prime-start rarity with selectable hub endpoint reads

Begin with the [shared-endpoint growing-depth sieve](https://github.com/eliottcassidy2000/math/blob/496fb7a636b839005cf97b48edc18abd4fd89586/research/littlewood-gilbreath-dilated-hub-growing-depth-prime-rarity.md) and the [mandatory-offset ledger](../concepts/fixed-fiber-ledger/gilbreath-hub-mandatory-offset-clock.md). One need not choose between using only the endpoints shared by all tapes and naming the entire tape. Partition the choices of each independent block, and sieve only the endpoints common to a part.

**Bound.** Let N_m(X) count starting primes of actual consecutive-prime runs of the dilated cap-291 hub shape below X, with any dilation and word choices. Take r≤m, with log log X≤r≤(log X)^α for any fixed 0<α<1, or more generally r→∞ in that upper range when stating the count, not its normalized fraction. Put R=60060r, z=(log X)/4 and λ=log(log z/log R). Define
```
g₂(λ) = min(1, 2 exp(−5λ)),
g₃(λ) = min(1, exp(−4λ)+exp(−9λ), 3 exp(−9λ)),
B(λ) = 143λ − 2 log g₂(λ) − 3 log g₃(λ).
```
Then N_m(X) ≤ O(log X) + O(X exp[−(1/2−o(1))r B(λ)]). In particular, when m≥c log log X for a fixed c>0, the fraction of starting primes is at most
```
exp[−(90c+o(1)) (log log X)(log log log X)].
```
This improves 143c/2 in the common-endpoint sieve. There is also an intermediate grouping regime: when 0.1126612006… < λ < (log 2)/5, sieve two groups in each ternary block (one best pair and one singleton), but do not split the binary blocks. These choices minimize the cost within independent block partitions, not over arbitrary sieves.

**Proof.** For fixed start, dilation d and chosen cell of the product partition, every endpoint shared by that cell has prime value x+da. The 143r+1 mandatory offsets are all retained. For given part in one choice block add just the optional offsets common to all choices in that part. At a prime R<p≤z not dividing d, retained offsets are distinct mod p. CRT bounds starts above z for this cell by 2X exp(−k Σ1/p), where k is its retained endpoint count; the prime number theorem bounds the CRT modulus by X^(1/2). [Mertens' estimate](https://web.williams.edu/Mathematics/lg5/mertens.pdf) gives the full sum λ+O(1/log R) on (R,z]. Uniformly for d below Y=exp(r B(λ)/2), factors of d remove at most log Y/(R log R)=O(λ/log R) from the sum, since B is at most 180λ. Thus each cell contributes 2X exp(−λk+o(rλ)), with the error uniform, even if λ grows. Sum the exponential weights across cells: endpoints outside mandatory joints occur in just one block, so the sum factors. A ternary choice has nine optional offsets, a best pair shares four, and the triple has none; a binary choice has five and the pair none. There are three ternary blocks and two binary blocks per return. The optimized sum is exactly exp(−λ)exp(−rB(λ)); the uniform error can be taken outside. Sum over d≤Y. For d>Y, disjoint first prime gaps each spend length at least Y, so at most X/Y starts exist. The small primes ≤z add O(log X).

At r=ceil(c log log X), the hypotheses in the count hold, λ~log log log X and full splitting minimizes both sums. Then B(λ)=180λ−log 108. The cost of naming the tape is only log 108 per return, lower order than the 37 extra endpoints gained per return. After division by π(X), the extra factor log X again costs only a lower-order term.

**Local data replay.** Generate `blocks` from the [pinned five-block source](https://github.com/eliottcassidy2000/math/blob/97d9112c5e8921cc5d35df01e1e93cdf74ef31e0/research/gilbreath-cap291-hub-five-blocks-exact-next-prime-clock.md), then check:
```js
const t=[];
for(const Q of blocks.filter(x=>x.length>1)){
 const common=new Set(Q[0].filter(z=>Q.every(L=>L.includes(z))));
 const g=(I)=>new Set(Q[I[0]].filter(z=>!common.has(z)&&I.every(i=>Q[i].includes(z)))).size;
 t.push(Q.length===2?[g([0]),g([1])]:
   [g([0]),g([1]),g([2]),g([0,1]),g([0,2]),g([1,2])]);
}
if(t.map(x=>x.join()).join(";")!=="9,9,9,4,0,4;9,9,9,4,0,4;5,5;5,5;9,9,9,4,0,4")
 throw Error("optional offsets");
```
This is a rarity bound on actual starts of a specified dilated shape, not a bound on the longest such run or on the leading Gilbreath row.
