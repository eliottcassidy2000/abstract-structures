# Fresh parity forms: exact fault threshold and rank-four budget

Start from the [fresh one-lie witness-cube result](https://github.com/eliottcassidy2000/math/commit/8507816b154404c3f5f406762cee0a5297cc5078) and the [repeated-form all-fault identity](https://github.com/eliottcassidy2000/math/commit/a1a75faa01567b2f8b39a9854be30a9264ef47f3). Here a *fresh* form may appear at most once along an adaptive path, even if one could disguise a reread with a different raw mask that gives the same form on the cube. The test is zero versus nonzero in a binary vector space.

## Adaptivity cannot beat the full fresh bank's fault threshold

The whole menu of nonzero linear forms in rank k gives two distinct inputs distance exactly 2^(k−1). So with e wrong replies and s known erasures, a fresh tree can succeed **iff 2e+s<2^(k−1)**. Sufficiency is the full fixed bank. For necessity, preselect zero and any nonzero input and construct one response word on the whole menu: erase up to s positions on which they differ and split the remaining differences between the two alternatives, at most e per input. Any adaptive fresh tree asks a subset, in some order, of this one common response word. It cannot distinguish the pair. The same lower bound transfers whenever all nonzero vectors in a witness cube are unsafe. This also shows the three-flag prime guard cannot tolerate two wrong replies without allowing repeated quotient forms, though eight suffice with repeats.

## Rank four has a nontrivial exact savings below that threshold

| Wrong replies | Adaptive, repeats allowed | Adaptive, fresh forms | Fixed, fresh forms |
|---:|---:|---:|---:|
| 1 | 6 | 7 | 7 |
| 2 | 9 | **10** | 11 |
| 3 | 11 | **13** | 14 |
| 4 | 15 | impossible | impossible |

The repeated-form column uses the distance-(e+1) plus e identity. The binary dimension-four distance bound follows by puncturing a minimum word, and for distances 1–5 is attained by a basis (distance 1), basis plus parity (2), a systematic Hamming [7,4,3] code (3), its even extension (4), or the fifteen-form simplex bank with four forms removed (5). For the last case remove {1,2,3,4} in bit-mask notation: the first three sum to zero, so a nonzero input cannot score a one on all four deleted forms; each input thus retains at least five ones. The same construction attains the fixed fresh price for two lies. For a distance-seven bank delete any one simplex form. Rank four is a synthetic extension, not an assertion of a fourth independent failure direction in the 248-gap chart.

For the fresh adaptive computation, keep the earliest lie count for each candidate, capped at e+1, and also the mask of forms already used. Try each remaining form and require both branches. The common-response bound above prunes any state in which zero and another input have enough combined remaining fault budget to survive all remaining queries. In the replay the explicit depth cap is above the last viable depth for each feasible row; impossibility at e=4 is independent of the search.

```js
function solve(k,e,max=22){
 const n=1<<k,rows=Array.from({length:n-1},(_,i)=>Array.from({length:n},(_,x)=>{let a=(i+1)&x,w=0;for(;a;a&=a-1)w^=1;return w;}));
 const memo=new Map();
 const enc=v=>v.reduceRight((z,x)=>z*(e+2)+x,0); 
 function rec(v,t,U=0){
  if(v[0]>e||v.slice(1).every(x=>x>e))return true;
  if(!t)return false;
  if(v.slice(1).some(x=>x<=e && 2*e-v[0]-x>=t))return false;
  const id=enc(v)+':'+t+':'+U;if(memo.has(id))return memo.get(id);
  for(let j=0;j<rows.length;j++){if(U>>j&1)continue;const b=rows[j],Z=U|(1<<j);
   const y=v.map((x,i)=>Math.min(e+1,x+b[i]));
   const z=v.map((x,i)=>Math.min(e+1,x+1-b[i]));
   if(rec(y,t-1,Z)&&rec(z,t-1,Z)){memo.set(id,true);return true;}
  }
  memo.set(id,false);return false;
 }
 let t=0;while(t<max&&!rec(Array(n).fill(0),t))t++;
 return {k,e,t,N:memo.size};
}
for(const [k,e,m,n] of [[3,1,7,6],[4,1,9,7],[4,2,13,10],[4,3,16,13]]){
 const x=solve(k,e,m);if(x.t!==n)throw Error(JSON.stringify(x));console.log(x);
}
```
