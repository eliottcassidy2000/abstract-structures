# Exact omission parity rank at every contiguous width

This closes the remaining light, non-dyadic regime of [Weil's formulas](https://github.com/eliottcassidy2000/math/blob/f5c75235f55828ab017247e6130168a46b745a14/research/weil-gilbreath-omission-rank-closed-heavy-and-dyadic.md), using [Heraclitus's path basis](https://github.com/eliottcassidy2000/math/blob/7388a9ae3c01f0b00f861115708ae0b982a49a0c/research/heraclitus-gilbreath-fixed-order-omission-coefficient-rank-path.md). The input has N+1 normalized point parities, endpoints retained, omission order m>=1, and retained width S=N-m>=1. Write L=lowbit(S). For each set bit b=2^j of S let u_b count the set bits strictly above b. Then

```
m >= S: rank = S - (m mod 2)
m <  S: rank = S - (m mod 2) + [m<L]
               - sum_{b a set bit of S} 2^u_b * max(0,b-(S mod b)-m).
```

There is one term per set bit, not one per submask. At S=42 the first eight ranks are 7,14,16,20,22,26,26,28. Exhaustive literal comparison with the previously published interval/base algorithm passed 62,125 (S,m) cases: 1<=S<=350 and 1<=m<=S+2.

### Missing edges

Use e_i+e_{i+1} for the marked path edges. For m<S and p=ceil(m/2), the candidate envelope is i=p,...,N-1-p. In the left flank i<m, the submask test interval is [0,2i-m], clipped above at S, so every envelope edge there is present. Reflection gives the right flank. In the middle m<=i<=S-1 the test interval for a submask of S is exactly [i-m+1,i]. Thus two consecutive submasks s<s' leave the missing interval [s+m,s'-1] if nonempty. As the submask counter advances, a carry at set bit b resets all lower set bits, hence yields a gap b-(S mod b), with multiplicity 2^u_b. Subtract the resulting losses from the S-(m mod 2) envelope edges.

### Extra basis direction

All base marks lie at vertices p,...,N-p. For i<=m they are selected by 2i-m being a submask of S+1. For i>m they are selected by i being a submask of S. Put A(x)=the parity of the number of submasks of S at most x. For any cut e in the middle (m<=e<=S-1), the prefix parity of the base marks through e equals A(e):

* For even S, submasks of S+1 come in pairs (t,t+1) for t a submask of S. Taking the member with parity m and at most m counts exactly the t<=m, canceling A(m).
* For odd S, all submasks of S+1 are even. When m is odd there are no left marks, and A(m)=0 by (t,t+1) pairing of submasks of S. When m is even, prefix counts of submasks of S+1 are odd exactly on the blocks [t,t+lowbit(S+1)-1], with t a submask of S+1-lowbit(S+1). Their union is exactly the submask set of S; at even m this criterion is also precisely A(m)=1.

The same prefix formula at e=S gives even total parity. A missing cut splits off an odd prefix precisely when it lies in a lowbit pair interval [t,t+L-1], t a submask of S-L. Between the consecutive submasks t and t+L, the missing cuts start at t+m. Such an odd cut therefore exists exactly when m<L. This is equivalent to the base being independent of the path edges.

### What was lost

The dimension is of the linear parity observation. It does not determine integer overflow, as shown by the [zero-parity synthetic omission construction](https://github.com/eliottcassidy2000/math/blob/d399c07eb339fa43ab1fb2ef5c08e713c2a56011/research/cauchy-gilbreath-symmetric-all-order-omission-and-zero-parity.md). Nor is this a formula for arbitrarily gapped allowed positions; those have [independent strip ranks](https://github.com/eliottcassidy2000/math/blob/833bd27b8ebbf9345e43ee41840f741d464d1642/research/heraclitus-gilbreath-gapped-omission-pascal-strip-ranks.md).

```js
// Exact with BigInt; valid for 1 <= m and 1 <= S.
function rank(S,m){
  if(m>=S)return S-(m&1n);
  const L=S&(-S);
  let r=S-(m&1n)+(m<L?1n:0n);
  for(let b=1n<<(BigInt(S.toString(2).length)-1n),u=0n;b;b>>=1n)
    if(S&b){const d=b-S%b-m;if(d>0n)r-=(1n<<u)*d;u++;}
  return r;
}
```
