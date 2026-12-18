# The width-47 guarded collision is an exact two-word fiber

The [three-exclusion guarded product witness](https://github.com/eliottcassidy2000/math/blob/163c7030bf2d9ef39340eb98d432c61ef57bff61/research/gilbreath-guarded-products-two-ended-stop-and-terminal-height.md) leaves exactly two compatible masks, not just at least two. Test the divisibility of each site's two factors into the two observed products. The only eligible sites are
```
0,1,2,3,4,7,10,14,17,19,22,31,32,43,45.
```
The only exact joint subsets are {1,14,31,32,45} and {1,17,19,43,45}; both satisfy both initial unsigned stops and the terminal apex. This is an exact finite fiber replay, not part of the general width-200 entropy claim.

A single binary boundary read resolves this particular fiber. From the large-factor end, the first separating depth is 3, and **all** separating depths are
```
3,7,11,14,15,19,23,29,30,31,32,33,34,36,37,38,40,41,42,44,45.
```
From the small-factor end the corresponding list is
```
14,15,17,21,25,29,30,32,33,34,35,36,37,38,39,40,41,42,44,45.
```
So this fiber has a one-read repair, even though no common bank of six further bits works at width 200. With one lie in the added boundary bits only, any three distinct separating depths suffice and two cannot suffice; the two compatible words remain the only candidates before those boundary bits are read.

## Exact replay

```js
const T=[1037443680n,1492254720n], A=[];
for(let i=0;i<47;i++){
 const x=BigInt(i===7?1:4*i+2), y=BigInt(i===3||i===11?1:4*i+4);
 if(T[0]%x===0n && T[1]%y===0n) A.push([i,x,y]);
}
const fiber=[];
function go(j,x,y,W){
 if(x===1n&&y===1n){fiber.push(W);return;}
 for(let k=j;k<A.length;k++){
  const [i,a,b]=A[k];
  if(x%a===0n&&y%b===0n)go(k+1,x/a,y/b,[...W,i]);
 }
}
go(0,...T,[]);
if(JSON.stringify(fiber)!=='[[1,14,31,32,45],[1,17,19,43,45]]')throw Error('fiber');
function collar(W,rev){
 let row=Array.from({length:47},(_,i)=>+W.includes(rev?46-i:i)), v=[];
 for(;row.length;row=row.slice(1).map((x,j)=>x^row[j]))v.push(row[0]);
 return v;
}
const expected=['14,15,17,21,25,29,30,32,33,34,35,36,37,38,39,40,41,42,44,45',
 '3,7,11,14,15,19,23,29,30,31,32,33,34,36,37,38,40,41,42,44,45'];
for(const rev of [0,1]){
 const [x,y]=fiber.map(W=>collar(W,rev));
 if(String(x.flatMap((v,i)=>v===y[i]?[]:[i]))!==expected[rev])throw Error('depths');
}
```

All factors are positive and no site is neutral in both product rows, so the search may stop at both residuals equal to one. The exact fiber keeps the masked product overlap, while the unsigned query reads one relative XOR component. These are prepared masks, not actual prime windows.
