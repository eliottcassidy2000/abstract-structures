# Every endpoint in a 16,385-wide prime band passes the odd-cell budget

This extends the [single-anchor transport certificate](https://github.com/eliottcassidy2000/math/commit/9bc990f74f768f4e9ce3f1d16a622052e545d97f), which covered a sparse set of later terminal ranks. A grid of 257 measured anchors now covers **every** endpoint n from 32,768 to 49,152 inclusive. At each endpoint the paying band of [§10 of the independent-wheel paper](https://arxiv.org/html/2612.17568v1#S10) contains at least 129 odd cells, versus largest normalized gap 56 through the whole band. For most endpoints only their earlier anchor's Pascal transform is read. This is a finite actual-prime parity certificate, not a certificate for the magnitude condition in §10 or a proof of Gilbreath.

Choose anchor n₀ divisible by 64 and measure starting at depth-label ceil(min(n₀+63,49152)/2)+1. Every n=n₀+h in that block is covered by the transport: old odd cells require a later witness among offsets that are binary submasks of h. The band stays within the later paying range. Since 0≤h≤63 there are at most 64 submasks. The measured count never drops below 8,211, so the transferred minimum is ceil(8211/64)=129. This is an application of the four-vertex XOR transport, with each input mark counted once before charging possible reuse across witnesses.

```js
const N=49152, L=670000, lo=32768, s=new Uint8Array((L>>1)+1), p=[];
for(let x=3;x*x<=L;x+=2)if(!s[x>>1])for(let j=x*x;j<=L;j+=2*x)s[j>>1]=1;
for(let x=3;x<=L&&p.length<=N;x+=2)if(!s[x>>1])p.push(x);
let D=0;
for(let i=1;i<=N;i++)D=Math.max(D,(p[i]-p[i-1])/2-1);
let Kmin=Infinity, probes=0;
for(let n=lo;n<=N;n+=64){
  const bits=Uint8Array.from({length:n+1},(_,i)=>(p[n-i]>>1)&1);
  for(let k=1;k<=n;k<<=1)for(let i=k;i<=n;i++)if(i&k)bits[i]^=bits[i^k];
  let K=0;
  for(let j=Math.ceil(Math.min(n+63,N)/2)+1;j<=n;j++)K+=bits[j];
  Kmin=Math.min(Kmin,K);probes++;
}
if([p[N],D,Kmin,probes,N-lo+1].join()!=="600727,56,8211,257,16385")throw Error("certificate mismatch");
```

**Exact affine transport.** [One-anchor distance and real-prime audit](https://github.com/eliottcassidy2000/math/commit/e5fdd72d3c6f732eb5f12dab77c5acb4ad987f8f): turn the forced earlier parity word into an affine Pascal coset and minimize the entire later odd count. One measured antidiagonal forces every budget from ranks 32,768 to 65,195; two measured anchors cover through 65,536. A separate actual row-94 height audit plus those budgets gives finite completeness. Neither the affine cost nor the measured cap is an all-order theorem.
