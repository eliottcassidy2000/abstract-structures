# Exact report rates through eighteen payments on 35 buckets

Using the [weight-class LP](pascal-report-general-payment-rate.md), exact integer dual checks give a closed formula on the calibrated 35-bucket chart. With t the **maximum payment of a bad competitor**, for 1≤t≤17 the best asymptotic distance per appended XOR report is
- (35−t)/35 for odd t;
- (36−t)/36 for even t.

For odd t, cycle through the 35 singleton reports. The worst layer pays t. For even t, include the total parity once per 35 singleton reports. An even-paid competitor is hit by the total report and an odd-paid competitor is not; the worst layers are t−1 and t. These designs give the claimed lower bounds for *every* bad layer.

For the dual, use uniformly distributed bad competitors with t payments for odd t. For even t, use the t−1 layer with probability t/36 and the t layer with probability (36−t)/36, uniformly within each layer. For a report of size s the miss count on competitor layer j, among all reports of size s, is
`M(j,s)=Σ_(i even) binom(35−j,i) binom(j,s−i)`.
By symmetry it gives the same miss probability for a fixed size-s report against a uniform competitor. Check exactly that for every s=0,…,35 the dual miss rate is at least t/35 or t/36 respectively. The 612 finite integer inequalities below are an exact certificate, independent of any sampled primes. Averaging over these adversaries bounds the best worst-case distance rate for arbitrary report designs. The same check first fails at t=18, for s=2 mod 4; that is a failure of this dual, not by itself proof that the optimum changes there.

```js
const n=35,C=Array.from({length:n+1},()=>Array(n+1).fill(0n));
for(let i=0;i<=n;i++){
 C[i][0]=1n;
 for(let j=1;j<=i;j++)C[i][j]=C[i-1][j-1]+C[i-1][j];
}
function M(j,s){
 let a=0n;
 for(let i=0;i<=s;i+=2)a+=(C[n-j][i]??0n)*(C[j][s-i]??0n);
 return a;
}
for(let t=1;t<=17;t++)for(let s=0;s<=35;s++){
 const T=BigInt(t),d=C[n][s];
 const v=t%2?35n*M(t,s):T*M(t-1,s)+(36n-T)*M(t,s);
 if(v<T*d)throw Error([t,s]);
}
```

This goes through the threshold of **18 payments**, because that threshold excludes competitors paying at most 17. No finite-prefix optimum past the known cases is asserted. These are report-channel rates after the bucket values are computed; they do not insure missing raw prime bits, and they are not a proof about the wall.
