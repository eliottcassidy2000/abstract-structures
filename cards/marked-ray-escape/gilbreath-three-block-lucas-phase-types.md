# Three consecutive Lucas time blocks have four pulse dictionaries

Extend the [nested time-pair test](https://github.com/eliottcassidy2000/math/blob/5e5095076bba942f798ccf9c35124c8b4eeed618/research/gilbreath_lucas_nested_time_blocks_exact_separation_20261214.md) and the [exact two-block word metric](gilbreath-two-block-joint-pulse-price.md). With the same sheared phase scan, take three complete consecutive blocks of M rows. Their leading Lucas labels are h,h−1,h−2 with h=floor(n/(PM))−1. The *nonzero* presence codes, first block in the least significant bit, depend only on h mod 4:
    
| h mod 4 | pulse presence codes | 
|---|---|
|0|1,2,6,7|
|1|1,3,4,5,7|
|2|1,2,7|
|3|1,3,5,7|

Indeed for h=2,3 mod 4 the three labels share all higher bits and a mask's low two bits alone decide the nonempty code. For h=0, the low labels are (0,3,2), and the higher labels are (q,q−1,q−1). The low masks yield 7,2,6,2. A high mask can keep or discard the first coordinate and can only keep or discard the last two together. The only further nonempty code this permits is 1, realized by the highest changing bit of q versus q−1 (e.g. the lowest set bit of q). For h=1 the low labels are (1,0,3) and the high labels (q,q,q−1). The low masks give 7,5,4,4; splitting the high groups can additionally give 3 and 1, and no other nonempty codes. Again q has a set bit not in q−1.

Each code is an allowed pattern for a *single* pulse of one low gate at one high slot. Price the resulting three-word tuple using the Cayley graph on the three binary words with these generators. For h=2 mod 4 there are only three codes and the price separates exactly into the sum of three single-word prices on (a XOR c, b XOR c, c). The other phases need the shared dictionary, and all are relaxed lower bounds on actual paths. The XOR is the marked four-vertex read before summing, with the same low gate wherever it appears.

## Prime replay (toll in order h=0,1,2,3 mod 4)

| P | M | r | Prime labels read | Odd-sibling tolls |
|---:|---:|---:|---:|---|
|8|512|3|16,392|1,899 / 1,707 / 2,130 / 1,762|
|16|512|11|32,784|1,690 / 1,530 / 1,885 / 1,580|
|32|512|27|65,568|1,671 / 1,513 / 1,864 / 1,563|
|64|512|59|131,136|1,637 / 1,467 / 1,826 / 1,519|

The valid prefix threshold is n≥P(4M+1)+r, and the retroactive pulse count subtracts r+1. For the last row, if last black depth is at most 59, then at n≥131,195 an even or odd first orange arrival requires a prime gap of at least 2,938 in the newest 60 gaps, rising to 3,656 in the h=2 phase. One can take the maximum of this and any independently valid bound, not add them. This is a fixed collar.

```js
function run(P,M,r){
const W=P-r,L=1<<W;const D=new Set();for(let d=0;d<=r;d++)for(let j=0;j<P;j++){let g=0;for(let h=0;h<W;h++)if((j&(r+h-d))===j)g|=1<<h;if(g)D.add(g);}
const types=[[1,2,6,7],[1,3,4,5,7],[1,2,7],[1,3,5,7]];
function costs(types){const G=types.flatMap(a=>[...D].map(g=>((a&1)?g:0)|((a&2)?g*L:0)|((a&4)?g*L*L:0)));const A=new Int16Array(L**3).fill(-1),Q=new Uint32Array(L**3);A[0]=0;let n=1;for(let i=0;i<n;i++)for(const g of G){const u=Q[i]^g;if(A[u]<0){A[u]=A[Q[i]]+1;Q[n++]=u;}}if(n!==L**3)throw Error(n);return A;}
const ds=types.map(costs);
const N=P*(4*M+1),lim=Math.ceil(N*(Math.log(N)+Math.log(Math.log(N))+1)),z=new Uint8Array((lim>>1)+1),a=[];for(let p=3;p*p<=lim;p+=2)if(!z[p>>1])for(let j=p*p;j<=lim;j+=2*p)z[j>>1]=1;
for(let p=3;p<=lim&&a.length<N;p+=2)if(!z[p>>1])a.push((p>>1)&1);if(a.length!==N)throw Error("sieve");
const mask=(1n<<BigInt(M))-1n,C=[];for(let y=0;y<P;y++){let x=0n,col=[];for(let t=0;t<=4*M;t++){x=((x<<1n)|BigInt(a[t*P+y]))&mask;if(t<M-1)continue;let v=x;for(let j=1;j<M;j*=2)v=(v^(v<<BigInt(j)))&mask;const b=new Uint32Array(M/32);for(let j=0;j<b.length;j++,v>>=32n)b[j]=Number(v&4294967295n);col.push(b);}C.push(col);}
const min=Array(4).fill(Infinity),at=[];for(let s=0;s<P;s++)for(let w=0;w<M;w++){const v=new Uint16Array(M);for(let h=0;h<W;h++){const y=(s-1-r-h)&(P-1),u=w+(y<s-r?1:0);for(let b=0;b<3;b++){const k=1<<(b*W+h),x=C[y][u+b*M];for(let j=0;j<M;j++)if((x[j>>5]>>>(j&31))&1)v[j]|=k;}}
for(let k=0;k<4;k++){let n=0;for(let b of v)n+=ds[k][b];if(n<min[k]){min[k]=n;at[k]=[s,w];}}}
return {P,M,r,N,bank:D.size,min,at,tolls:min.map(n=>n-r-1)};
}
for(let x of [[8,512,3],[16,512,11],[32,512,27],[64,512,59]])console.log(run(...x));
```
