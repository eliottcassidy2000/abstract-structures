# The low-bit clock for two-spike overlap is observable and minimal

[Lagrange's local compiler](https://github.com/eliottcassidy2000/math/blob/a962d4ef3b652baf20c61283d946162d3e5b1290/research/lagrange-gilbreath-two-spike-third-pulse-and-local-residue-compiler.md) shows that the first r coarse mixed rows of the two-spike fold depend only on the low bits of the odd part of the separation. This note gives the exact converse for every fixed pair of positive integer heights A,B: **the centered overlap profile over those r rows determines precisely the same low bits.** The absolute time of first contact and the distant parts of the rows are not part of the observations. Knowing the absolute contact time would give the separation trivially.

Write the separation b=qk with q a power of two and k odd, and use the same coarse dyadic reduction as Lagrange. Write g for the largest power of two dividing both A and B, and replace heights by their quotients by g. This commutes with every absolute difference. At least one normalized spike height is odd. Place first touch at coarse time 0 and its overlap point at position 0. Let C=|B−A| after normalizing. At position −j on the first-touch row, j≥1, the height is A times binom(k,j) mod 2; at +j it is B times that bit. The central cell is C.

For each u=2^ell≤r, read one marked overlap endpoint at coarse delay u. If A is odd, use position −u, whose first-touch cone is [−u,0]. If B is odd, use position 0 with cone [0,u]. The u-th Pascal row has only its two endpoints odd. The resulting height modulo two is C mod 2 XOR the bit ell of k, since binom(k,2^ell) mod 2 is that bit. The marked cell is within the geometric overlap even if one actual coefficient vanishes. On the original time scale these observations are at delays q·u after first touch, with the marked spatial cells chosen on the corresponding replicated coarse blocks.

Thus r≥1 gives exactly 2^floor(log₂ r) profiles when k ranges over odd integers: bit zero is already known and each of the remaining floor(log₂ r) bits is read once. The lower bound of that many binary observations holds even adaptively by counting distinct profiles, and the displayed nonadaptive read bank attains it. If two residues first disagree on bit ell, every earlier centered mixed row agrees, and they already disagree by delay 2^ell. This is minimality of the phase information, not a bound for reading arbitrary integer prime-gap rows.

Three archival parallels: [E7 exponents](https://github.com/eliottcassidy2000/math/blob/f7bbf9eb7596d33b44b0b4e89cee4ff4e8a0c240/04-computation/e7_deep_structure.py) distinguish a full phase from the restricted coprime spectrum; here the marked phase is the exact quotient of the separation. [Twin-center necklaces](https://github.com/eliottcassidy2000/math/blob/a90a904bc699d5523be98693d1e1668c403f3072/05-knowledge/hypotheses/HYP-1994-twin-goldbach-necklace.md) group ordinary twin-pair sums by center; keeping only the center is useful precisely when the observation factors through it. [Binary decisions with memory](https://github.com/eliottcassidy2000/math/blob/8261e1d1545538cce4323f46c87e106b87780606/04-computation/two_is_three_s112.py) offer a way to distinguish the observed nonlinear height alphabet from the smaller state needed to reproduce it.

## Independent direct integer replay

```js
const d=a=>a.slice(1).map((x,i)=>Math.abs(x-a[i]));let ct=0;
for(let k=1;k<=79;k+=2)for(const A of [1,2,4,6])for(const B of [9,10,12,14]){
const v=(A|B)&-(A|B),useLeft=Boolean((A/v)&1);let a=Array(2*(k+40)+k+1).fill(0),j=k+40;a[j]=A;a[j+k]=B;
for(let t=1;t<=k+32;t++){a=d(a);const u=t-k;if(u<1||(u&(u-1)))continue;
const observed=(a[useLeft?j-u:j]/v)&1;
if((observed^((Math.abs(A-B)/v)&1))!==+(Boolean(k&u)))throw Error([k,A,B,u]);ct++;}}
if(ct!==3840)throw Error(ct);console.log(ct);
```
