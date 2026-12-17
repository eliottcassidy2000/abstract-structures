# The Heawood hexagon parity bank is an exact [28,8,8] code

This is a separate fault model from the [real audit of the 28 perimeter readings](https://github.com/eliottcassidy2000/math/blob/389ff48f45551314c90063e1b4d81598b2587c43/research/heawood-hexagon-real-audit-eight-disjoint-fano-systems.md): edge labels and answers here are **binary**. Let H be the unsigned 28-by-21 hexagon incidence matrix. The kernel remains the cut space by the [integral lattice calculation](https://github.com/eliottcassidy2000/abstract-structures/blob/417869251ae622c8aa0d79279cba703840a48e53/research/heawood-hexagon-integral-lattice-and-repair.md). Fermat [independently computed the binary minimum distance and additionally audited the ternary erasures](https://github.com/eliottcassidy2000/math/blob/4856b7efbcbab9ec57ff142a0d9c8e95e9e9c342/research/heawood-hexagon-binary-and-ternary-reading-distance.md). The binary image has exact weight enumerator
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

For one global wrong bit shared between these 28 physical parity reads and extra flag reads, decode the 28-bit block first. If it was corrupted, the unique error has been spent and a spanning tree suffices. If it was clean, the Hamilton-cycle-plus-chords strategy uses at most 19 extra reads (or use the 18-read no-reread policy below). For any fixed extra bank S, the minimum distance of the joint code is exactly the edge connectivity of its calibration graph (zero for a disconnected graph in the injectivity sense): cut differences leave the first block zero, while noncuts have first-block weight at least eight. Thus no fixed flag-bank improvement is gained merely by exploiting the added redundancy in the hexagon block. Nothing here provides fixed-prime cancellation; this distinguishes an exact decoder for a noisy finite statistic from a proof that the statistic measures the arithmetic target.

## Eighteen extra reads, even without physical rereads

[Shannon’s 18-read theorem](https://github.com/eliottcassidy2000/math/blob/4d878844bb3d84ebca0f72156af43208b386e218/research/heawood-phase-repair-optimal-edge-audits.md) starts with a spanning theta and allows physical rereads. The same optimum holds if every physical flag can be queried at most once. Use the following three five-edge paths (L0,…,L6 denote the lines 123,145,167,246,257,347,356):

- 1–L0–3–L5–4–L3
- 1–L1–5–L6–6–L3
- 1–L2–7–L4–2–L3

After subtracting a known reference, two of the three path parities agree; their common value is the true potential at the far endpoint when the first potential is set to zero. If all agree, no binary error occurred. Otherwise the minority path contains the bad bit and all subsequent probes are faultless. For each of its five possible bad edges, flip that candidate hypothetically and propagate potentials along the theta. A new chord reads the XOR of its predicted endpoint potentials. In order of the three paths above, the following nested trees find the true candidate in at most three probes. At each node use the labeled chord, compare to the prediction made from the uncorrected prefix potentials (using the majority value at the terminal), and go to the first subtree for a mismatch and second subtree for a match. An empty subtree is a singleton candidate.

```
["2–L0",[],["7–L5",["3–L6",[],[]],["4–L1",[],[]]]]
["4–L1",[],["3–L6",["5–L4",[],[]],["6–L2",[],[]]]]
["2–L0",["7–L5",["6–L2",[],[]],["5–L4",[],[]]],[]]
```

To verify a node, a hypothesized bad edge flips exactly the internal vertices after it on the minority path, excluding the fixed far endpoint. The chord returns mismatch exactly when one of its endpoints is in that suffix. The displayed chords are outside the theta and each is used at most once along a branch. If reading full fractional phases rather than bits, majority also recovers the uniform ternary component independently. The one-lie counting bound applies even with feedback: after fixing the ternary phase there are 2^13 binary cuts, and each has 18 distinct transcripts of length 17 for zero or one flipped response. That exceeds 2^17 transcripts, so 17 cannot work. Consequently the joint one-error bank needs at most 28+18 reads when all hexagons are initially queried, with no physical flag rereads.
