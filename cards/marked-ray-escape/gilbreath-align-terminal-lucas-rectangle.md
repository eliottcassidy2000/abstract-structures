# Glue the two borrow phases with a one-row shear

Combine the [one-pulse-per-bad-step representation](https://github.com/eliottcassidy2000/math/blob/6c8ebf237ae8a564eba3c805cfd766a25e0e7af7/research/gilbreath_retarded_pascal_pulses_and_joint_prime_phase_tolls_20261214.md) with the [common-stripe rank test](gilbreath-terminal-rank-shared-borrow-stripe.md). The earlier rectangular test gives each shifted Lucas column rank up to two. An endpoint-dependent shear gives rank one for *every* allowed shift simultaneously.

Fix dyadic B and a terminal band with r<B. Let n have residue s mod B, and use the first B² prime labels as a B-by-B array. For each column y, consider \(\lfloor(s-y-e)/B\rfloor\) over e=1,...,r+1. Discard y if this value changes. Exactly r columns are discarded: the excluded residue s-y modulo B is 1,...,r. On the remainder the value l(y) is either 0 or −1. Read the column at physical row x=z+l(y)+1, for common row index 0≤z≤B−2. This shifts one side of the remaining rectangle up by one row relative to the other.

In a term testing whether j is a binary submask of n−e−(Bx+y), the high digit of the upper index is now floor(n/B)−z−1, independent of the column and shift. The low digit depends only on y and e. Lucas separates the contribution into one row factor and one column factor, giving rank at most one. Thus if any route uses ≤r right deletions and skips ≤H odd siblings, the sheared rank is at most r+H+1. Take the minimum rank over the B phases s to obtain a permanent, endpoint-independent certificate for n≥B²+r. This uses both sides of the borrow cut after alignment, rather than assigning two independent row-factor spaces.

Consecutive-prime replay values (B,r,least rank,odd toll at least): (128,31,97,65), (256,31,225,193), (512,31,481,449), and (512,63,449,385). These are separate sufficient rank tests, not improvements over every larger phase-support certificate and not claims about moving middle origins.

```js
function cert(B,r){const M=B*B,lim=17*M+50,z=new Uint8Array((lim>>1)+1),a=[];for(let p=3;p*p<=lim;p+=2)if(!z[p>>1])for(let t=p*p;t<=lim;t+=2*p)z[t>>1]=1;for(let t=3;a.length<M&&t<=lim;t+=2)if(!z[t>>1])a.push((t>>1)&1);if(a.length!==M)throw Error("lim");const bits=Array.from({length:B},(_,i)=>1n<<BigInt(i)), cols=bits.map((_,y)=>{let v=0n;for(let x=0;x<B;x++)if(a[x*B+y])v|=bits[x];return v;}),mask=(1n<<BigInt(B-1))-1n;let best=B, where=-1;
for(let s=0;s<B;s++){let rank=0,piv=Array(B).fill(0n);for(let y=0;y<B;y++){const l=Math.floor((s-y-1)/B),h=Math.floor((s-y-r-1)/B);if(l!==h)continue;let v=(cols[y]>>BigInt(l===0?1:0))&mask;for(let k=B-2;k>=0&&v;k--)if(v&bits[k]){if(piv[k])v^=piv[k];else{piv[k]=v;rank++;break;}}}if(rank<best){best=rank;where=s}} return [B,r,best,where,best-r-1];}
for (const [B,r] of [[128,31],[256,31],[512,31],[512,63]]) console.log(cert(B,r));
```

## Rank after deleting the exact ambiguous columns, not an upper bound on that loss

On the same 1024-square as the [independent full-shear replay](https://github.com/eliottcassidy2000/math/blob/3e44664d6cf3dff4820fbd9a8e367eaa915e813e/research/gilbreath_borrow_aligned_rank_one_terminal_deadlines_20261214.md), direct deletion and replay gives rank exactly 1024−r in the worst endpoint phase for r=15,23,31,63,127,255. The cap 1024−r follows from the column count. This yields the sharper permanent bound H≥1023−2r for those six widths at all n≥1,048,576+r. In particular the newest 256 gaps cost at least 513 odd siblings. For the newest 64 it gives 897 and for the newest 128 it gives 769. The narrow-band phase-union certificate remains stronger in some regimes, including the newest 32 using fewer labels. One can choose the larger applicable lower bound, not add the two.

This replay uses rollback Gaussian elimination on a segment tree of endpoint phases. Each physical column orientation is present on one interval and absent when its borrow is ambiguous. No assumption of random prime-label ranks is used.

```js
function sharpRanks(B,rs){
 const lim=Math.ceil(B*B*(Math.log(B*B)+Math.log(Math.log(B*B))+1)),s=new Uint8Array((lim>>1)+1),a=[];
 for(let p=3;p*p<=lim;p+=2)if(!s[p>>1])for(let j=p*p;j<=lim;j+=2*p)s[j>>1]=1;
 for(let p=3;p<=lim&&a.length<B*B;p+=2)if(!s[p>>1])a.push((p>>1)&1);
 if(a.length!==B*B)throw Error("sieve");
 const w=B/32, cols=[];
 for(let y=0;y<B;y++){const L=new Uint32Array(w),R=L.slice();for(let x=0;x<B-1;x++){L[x>>>5]|=a[x*B+y]<<(x&31);R[x>>>5]|=a[(x+1)*B+y]<<(x&31);}cols.push([L,R]);}
 return rs.map(r=>{
 let T=Array.from({length:2*B},()=>[]);
 const add=(a,b,v)=>{for(a+=B,b+=B;a<b;a>>=1,b>>=1){if(a&1)T[a++].push(v);if(b&1)T[--b].push(v);}};
 for(let y=0;y<B;y++){add(Math.max(0,y+r+1-B),y+1,cols[y][0]);if(y+r+1<B)add(y+r+1,B,cols[y][1]);}
 const avail=[],base=[];let min=B,phase=-1;
 function visit(j){const keep=avail.length;
 for(const v0 of T[j]){const v=v0.slice();for(let i=w-1;i>=0;){if(v[i]===0){i--;continue;}
  const k=32*i+31-Math.clz32(v[i]),b=base[k];if(!b){base[k]=v;avail.push(k);break;}for(let h=0;h<=i;h++)v[h]^=b[h];}}
 if(j<B){visit(2*j);visit(2*j+1);}else if(avail.length<min){min=avail.length;phase=j-B;}
 while(avail.length>keep)base[avail.pop()]=undefined;
 }visit(1);return [B,r,min,phase,min-r-1];
 });
}
console.log(sharpRanks(1024,[15,23,31,63,127,255]));
```
