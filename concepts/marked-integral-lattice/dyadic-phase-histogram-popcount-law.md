# Dyadic phase histograms price frozen Newton repairs by popcount

Extend the [minus-one flip bound](https://github.com/eliottcassidy2000/math/blob/2b52dbb219fcd881e9ac5e4ff7482166557025d0/research/gilbreath-odd-newton-payment-sharp-parity-support.md) and the [quarter-turn axis bound](https://github.com/eliottcassidy2000/abstract-structures/blob/638623500451c2da07a517c98ddd8897624e44a4/concepts/marked-integral-lattice/frozen-newton-odd-payment-exact-dyadic-flip-budget.md). This bound is about signed switches on distinct frozen sites. It does not assume that a given prime board offers those sites.

Let ζ have order 2^k, N=2^(k−1), k≥1, π=1−ζ. Suppose the signed integer switch polynomial has the factorization

    P(z) = (z−1)^r ∏_{j=1}^{k−1} Φ_{2^j}(z)^{s_j} R(z),   R(1) odd.

The rth Newton payment then has valuation Σs_j. Put E=r+Σ 2^(j−1)s_j, and write E=qN+b, 0≤b<N. The valuation at π of P(ζ) is exactly E. The **minimum phase histogram ℓ¹ size at this valuation** is

    2^(q + popcount(b)).

It follows that the physical flip count is at least this large. Sharpness in the phase histogram is not sharpness subject to the original root multiplicities and distinct-address constraints; invisible flips may be necessary, as in the quarter-turn result.

## Proof

The Φ_{2^j} are 1+z^(2^(j−1)). For each j<k, (1−ζ^(2^j))/(1−ζ^(2^(j−1))) has π-valuation 2^j−2^(j−1). To see those valuations directly, factor 1−ζ^(2^j) into 2^j terms (1−ζ^a) with a odd; every term is an associate of π. Also 2 is an associate of π^N, by the product of the N primitive-root conjugates. The residue of R(ζ) mod π is R(1) mod 2, hence a unit.

Write P(ζ)=Σ_{j=0}^{N−1} c_j ζ^j in its integral basis. Each flip contributes ±1 to exactly one coordinate (reduce the exponent mod 2N and use ζ^N=−1). Thus F≥Σ|c_j|. Divide all coordinates by 2^q. The result has exact π-valuation b. In the ring mod 2, `F₂[z]/(z−1)^N`, its coefficient vector therefore has exact root multiplicity b.

For length N binary words with exact multiplicity b at 1, the least Hamming weight is 2^popcount(b). Induct on N=2m. Split f=A+z^mB=(A+B)+(z−1)^mB. If b<m, then A+B has exact multiplicity b and wt(A)+wt(B)≥wt(A+B). If b≥m, then A=B, and f has twice the weight of B, whose exact multiplicity is b−m. The base N=1 is immediate. Equality is attained by (1+z)^b over F₂, and the integer polynomial ∏_{j : bit j of b=1}(1−z^(2^j)) realizes the same weight and exact π-valuation without wrapping, since its degree is b<N. Multiplying by 2^q attains the claimed minimum for integer histograms.

## Sharp physical example at the eighth root

At (r,s₁,s₂)=(4,1,1) the formula gives E=7, N=4, so q=1 and b=3. The histogram itself forces eight flips. Take

    add  0,6,7,13
    drop 1,3,10,12.

The first four ordinary Newton readings vanish; the quartic payment is 60. P(−1)=P(i)=0, but P′(−1)=32 and P′(i)=8+8i, so those phase roots are simple. Its paired eighth-root coefficient vector is (2,−2,−2,−2), with no invisible flips. Notice the distinction from requiring *two* alternating moments and no i mark, which costs 12 flips at the same payment valuation.

Among eight-flip masks the span **13** is minimum and the witness is unique up to translation and swapping signs. The following finite check verifies the sharper span claim. For the two simple phase roots, balancing residue counts in all four classes is necessary and sufficient given zero mass: P(−1)=0 equalizes the alternating sums, and P(i)=0 balances opposite classes. Requiring quartic difference 4 mod 8 then forces both marked roots to be simple since each extra factor of Φ₂ or Φ₄ would contribute another 2 to the payment.

```js
for(let N=8;N<=14;N++){
 const B=new Map(),hits=[];
 for(let a=0;a<N;a++)for(let b=a+1;b<N;b++)
 for(let c=b+1;c<N;c++)for(let d=c+1;d<N;d++){
  const v=[a,b,c,d], key=[v.reduce((s,x)=>s+(1<<(3*(x%4))),0),
    ...[1,2,3].map(j=>v.reduce((s,x)=>s+x**j,0))].join(",");
  const q=v.reduce((s,x)=>s+x*(x-1)*(x-2)*(x-3)/24,0), t=B.get(key)??[];
  for(let [w,p] of t)if(Math.abs(p-q)%8===4&&!v.some(x=>w.includes(x)))hits.push([w,v,p-q]);
  t.push([v,q]);B.set(key,t);
 }
 console.log(N,hits);
}
```

Archive transfers: the binary split is the same algebra behind the [physical Pascal subcube bank](https://github.com/eliottcassidy2000/math/blob/70bfdcac6eff440096524c647d9875a3b2d08307/research/gilbreath-dyadic-handoff-physical-dual-endpoint-bank.md); the [uniformizer-depth ladder](https://github.com/eliottcassidy2000/absolute-shtuka/blob/df79e8e81e058cf6ee21ccfdb6051265559e3dff/sources/project03-dyadic-quadratic-uniformizer-depth-object-arrow-ladder.md) cautions that a sharp observation of valuation does not determine the lifts; and the [named seam atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-computation/named-seams-resolutions-and-neutral-guard-fibers.md) separates matching the aggregate phase from reusing a concrete address. No construction of an absolute shtuka is implied.
