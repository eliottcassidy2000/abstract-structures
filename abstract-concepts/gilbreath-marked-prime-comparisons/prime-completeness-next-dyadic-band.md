# Completeness certificates from rank 65,536 through rank 131,072

Continue the [two-anchor affine parity certificate](https://github.com/eliottcassidy2000/math/commit/e5fdd72d3c6f732eb5f12dab77c5acb4ad987f8f) to the next dyadic band of the actual normalized gaps beginning at prime 3. At rank 131072 the terminal prime is 1742563. The maximum normalized gap through that rank is 65, and the entire finite gap array is binary by depth 110. In addition, the measured Pascal transport certifies at least 128 odd paying-band cells at each endpoint in the band of 65537 ranks. By the deterministic completeness argument in [§10 of the growing-wheel paper](https://arxiv.org/html/2612.17568v1#S10), their antidiagonals are complete. This is a finite certificate and does not improve the published limit for verifying the leftmost conjecture; it certifies the separately stronger completeness structure on this specific band.

For the parity half, measure anchors spaced by 128. Measure only depth labels d>=ceil((n+127)/2)+1 (shortened at the final endpoint). The binary transport gives at worst a factor 128 loss for h<128. The minimum measured count is 16287 at rank 65792, and ceil(16287/128)=128. For the magnitude half, computing just the initial 110 layers is enough because a binary layer stays binary. The one-time shallow cap pays for every rank in this band: cells in the deep half have depth much more than 110, whereas shallower cells cost at most the largest input gap 65. Their following deeper odd-cell reserve exceeds it.

```js
const N=131072,L=2000000,lo=65536,stride=128,s=new Uint8Array((L>>1)+1),p=[];
for(let x=3;x*x<=L;x+=2)if(!s[x>>1])for(let j=x*x;j<=L;j+=2*x)s[j>>1]=1;
for(let x=3;x<=L&&p.length<=N;x+=2)if(!s[x>>1])p.push(x);
let r=Uint16Array.from({length:N},(_,i)=>(p[i+1]-p[i])/2-1);
let D=0;for(const v of r)D=Math.max(D,v);
let depth=0;
for(;depth<=110;depth++){
 let m=0;for(const v of r)m=Math.max(m,v);if(m<=1)break;
 for(let i=0;i+1<r.length;i++)r[i]=Math.abs(r[i]-r[i+1]);
 r=r.subarray(0,r.length-1);
}
let Kmin=Infinity,at=-1,probes=0;
for(let n=lo;n<=N;n+=stride){
 const bits=Uint8Array.from({length:n+1},(_,i)=>(p[n-i]>>1)&1);
 for(let k=1;k<=n;k*=2)for(let i=k;i<=n;i++)if(i&k)bits[i]^=bits[i^k];
 let K=0;for(let j=Math.ceil(Math.min(n+stride-1,N)/2)+1;j<=n;j++)K+=bits[j];
 if(K<Kmin){Kmin=K;at=n;}probes++;
}
if([p[N],D,depth,Kmin,at,probes,Math.ceil(Kmin/stride)].join()!=="1742563,65,110,16287,65792,513,128")throw Error("certificate");
```
