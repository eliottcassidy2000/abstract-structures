# No 19-lane bank retains 17 lanes of either explicit 20-lane witness

Use the nine CM coordinates as fixed names. From either the [affine repair](https://github.com/eliottcassidy2000/abstract-structures/blob/fae207d670f78dd6993b9f5e8da44f7272f482ef/abstract-concepts/elliptic-three-erasure-twenty-lane-affine-repair.md) or the [Golay bank](https://github.com/eliottcassidy2000/math/blob/08466a9782c504cd090484ca8f5175e06179e9f0/research/gauss-elliptic-three-erasures-nineteen-twenty-bracket.md), no 19-lane bank retaining at least 17 of its lanes can withstand three whole-lane erasures. This is exact in the two named-coordinate neighborhoods; it does not allow arbitrary changes of CM basis and does not exclude 19 globally.

For each ambient character and each nonzero split-side character, record its detected-lane mask. Every such read requires at least four surviving detections before erasure. If a starting read has 4+j detections and deleting lanes loses d of them, it needs max(0,d−j) new detections. For three removals, separate reads needing one, two or three fresh detections. A demand of three is impossible; both new lanes must individually satisfy the two-detection reads; the union must satisfy the one-detection reads. The remaining pair tests after the individual filter number 2,406,092 (affine) and just one (Golay); neither succeeds.

```js
const starts=[
[401,33,65,1,34,18,258,194,68,132,20,292,8,328,168,24,128,256,112,15],
[117,14,140,280,463,21,305,134,99,178,11,98,84,168,336,160,320,128,256,265]];
const p=Array.from({length:512},(_,n)=>n.toString(2).replaceAll("0","").length%2);
const cons=[];
for(let c=0;c<=9;c++) for(let u=1;u<512;u++)
  if(c===9||!(u&(1<<c))) cons.push([c,u]);
const mask=p.map((_,v)=>cons.reduce((m,[c,u],i)=>
  p[u&v]&&(c===9||!(v&(1<<c)))?m|(1n<<BigInt(i)):m,0n));
for(const start of starts){
  const lev=[0n,0n,0n];
  for(let i=0;i<cons.length;i++){
    const bit=1n<<BigInt(i);
    const n=start.filter(v=>mask[v]&bit).length;
    if(n<4)throw Error("not a witness");
    if(n<=6)lev[n-4]|=bit;
  }
  const pool=p.map((_,v)=>v).filter(v=>v&&!start.includes(v));
  const tested=[0,0,0];
  for(let i=0;i<20;i++){
    const a=mask[start[i]];
    tested[0]++;
    if(!(a&lev[0]))throw Error("delete one");
    for(let j=i+1;j<20;j++){
      const b=mask[start[j]];
      if(!(a&b&lev[0])){
        const need=((a|b)&lev[0])|(a&b&lev[1]);
        tested[1]+=pool.length;
        if(pool.some(v=>(mask[v]&need)===need))throw Error("delete two");
      }
      for(let k=j+1;k<20;k++){
        const c=mask[start[k]], one=a|b|c,two=(a&b)|(a&c)|(b&c),three=a&b&c;
        if(three&lev[0])continue;
        const r1=(one&lev[0])|(two&lev[1])|(three&lev[2]);
        const r2=(two&lev[0])|(three&lev[1]);
        const pp=pool.filter(v=>(mask[v]&r2)===r2);
        for(let x=0;x<pp.length;x++)for(let y=x+1;y<pp.length;y++){
          tested[2]++;
          if(((mask[pp[x]]|mask[pp[y]])&r1)===r1)throw Error("delete three");
        }
      }
    }
  }
  console.log(tested);
}
```
