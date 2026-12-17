# The Heawood hexagon parity bank is an exact [28,8,8] code

This is a separate fault model from the [real audit of the 28 perimeter readings](https://github.com/eliottcassidy2000/math/blob/389ff48f45551314c90063e1b4d81598b2587c43/research/heawood-hexagon-real-audit-eight-disjoint-fano-systems.md): edge labels and answers here are **binary**. Let H be the unsigned 28-by-21 hexagon incidence matrix. The kernel remains the cut space by the [integral lattice calculation](https://github.com/eliottcassidy2000/abstract-structures/blob/417869251ae622c8aa0d79279cba703840a48e53/research/heawood-hexagon-integral-lattice-and-repair.md). The binary image has exact weight enumerator
```
1 + 21 z^8 + 42 z^12 + 108 z^14 + 56 z^16 + 28 z^18.
```
The 21 minimum words are exactly the 21 distinct single-flag columns. Thus every seven hexagon-parity erasures and every three wrong hexagon-parity bits are correctable. At eight erasures, exactly the 21 sets of hexagons through a named flag are bad. Four wrong bits are not uniformly correctable: split a weight-eight support into two sets of four and use one as the ambiguous observation.

A transparent exhaustive replay follows. It takes the XOR span of the flag columns, so it enumerates the entire image, not a selected family of rational read vectors. Each flag column marks triples having that point and either of the other two points on its line; a noncollinear triple has at most one such other point.

```js
const lines=[], triples=[];
for(let a=1;a<=7;a++) for(let b=a+1;b<=7;b++) for(let c=b+1;c<=7;c++)
  ((a^b^c)===0 ? lines : triples).push([a,b,c]);
const columns=lines.flatMap(L=>L.map(p=>triples.reduce((w,T,j)=>
  w | ((T.includes(p)&&L.some(q=>q!==p&&T.includes(q))) ? 1<<j : 0),0)));
const span=new Set([0]);
for(const c of columns) for(const w of [...span]) span.add(c^w);
const pop=w=>{let n=0;while(w){w &= w-1; n++;}return n;};
const spec={};
for(const w of span) spec[pop(w)]=(spec[pop(w)]??0)+1;
if(JSON.stringify(spec)!=='{"0":1,"8":21,"12":42,"14":108,"16":56,"18":28}')
  throw Error("unexpected spectrum");
if(new Set(columns).size!==21 || columns.some(c=>pop(c)!==8))
  throw Error("minimum words are not exactly the columns");
```

For one global wrong bit shared between these 28 physical parity reads and extra flag reads, decode the 28-bit block first. If it was corrupted, the unique error has been spent and a spanning tree suffices. If it was clean, the Hamilton-cycle-plus-chords strategy uses at most 19 extra reads. For any fixed extra bank S, the minimum distance of the joint code is exactly the edge connectivity of its calibration graph (zero for a disconnected graph in the injectivity sense): cut differences leave the first block zero, while noncuts have first-block weight at least eight. Thus no fixed flag-bank improvement is gained merely by exploiting the added redundancy in the hexagon block. Nothing here provides fixed-prime cancellation; this distinguishes an exact decoder for a noisy finite statistic from a proof that the statistic measures the arithmetic target.
