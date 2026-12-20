# Eight admissible cap-nine words reach the positive 16-cell ceiling

Refine [the 105-wheel cap-nine ceiling](https://github.com/eliottcassidy2000/abstract-structures/blob/2619510b500b62e7ba27eac1cf266711d4d160e2/abstract-concepts/gilbreath-positive-depth-two-cap-nine-sharp-wheel.md) by retaining the actual depth-two values, which are 3 or 6. The longest pure-3 run has **14** cells; the longest pure-6 run has **3**. At length 16, exactly **eight oriented words** pass all-prime admissibility, with 6 appearing either twice or three times, and each count is realized by four words.

The three lanes are the common residue r of the first differences mod 3. Bounds are exact for admissible shapes, not unconditional existence on actual primes; Dickson plus the skipped-site CRT gives conditional realizations.
```text
lane r                 0       1       2
only 3                 9      14       3
only 6                 3       3       1
3 or 6                16      16       3
```
At length 16 lane 0 gives 32 marked wheel paths, 16 distinct oriented words, six all-prime admissible (two with two 6s, four with three). Lane 1 gives two marked paths, two words, both all-prime admissible, both with two 6s.

A pure-3 witness of length 14 is the half-gap list (2,3,7,6,2,3,7,8,4,5,1,8,4,5,1,2). A pure-6 witness of length 3 is (9,9,3,3,9). Replaying the upper bound and words uses the following single state recursion, with depth measured in output cells rather than gaps:
```js
const W=105, ok=x=>x%3!==0&&x%5!==0&&x%7!==0;
const small=[2,3,5,7,11,13,17,19];
const fold=g=>g.slice(1).map((x,i)=>Math.abs(x-g[i]));
function report(r,A) {
  let S=new Set();
  for(let x=0;x<W;x++)if(ok(x))for(let a=1;a<=9;a++)if(ok((x+a)%W))
  for(let b=1;b<=9;b++)if(ok((x+a+b)%W)&&Math.abs(a-b)%3===r)
    S.add([x,a,b].join(","));
  let last, l=0;
  while(S.size) {
    last=S;S=new Set();l++;
    for(const s of last) {
      const [x,...g]=s.split(",").map(Number);
      const y=(x+g.reduce((x,y)=>x+y,0))%W, b=g.at(-1), d=Math.abs(b-g.at(-2));
      for(let c=1;c<=9;c++){
        const e=Math.abs(c-b);
        if(ok((y+c)%W)&&e%3===r&&A.includes(Math.abs(e-d)))S.add(s+","+c);
      }
    }
  }
  const H=[...last].map(s=>s.split(",").slice(1).map(Number));
  const U=[...new Map(H.map(g=>[g.join(","),g])).values()];
  const V=U.filter(g=>{
    const O=[0];for(const x of g)O.push(O.at(-1)+2*x);
    return small.filter(p=>p<=O.length).every(p=>new Set(O.map(x=>x%p)).size<p);
  });
  const colors={};
  for(const g of V){const c=fold(fold(g)).filter(x=>x===6).length;colors[c]=(colors[c]??0)+1;}
  return [l-1,H.length,U.length,V.length,colors];
}
for(let r=0;r<3;r++)for(const A of [[3],[6],[3,6]])console.log(r,A,report(r,A));
```
A support of at most 19 positions cannot fill every residue at any prime larger than 19, so the listed final admissibility check is complete. The drop in possible 6-counts from wheel to full admissibility shows why the extra color cannot be recovered from lane and run length alone.
