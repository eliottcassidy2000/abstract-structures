# Cap ten: 31 is the locally sharp last gap count for half-gap apex 3

This strengthens the 41-gap wheel cutoff in [the primary cap-eight/cap-ten note](https://github.com/eliottcassidy2000/math/blob/f4cc266b7ad736bcb7c7203b8e8c2035bca4d237/research/riemann-gilbreath-real-prime-caps-eight-ten.md): **for consecutive primes above 17, with every gap at most 10, the apex of the half-gap tape cannot be 3 if there are at least 32 gaps.** The number 31 is sharp for local admissibility, not established as sharp for consecutive primes. An apex 2 is not excluded.

## Reduction and finite certificate

Let g_i denote half-gaps, so g_i in {1,2,3,4,5}. Write D for ordinary absolute adjacent differences. The first row is at most 4, and D²g is at most 3: a 4 in this second row would require adjacent first differences 0 and 4, hence two consecutive equal half-gaps of 1 or of 5. Such a triple of prime labels above 3 is impossible modulo 3. For an apex of 3, [extremal-height rigidity](https://github.com/eliottcassidy2000/abstract-structures/blob/3cce6e1c9d40a2bf4a1d42cb92ec591a7d5acc30/abstract-concepts/gilbreath-cap-three-all-parity-fibers-exact-degree.md) requires every second-row entry to be 0 or 3 and its divided-by-3 Pascal apex to be 1.

Take all paths on the 30030 wheel, with steps twice the half-gaps. This search terminates: each period has a gap from 1 to 17 between neighboring reduced residues, and no step can bridge it. Test the second-row condition on each appended triple. A path exhausts the 17-wheel iff its vertex labels meet all 17 residues; otherwise some translation by a multiple of 30030 avoids 17. This is exactly the translation test, not a prime realization. The whole DFS visits 162221 prefixes including the empty rooted paths. Among apex-3 paths the last lengths 32,33,34,35 have respective counts 56,20,2,2 before testing 17 and zero after. Exactly two length-31 paths survive. Testing the larger primes up to 31 keeps both; a prime greater than 32 cannot be exhausted by 32 labels.

```js
const Q=[2,3,5,7,11,13], W=30030;
const good=x=>Q.every(p=>x%p), hist={}, kept={}; let visits=0;
function go(x,g,pts) {
  visits++;
  if(g.length>=3) {
    let y=[...g];
    while(y.length>1) y=y.slice(1).map((v,i)=>Math.abs(v-y[i]));
    if(y[0]===3) {
      hist[g.length]=(hist[g.length]??0)+1;
      if(new Set(pts.map(v=>v%17)).size<17)
        kept[g.length]=(kept[g.length]??0)+1;
    }
  }
  for(let h=1;h<=5;h++) if(good(x+2*h)) {
    const j=g.length;
    if(j>=2) {
      const d=Math.abs(Math.abs(h-g[j-1])-Math.abs(g[j-1]-g[j-2]));
      if(d!==0&&d!==3) continue;
    }
    go(x+2*h,g.concat(h),pts.concat(x+2*h));
  }
}
for(let r=1;r<W;r++) if(good(r)) go(r,[],[r]);
if(visits!==162221 || Math.max(...Object.keys(hist).map(Number))!==35 ||
   Math.max(...Object.keys(kept).map(Number))!==31 || kept[31]!==2)
  throw Error("census mismatch");
```

An explicit locally admissible 31-gap tuple starts at 1948841467, ends at 1948841683, and has half-gaps
```
2,1,5,4,5,4,5,4,5,1,5,1,5,4,5,1,5,1,5,4,3,2,1,2,3,4,5,4,5,4,3
```
This is a translate of root residue 14587 by 64896 whole periods; trial modular checks clear all primes through 31, and direct integer differencing gives 3. Local admissibility here is a statement about the offset tuple; we do not assert any prime at this particular translation or any adjacency realization. The same maximum 31 was obtained with an independent incremental XOR calculation on the second-row bits.

Three archival analogues: [Conway’s exact endpoint-layer cutoff](https://github.com/eliottcassidy2000/math/blob/c440c1cb4d0417fa0aad17b072dbf454228523b2/05-knowledge/results/meta_fibonacci_one_sided_walks_20261013.md) separates a discrete bound from a smooth approximation; [the Lonely Runner unit-residue lemma](https://github.com/eliottcassidy2000/math/blob/bd1bf99174405584b3514cde5b5e1d23e35d5692/01-canon/theorems/THM-593-unit-residue-lemma-tight-slope.md) illustrates why coverage of every residue can be decisive rather than an average; [the paired-port tournament candidate](https://github.com/eliottcassidy2000/math/blob/f1d3a087f50f67a6f9d8f566c3c5a2ad918cf2cb/05-knowledge/results/session291_cluster_ports_20261113/ports/PROOF.md) explicitly distinguishes a valid formal combination from a realized physical object. The next cap-ten target is height 2, which is not extremal on the second row.
