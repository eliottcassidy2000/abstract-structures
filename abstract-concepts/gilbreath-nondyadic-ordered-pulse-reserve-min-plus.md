# Non-dyadic pulse reserves: a Pascal recursion certifies 158 capped appends

The [dyadic reserve count](https://github.com/eliottcassidy2000/abstract-structures/blob/9e7042f5d952011d8f0c200d866407a0dd70194f/abstract-concepts/gilbreath-dyadic-batch-exact-pulse-reserve.md) splits into residue chains when the batch length is a power of two. For **arbitrary** (r), the worst retained reserve can still be computed exactly, using the [weighted Pascal-kernel reduction](https://github.com/eliottcassidy2000/math/blob/f7633d194bff10e5d72b3580ca6447f32972a7cf/research/gilbreath_pascal_pulse_budget_20261214.md). No enumeration of all (2^r) possible phases is needed.

Fix a cooling depth reached by the [shared pulse criterion](https://github.com/eliottcassidy2000/abstract-structures/blob/42775245446f16504d6c437736c22f51982e1e0c/abstract-concepts/gilbreath-shared-binary-suffix-many-capped-appends.md). Let (b) be the remaining old binary tape and (y) the new (r)-th edge suffix (length (|b|+r)). Then (Delta^r y=b), where (Delta=1+E). All initial (r)-bit phases of (y) are attainable by capped append values: parity propagates by an invertible affine triangular map until the cooling depth, and the temporal initial-window map is also invertible. Therefore minimizing over all binary integrations gives an exact worst case on the specified suffix.

## Formula

First form a particular solution by integrating successively at each set power-of-two bit (a) in (r). To invert (Delta^a=1+E^a), set the first (a) bits of the new tape to zero and use `x[j+a]=x[j] XOR y[j]`. These integrations commute as equations, which is sufficient; no claim is made that their zero-seed solution maps commute.

Let (L) be the smallest dyadic integer at least (r). All differences of solutions lie in the kernel of (Delta^r); they are (L)-periodic since (Delta^L=1+E^L). Fold each position of the particular solution into its class modulo (L), charging (C_i(0)) and (C_i(1)) for the count of ones with that class kept or flipped. Every cost is an integer. On a period of length (L=2m), split the homogeneous addition as ((u,u\oplus v)). Then:
- If (r\le m), (v=0) and (u\) is in the same order-(r) kernel on period (m). Add the two site costs pointwise.
- If (r>m), (u) is completely free and (v\) is in the order-((r-m)) kernel. At each paired site try the two (u_i) independently, giving cost (\min(C_i(0)+C_{i+m}(v_i),C_i(1)+C_{i+m}(1\oplus v_i))).
- At (r=0) keep all bits; when (r=L) every period bit is free, so take independent minima.

The recursion halves the period each time and takes (O(L)) work after folding. Particular integration and folding take (O((|b|+r)(1+\operatorname{popcount}r))) operations. The finite suffix is covered because a recurrence of order (r) with leading coefficient 1 is determined by its first (r) bits; any difference extends uniquely to its homogeneous period.

## Actual prime checkpoints, cap 64

All candidate first-batch sizes admitted by the initial count certificate were tried. For each, the cutoff depth is the earliest certified by that count bound. The listed maxima are for this *two-stage method*, not absolute safe limits.

| Anchor | One-stage certificate | Best dyadic first batch total | Best first batch (all sizes) | Exact reserve | Second batch | Total |
|---:|---:|---:|---:|---:|---:|---:|
| 50,021 | 34 | 42 | 15 | 1,830 | 31 | 46 |
| 100,003 | 63 | 71 | 15 | 4,020 | 63 | 78 |
| 299,903 | 127 | 142 | 62 | 8,708 | 96 | **158** |

At 299,903, the other maximizing splits in this search are (63+95) and (95+63). The 62 choice cools by depth 7,915, with 3,937 old ones spent. Cross-checked every dyadic reserve against the residue-chain formula on these anchors and all 1,792 cases consisting of an eight-bit tape and (1\le r\le7) by literal enumeration of its (2^r) seeds.

```js
function minimum(C,r){
 if(!r)return C.reduce((s,c)=>s+c[0],0);
 if(r===C.length)return C.reduce((s,c)=>s+Math.min(...c),0);
 const m=C.length>>1,W=[];
 for(let i=0;i<m;i++){
   const [a,b]=C[i],[c,d]=C[i+m];
   W.push(r<=m?[a+c,b+d]:[Math.min(a+c,b+d),Math.min(a+d,b+c)]);
 }
 return minimum(W,r<=m?r:r-m);
}
function orderedReserve(b,r){
 let y=b;
 for(let a=1;a<=r;a*=2)if(a&r){
   const x=new Uint8Array(y.length+a);
   for(let j=0;j<y.length;j++)x[j+a]=x[j]^y[j];
   y=x;
 }
 let L=1;while(L<r)L*=2;
 const C=Array.from({length:L},()=>[0,0]);
 for(let i=0;i<y.length;i++)C[i%L][1-y[i]]++;
 return minimum(C,r);
}
```

For the prime replay, use the previous card to form the old right edge, try every positive (r) whose pulse price is less than its suffix count, and call `orderedReserve(B.slice(t,n+1),r)` where the code's (n) is the last old index. Compute the second length by the same shared-guard inequality. This advances a finite ordered first-hit certificate, not an induction that indefinitely regenerates the phase reserve on real primes.
