# Rule 126: joint live-column counts are a Gray-code incidence law

The [domino factorization](https://github.com/eliottcassidy2000/math/blob/4f89d723af2c0f4973e2b7d87807706725ab80c0/research/rule126-domino-pascal-exact-single-seed-and-fixed-columns.md) produces the [individual Stern column counts](https://github.com/eliottcassidy2000/math/blob/d95f903cfe5f70395b598437d860a3cc3837baaf/research/hardy-rule126-stern-hyperbinary-fixed-column-counts.md). The missing quantity is joint occupancy: how many distinct columns are live on the *same* row? The answer is an affine address condition over the two-element field. This is a nonlinear Rule 126 control, not a Rule 30 reset.

Let (D_x) be the backward offsets d in a sufficiently large dyadic time block at which fixed column x is live, for x≥0. The known exact predicate is (d\le x) and (d\,\&\,\lfloor(x-d)/2\rfloor=0). Fix an aligned block of spatial sites (x=2^k n+q), (0\le q<2^k), and take the time block long enough for every site there. Write (d=2^k e+r), (0\le r<2^k).

**Exact incidence.** Offset d is live at some site of the spatial block iff (e\in D_n). For each such e and each r it lights **exactly (2^{k-\operatorname{popcount}(r)})** sites. More precisely, at a site x impose one equation for each set bit (r_j=1):
```
x_j XOR x_(j+1) = 1 XOR d_(j+1).
```
The top carry uses (x_k=n\bmod 2) and (d_k=e\bmod 2). Thus the spatial live address set is an affine subcube in the low Gray coordinates, even though the original rule is nonlinear.

In particular the simultaneous intersection of all the columns in the block is (2^kD_n). The union of the live offsets is the complete collection (2^kD_n+[0,2^k-1]). Exactly (|D_n|\binom{k}{j}) offsets illuminate (2^{k-j}) sites. The total number of live column/offset pairs is (|D_n|3^k); the total number of simultaneous unordered pairs of distinct columns, counting a pair again on each common live row, is **(|D_n|(5^k-3^k)/2)**. The 3^k single-incidence count is also consistent with the [independent Stern–Brocot control](https://github.com/eliottcassidy2000/math/blob/2cabe41cf4b32fcfbd30a2248c262decc8a2cc26/research/rule126-dyadic-live-column-stern-brocot-count.md).

## Binary step and arbitrary joint queries

For (x=2u+b), (d=2v+a), the even branch a=0 reduces exactly to (v\in D_u). For a=1, the least bit of ⌊(x-d)/2⌋ must be zero. Thus (b=1\oplus(u\bmod2)\oplus(v\bmod2)); under this condition the rest of the bit test is again (v\in D_u). For b=0 this parity condition also excludes the inadmissible endpoint v=u, so the inequality has not been dropped. Iterating gives the Gray constraints above. Since x_k is fixed, the map from low ordinary bits to low Gray bits is bijective. Fixing one Gray coordinate per 1 in r proves the multiplicity.

For any nonempty chosen subset of columns in the aligned block, compute their Gray bits. If they disagree at j, a common offset must have d_j=0. If they agree with common bit g at j, d_j=1 is allowed precisely when the already chosen d_(j+1) equals 1 XOR g. Read down the k positions with a two-state count on that higher bit, initializing it separately for the even and odd members of D_n. This gives the common live-offset count for *any* chosen set without enumerating offsets or spacetime. The full rows are not independent; the subcube equation specifies the dependence.

## Replay

```js
const D=x=>Array.from({length:x+1},(_,d)=>d).filter(d=>!(d&((x-d)>>1)));
let checked=0;
for(let n=0;n<20;n++)for(let k=0;k<=7;k++){
 const K=1<<k, M=new Map, parent=new Set(D(n));
 for(let q=0;q<K;q++)for(const d of D(K*n+q)){
  if(!parent.has(d>>k))throw Error("coarse address");
  for(let j=0;j<k;j++)if((d>>j)&1){
   const x=K*n+q;
   if((((x>>j)^(x>>(j+1))^(d>>(j+1)))&1)!==1)throw Error("Gray bit");
  }
  M.set(d,(M.get(d)??0)+1);checked++;
 }
 for(const e of parent)for(let r=0;r<K;r++){
  let w=0;for(let s=r;s;s&=s-1)w++;
  if(M.get(e*K+r)!==2**(k-w))throw Error("joint count");
 }
}
if(checked!==383760)throw Error("check count");
```
