# Sharp near-ceiling horizons for half-gap caps 20, 23 and 26

I extended [Cauchy's wheel-17 closure](https://github.com/eliottcassidy2000/math/commit/b3f533d29acbe5bb61523beda433b4487888dbf5) to an exact all-prime census. At cap M, the high apex M−2 is equivalent to a cyclic C_M half-gap word with a nonzero wrap-edge Pascal XOR, by [the cyclic-walk lemma](https://github.com/eliottcassidy2000/math/commit/75c2fa6abac2941dfa793de0d84fd0226d2c51e8).

| M | longest admissible word B (gaps) | maximum marked depth | prefix visits on wheel through 13 |
|---:|---:|---:|---:|
| 20 | 137 | 131 | 26,706,883 |
| 23 | 119 | 105 | 7,907,397 |
| 26 | 122 | 115 | 10,305,847 |

Consequently every consecutive-prime cone starting above 3 with half-gaps at most 20, 23 or 26 has apex at most 17, 20 or 23 respectively from depth 132, 106 or 116 onward. The horizons are sharp for all-prime admissibility, not asserted sharp for actual prime windows. To transfer the upper bounds, a physical prefix of B+1 gaps starting above B+2 would automatically be admissible, a contradiction if it follows C_M. A shorter such word is likewise admissible. For the remaining physical starts 3<p≤B+2, a direct scan using primes through 2001 sees at most seven gaps in C_M for each M and zero marked high apices. The cap- and depth-specific claim does not bound inputs with unbounded half-gaps.

## Exhaustive replay

Use the directed wheel with states (last half-gap x, ending residue r), requiring that r and r−2x are units. A child adds 2y for a neighbor y of x in C_M. For each extra prime p only activate its residue histogram once the number of positions can reach p. Reject once any active histogram covers every residue; the rejection is hereditary. Every admissible normalized word has a wheel start by CRT and is therefore visited. The replay counts each wheel start separately. It does not assume acyclicity. An explicit search limit of 160 gaps is safe for this result because there are no surviving nodes at length 160, and no truncated search (the visit cap is not reached). Longer words would have a surviving prefix of length 160. At any visited word with n gaps the mark is the XOR over Lucas-supported indices of order n−2.

```js
const solve = (M,T,Ps)=>{
 const W=Ps.reduce((a,b)=>a*b,1), unit=Uint8Array.from({length:W},(_,r)=>+Ps.every(p=>r%p)), K=(M+1)*W;
 const l=new Int32Array(K), h=new Int32Array(K), remaining=new Int32Array(K), inD=new Uint8Array(K), valid=[];
 l.fill(-1);h.fill(-1);
 for(let x=1;x<=M;x++)for(let r=0;r<W;r++)if(unit[r]&&unit[(r-2*x+W)%W]){
 let i=x*W+r;valid.push(i);
 for(const [a,y] of [[l,x===1?M:x-1],[h,x===M?1:x+1]]){let s=(r+2*y)%W;if(unit[s]) {a[i]=y*W+s;inD[a[i]]++;}}
 }
 const q=valid.filter(i=>!inD[i]);
 for(let k=0;k<q.length;k++){let i=q[k];for(let j of [l[i],h[i]])if(j>=0&&!--inD[j])q.push(j);}
 let order=q.slice();for(let i of valid) if(inD[i])remaining[i]=T;
 for(let k=q.length-1;k>=0;k--){let i=q[k];remaining[i]=1+Math.max(l[i]<0?0:remaining[l[i]],h[i]<0?0:remaining[h[i]]);}
 const P=[];for(let p=17;p<=T+1;p++)if(!Ps.includes(p)&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(d=>p%d))P.push(p);
 const visited=P.map(p=>new Uint8Array(p)), mass=new Int32Array(P.length), pos=new Int32Array(T+1), gap=new Int32Array(T);
 const counts=new Map(),marked=new Map(),witness=new Map(), mw=new Map();let visits=0, stop=false;
 function dfs(i,n,z,act){
  visits++;counts.set(n,1+(counts.get(n)||0));
  if(!witness.has(n))witness.set(n,Array.from(gap.slice(0,n)));
  if(n>=3){let d=n-2,b=0;for(let j=d;;j=(j-1)&d){if(Math.abs(gap[j]-gap[j+1])===M-1)b^=1;if(j===0)break;}
   if(b){marked.set(n,1+(marked.get(n)||0));if(!mw.has(n))mw.set(n,Array.from(gap.slice(0,n)));}}
  if(n===T||visits>3e7){if(visits>3e7)stop=true;return;}
  for(let j of [l[i],h[i]])if(j>=0&&!stop){
   let y=Math.floor(j/W),zz=z+2*y;pos[n+1]=zz;gap[n]=y;
   let k=0,ok=true;
   while(k<P.length&&P[k]<=n+2){let p=P[k],a=visited[k];
    if(k>=act){for(let t=0;t<=n+1;t++)if(!a[pos[t]%p]++)mass[k]++;}
    else if(!a[zz%p]++)mass[k]++;
    if(mass[k++]===p){ok=false;break;}
   }
   if(ok)dfs(j,n+1,zz,k);
   while(k--){let p=P[k],a=visited[k];if(k>=act){a.fill(0);mass[k]=0;}else if(!--a[zz%p])mass[k]--;}
  }
 }
 for(let i of valid){if(stop)break;gap[0]=Math.floor(i/W);pos[1]=2*gap[0];dfs(i,1,pos[1],0);}
 let a=Math.max(...counts.keys()),b=Math.max(...marked.keys());return {M,T,valid:valid.length,cycles:valid.length-q.length,visits,stop,length:a,markDepth:b-1,tail:Array.from(counts).sort((a,b)=>b[0]-a[0]).slice(0,6),markTail:Array.from(marked).sort((a,b)=>b[0]-a[0]).slice(0,6),w:witness.get(a),mw:mw.get(b)};
};
for (const [M,B,D,C] of [[20,137,131,26706883],[23,119,105,7907397],[26,122,115,10305847]]) {
  const r=solve(M,160,[3,5,7,11,13]);
  if(r.stop||r.length!==B||r.markDepth!==D||r.visits!==C)throw Error(JSON.stringify(r));
  console.log(r);
}
```

## Independent witness checks

I verified each maximum length witness and each maximum marked witness by directly constructing its prefix sums, checking each odd prime ≤ its number of positions via distinct-residue counts, and doing ordinary full-triangle differencing on its marked witness. (Parity automatically handles 2.)

- M=20 longest word: 2,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,19,20,1,20,1,2,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,18,17,18,19,18,17,16,15,14,13,12,11,10,9,8,7,6,5,4,5,6,7,8,7,8,7,8,7,8,9,10,11,12,13,14,15,16,15,14,13,12,11,10,9,8,7,6,5,4,3,2,1,2,1,20,1,20,19,20,19,20,1,20,19,20,1,2,3,4,5,6,7,8,9,10,11,10,9,8,9,10,11,12,13,14,15,16,17,16,15,14.
- M=20 highest marked word: 1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,19,20,1,20,1,2,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,18,17,18,19,18,17,16,15,14,13,12,11,10,9,8,7,6,5,4,5,6,7,8,7,8,7,8,7,8,9,10,11,12,13,14,15,16,15,14,13,12,11,10,9,8,7,6,5,4,3,2,1,2,1,20,1,20,19,20,19,20,1,20,19,20,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,1,20.
- M=23 longest word: 9,10,9,8,7,8,9,10,11,12,13,14,15,16,17,16,15,14,13,12,11,10,9,8,7,8,7,8,9,10,11,12,13,14,13,12,11,12,13,14,15,16,17,16,15,14,13,12,11,10,11,10,11,12,13,12,11,10,9,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,21,20,19,18,17,18,19,20,21,22,23,22,23,22,21,20,19,18,17,16,15,14,13,12,11,10,9,8,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23.
- M=23 highest marked word: 3,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,18,17,16,15,14,15,16,17,18,19,20,21,22,23,1,23,22,23,22,21,20,19,18,17,16,15,14,13,12,11,10,9,8,7,6,5,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,21,20,19,18,17,16,17,18,19,18,17,16,15,14,13,12,11,10,11,10,11,12,13,14,15,16,17,18,19,20,21,22.
- M=26 longest word: 9,10,9,8,7,8,9,10,11,12,13,14,15,16,17,16,15,14,13,12,11,10,9,8,7,8,7,8,9,10,11,12,13,14,13,12,11,12,13,14,15,16,17,16,15,14,13,12,11,10,11,10,11,12,13,12,11,10,9,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,21,20,19,18,17,18,19,20,21,22,23,22,23,22,21,20,19,18,17,16,15,14,13,12,11,10,9,8,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26.
- M=26 highest marked word: 5,6,7,8,7,8,9,10,11,10,9,8,9,10,11,10,9,8,7,6,5,4,5,6,7,8,7,6,5,4,3,2,1,26,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,22,21,20,19,20,21,22,23,24,25,26,1,26,25,24,23,22,21,20,19,18,17,16,15,14,13,12,11,10,9,8,7,6,5,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,25,24.

The [single broken wrap rail](https://github.com/eliottcassidy2000/abstract-structures/blob/59fcf59e81ea4f1811ec7652ab2d041ba0c69219/frontier/gilbreath-single-seam-all-wheel-obstruction.md) explains why passing from these finitely many caps to arbitrary caps cannot use any fixed wheel alone.
