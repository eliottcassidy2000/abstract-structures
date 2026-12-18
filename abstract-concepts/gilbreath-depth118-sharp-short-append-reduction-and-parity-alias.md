# Depth 118: sharp short-append reductions and a full-parity alias

This keeps the exact [24-site sieve bank](./gilbreath-depth118-irregular-launch-exact-small-window-frontier.md) and the [retained-old-gap identity](./gilbreath-short-append-old-gap-retained-driver-obstruction.md). It bounds how much a short right append can reduce the old giant driver, using actual integer folds, not the location of a first odd driver. The old gap is G=332306998946228968225951765070086145.

For each available four- or six-mark shape, the adjacent half-gaps x are the successive offset differences divided by 2. Let c_j be the left boundary of the absolute-difference array started from x. The old giant evolves by G_(j+1)=|G_j−c_j|. On all these short shapes G exceeds the total cost, so until the giant reaches the bottom of this subtriangle the signed branch is subtraction. In particular, the sharp maxima for loss after each successive driver are:

| Mark count | First | First two | First three | First four | First five | First six |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 4 | 58 | 113 | 162 | 211 | | |
| 6 | 55 | 108 | 160 | 206 | 246 | 283 |

The strongest possible value of loss plus final appended half-gap is 214 for four marks and 291 for six. These improve the cutoff for this particular aperture: the maximal-fragmentation necessary condition b₀≥b_h+2 fails by at least G−212 and G−289 respectively, since b₀=x_h and b_h=G−Σc. These are exact tabulated extrema on the admitted shapes. For four marks the maximum loss+last gap occurs at offsets (110,114,116,132), with row drivers (55,53,52,46) and final gap 8. For six marks (102,104,110,114,116,132) gives drivers (51,50,48,47,46,41) and final gap 8.

There is a stronger parity alias than comparing only one named cell. The two six-mark appends
- (6,14,20,32,54,56), with c=(3,1,0,2,2,1), and
- (110,114,116,132,134,144), with c=(55,53,52,46,40,37)

have identical full driver parity word 110001. Their first integer loss already differs, 3 vs 55; their total losses are 9 vs 283. Every moving giant parity through the entire block agrees nevertheless, since both apply exactly the same sequence of parity toggles to the common G. The difference 274 is the largest across all pairs with identical six-bit word in this aperture. Four marks have maximum discrepancy 200 on word 1011, with losses 11 and 211. The equal parity pertains to the folds consuming the giant, not every cell elsewhere in the appended arrays.

One uniform bound needs no sieve: if the positive half-gaps sum to T, the first left-edge driver is at most T−h+1, and every later one at most T−h because the first difference row is bounded by max(x)−min(x). So B≤h(T−h)+1. The composition (T−h+1,1,…,1) attains this bound as an unrestricted tape. For a real prime append this unrestricted maximizer need not be available; for h≥3 it has successive twin gaps and hence hits the mod-3 obstruction for primes above 3.

The aperture proof excludes short *right appends that preserve maximal fragmentation*. It neither rules out legal inverse launches in other directions nor establishes the leading prime-2 Gilbreath wall.

```js
const R=664613997892457936451903530140172290n;
const bank=[[2,[1]],[3,[2]],[5,[3]],[7,[2]],[11,[4]],[13,[12]],[17,[4]],[19,[10]],[23,[10]],[29,[22]],[31,[22]],[37,[1,9]],[41,[5,6,38]],[43,[2,7,13,27,38]],[47,[14,30,40,41]]];
const singleton=bank.filter(([p,m])=>m.length===1);
const P=singleton.reduce((s,[p])=>s*BigInt(p),1n);
const sites=Array.from({length:144},(_,i)=>i+1).filter(j=>singleton.every(([p,[m]])=>(Number(R%BigInt(p))+j)%p!==m));
if(sites.length!==24 || sites[0]!==6)throw Error("singleton bank");
function compare(h){
 let max=Array.from({length:h},()=>[0,null]), final=[0], same={}, num=0;
 function scan(A,l){
  if(A.length<h){for(let j=l;j<=sites.length-(h-A.length);j++)scan([...A,sites[j]],j+1);return}
  num++;
  let a=A.map((x,i)=>(x-(A[i-1]??0))/2), xh=a.at(-1), C=[], z=0;
  while(a.length){C.push(a[0]);a=a.slice(1).map((t,i)=>Math.abs(t-a[i]))}
  for(let j=0;j<h;j++){z+=C[j];if(z>max[j][0])max[j]=[z,A,C];}
  if(z+xh>final[0])final=[z+xh,A,C,xh];
  const k=C.map(c=>c%2).join("");const pair=same[k]??=[[Infinity],[0]];
  if(z<pair[0][0])pair[0]=[z,A,C];if(z>pair[1][0])pair[1]=[z,A,C];
 }
 scan([],0);
 const worst=Object.entries(same).sort(([,a],[,b])=>(b[1][0]-b[0][0])-(a[1][0]-a[0][0]))[0];
 return {h,sites,num,max,final,worst};
}
const a=compare(4), b=compare(6);
if(a.num!==10626 || b.num!==134596 || a.final[0]!==214 || b.final[0]!==291 || a.worst[1][1][0]-a.worst[1][0][0]!==200 || b.worst[1][1][0]-b.worst[1][0][0]!==274) throw Error("frontier mismatch");
console.log(a,b);
```
