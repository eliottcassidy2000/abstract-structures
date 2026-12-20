# Three 19-lane Golay descendant families cannot survive three erasures

The known interval is 19–20: the [18-lane exclusion](https://github.com/eliottcassidy2000/math/blob/27598fb40df3481e35ace38cca8fe30d10f5ba4b/research/riemann-elliptic-three-erasure-eighteen-lane-obstruction.md) and [20-lane construction](https://github.com/eliottcassidy2000/math/blob/08466a9782c504cd090484ca8f5175e06179e9f0/research/gauss-elliptic-three-erasures-nineteen-twenty-bracket.md). The 20-lane witness uses Golay shortening and puncture. At 19 lanes, **shorten three and puncture two, shorten two and puncture three, and shorten one and puncture four all fail**. In the latter two cases this includes every nine-dimensional subcode of the resulting code, not just the canonical row basis. Pure five-coordinate puncture and unrelated codes are not excluded.

Shortening requires zero on the selected coordinates before deletion; puncturing only deletes. The 5-transitive coordinate action of the extended Golay code ([Brouwer, Theorem 6.1](https://aeb.win.tue.nl/2WF02/Witt.pdf), [Ivanov, Mathieu groups](https://www.cambridge.org/core/books/abs/geometry-of-sporadic-groups/mathieu-groups/D433D0F80B1256B8C909D6B80CE062DF)) makes all choices of five labeled coordinates equivalent for a fixed split. Thus shorten at the first s indices and delete indices 0 through 4.

For a nine-dimensional subcode C, a prospective named CM row w must have weight between 4 and 6. The lower bound follows from ambient distance. For the upper bound, n−wt(w) outside coordinates must support a dimension-eight distance-four code, which after one puncture obeys the radius-one sphere bound and therefore needs at least 13 outside coordinates before puncturing. For a candidate within that weight range, its exact test is wt(c outside supp(w))≥4 for every c∈C other than 0 and w. Passing rows must span nine. The maximum in each family is eight.

| Shortened | Punctured | Subcode dimension in descendant | Subcodes examined | Max span of passing rows |
|---:|---:|---:|---:|---:|
| 3 | 2 | 9 of 9 | 1 | 8 |
| 2 | 3 | 9 of 10 | 1,023 | 8 |
| 1 | 4 | 9 of 11 | 698,027 | 8 |

Standalone JavaScript replay. The last loop enumerates every dual 2-space once: its ordered generators are its two least nonzero elements.
```js
const wt=x=>{let n=0;for(;x;x&=x-1)n++;return n;};
function add(p,x){
  while(x&&p[31-Math.clz32(x)])x^=p[31-Math.clz32(x)];
  if(!x)return 0;
  p[31-Math.clz32(x)]=x;return 1;
}
const raw=Array.from({length:4096},(_,i)=>{
  let x=0;for(let j=0;j<12;j++)if(i>>j&1)x^=2787<<j;
  return x|((wt(x)&1)<<23);
});
for(const s of [3,2,1]){
  const piv=[];for(const x of raw)if(!(x&((1<<s)-1)))add(piv,x>>5);
  const B=piv.filter(Boolean);
  const C=Array.from({length:1<<B.length},(_,i)=>
    B.reduce((x,b,j)=>i>>j&1?x^b:x,0));
  const par=C.map((_,i)=>wt(i)&1);
  const candidates=C.flatMap((w,i)=>wt(w)>=4&&wt(w)<=6?
    [{i,bad:C.flatMap((c,j)=>j&&j!==i&&wt(c&~w)<4?[j]:[])}]:[]);
  const hist={};
  function check(f,g){
    const inside=i=>!(par[f&i]||par[g&i]);
    const p=[];let r=0;
    for(const {i,bad} of candidates)
      if(inside(i)&&!bad.some(inside))r+=add(p,i);
    hist[r]=(hist[r]||0)+1;
  }
  if(s===3)check(0,0);
  if(s===2)for(let f=1;f<C.length;f++)check(f,0);
  if(s===1)for(let f=1;f<C.length;f++)for(let g=f+1;g<C.length;g++)
    if((f^g)>g)check(f,g);
  if(Math.max(...Object.keys(hist).map(Number))!==8)throw Error("rank");
  console.log(s,hist);
}
```
This is a negative result on three generator families for cofinite trace identification, not a universal 19-lane obstruction or a BSD result.
