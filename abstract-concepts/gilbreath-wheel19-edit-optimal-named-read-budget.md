# Exact named-read budget for Shannon's 38 edited histories

Use the fixed-anchor, fixed-span driver edit and its [38 positive reconstructions](https://github.com/eliottcassidy2000/math/blob/f35a9de40b212a0d4c8c5a60b6133ed6771c1655/research/shannon-gilbreath-driver-transfer-fixed-span-wheel19.md). Label sites 0 through 9, from 941 to 1009. A named read gives either primality at a single site or divisibility at a single site by a fixed prime, with unit charge per read. In these models the optimal budgets are:

- **Two primality reads**, at (2,3) or (2,5), the only optimal pairs.
- **Four named divisibility reads**, uniquely (site, divisor) = (2,5), (2,31), (3,3), (5,5).

The optimum needs no 23-test. On the surviving history through the 19-wheel, testing 31 at site 2 catches 961 rather than testing 23 at site 1 to catch 943. We count neither a raw label nor a query that checks an entire wheel as one named divisibility read.

**Exact enumeration.** Given the reconstructed lists in Shannon's replay, before its filters, run this cover calculation. A successful read excludes a particular mask of edited histories; every query answered as on the genuine history follows a single all-passing branch. Consequently feedback cannot reduce the worst-case number of reads in these models: that branch must hit all 38 histories. All composite labels between 941 and 1009 have a prime divisor at most 31, so the menu is exhaustive.

```js
const P=[3,5,7,11,13,17,19,23,29,31];
const all=(1n<<BigInt(lists.length))-1n;
const M=[], S=[];
for(let i=1;i<9;i++){
  let m=0n;
  for(const p of P){
    let w=0n;
    lists.forEach((h,j)=>{if(h[i]%p===0)w|=1n<<BigInt(j);});
    if(w)M.push([i,p,w]);
    m|=w;
  }
  S.push([i,"prime",m]);
}
function firstCovers(L){
  for(let k=1;k<=4;k++){
    const hits=[];
    function go(j,left,mask,path){
      if(!left){if(mask===all)hits.push(path);return;}
      for(let i=j;i<=L.length-left;i++)
        go(i+1,left-1,mask|L[i][2],[...path,L[i].slice(0,2)]);
    }
    go(0,k,0n,[]);
    if(hits.length)return hits;
  }
  return [];
}
if(JSON.stringify(firstCovers(S))!==JSON.stringify([[[2,"prime"],[3,"prime"]],[[2,"prime"],[5,"prime"]]]))throw Error("prime cover");
if(JSON.stringify(firstCovers(M))!==JSON.stringify([[[2,5],[2,31],[3,3],[5,5]]]))throw Error("divisor cover");
```

This distinguishes two kinds of named arithmetic observations on one finite instance. It proves neither a uniform budget for prime history nor Gilbreath's conjecture.
