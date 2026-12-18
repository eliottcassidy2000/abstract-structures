# The two switch squares at the nine-cube exchange barrier

The [40-center exchange census](https://github.com/eliottcassidy2000/math/blob/62fe28e98361233897c67d8194e916537bd45073/research/split-witt-nine-cube-flat-frontier-exchange-barrier.md) finds eight nearest boards at four replacements and 64 at five. The counts have different explanations: the first layer consists of two four-cycles of conflicts; every nearest board sprouts its own eight-position fan at the next layer.

## The eight elementary moves

Number the eight moves from zero. For each row, the columns are deleted words, inserted words, the additional deletion for its fan, and the fan midpoint (not itself an allowed insertion).

```
[[7,351,388,410],[4,87,346,400],431,399]
[[7,25,194,410],[21,199,409,466],42,10]
[[63,293,418,510],[45,255,417,490],278,310]
[[63,99,184,418],[60,111,354,424],147,179]
[[220,321,351,388],[94,140,256,331],501,469]
[[99,184,228,377],[102,180,312,371],201,233]
[[25,194,220,321],[157,206,265,451],112,80]
[[228,293,377,510],[165,246,305,507],332,364]
```

The conflict cycles are (0,1,6,4) and (2,3,5,7), on opposite parity shores. Two moves are adjacent in the conflict graph exactly when their deletions overlap, and also exactly when their insertion lists contain a forbidden distance-two pair. Each adjacent pair shares two deletions. If a set of moves is independent, no incompatibility remains: the insertions from one move are already legal against all old retained centers, and every pair of insertion lists has cleared the only possible cross-move obstruction. Conversely a selection with adjacent moves loses fewer old centers than the number of distinct inserted centers and has a forbidden pair. Therefore the composition polynomial of these moves is
   
    (1 + 4z + 2z²)² = 1 + 8z + 20z² + 16z³ + 4z⁴.

A composition of j moves uses exactly 4j replacements and has j contacts in each of the same four directions (zero-based indices 1,2,6,8), hence 40−8j isolated centers. This polynomial describes compositions of these eight generators only, not every board in more distant shells.

## The fifth replacement

Each of the 64 five-replacement boards contains the whole deletion and insertion pattern of exactly one elementary move. For each move, the fifth deletion is fixed; the allowed fifth insertions are precisely eight one-bit neighbors of the given midpoint. These are all its neighbors except the already specified fifth deletion. Thus the 64 boards split into eight disjoint fans with eight leaves each. This was checked by independently retaining the whole deletion/insertion receipt in the pinned block-enumeration replay, not inferred from the equality 64=8×8.

## Replay for the two-square and directional claims

```js
const C=[0,7,25,42,63,85,90,99,109,112,142,147,161,182,184,194,201,220,228,251,267,278,293,307,316,321,332,351,358,377,388,410,413,418,431,455,464,488,501,510];
const W=[[[7,351,388,410],[4,87,346,400],431,399],[[7,25,194,410],[21,199,409,466],42,10],[[63,293,418,510],[45,255,417,490],278,310],[[63,99,184,418],[60,111,354,424],147,179],[[220,321,351,388],[94,140,256,331],501,469],[[99,184,228,377],[102,180,312,371],201,233],[[25,194,220,321],[157,206,265,451],112,80],[[228,293,377,510],[165,246,305,507],332,364]];
const w=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const E=new Set(['0,1','0,4','1,6','2,3','2,7','3,5','4,6','5,7']);
for(let i=0;i<8;i++)for(let j=i+1;j<8;j++){
 let d=W[i][0].filter(x=>W[j][0].includes(x)).length;
 let t=W[i][1].some(x=>W[j][1].some(y=>w(x^y)===2));
 if(d!==2*(E.has([i,j].join(',')))||t!==E.has([i,j].join(',')))throw Error('conflict');
}
const count=Array(5).fill(0);
for(let m=0;m<256;m++){
 const chosen=W.filter((_,i)=>m>>i&1),j=chosen.length;
 const D=new Set(chosen.flatMap(t=>t[0])),N=chosen.flatMap(t=>t[1]);
 const B=C.filter(x=>!D.has(x)).concat(N);
 if(B.length!==40||new Set(B).size!==40||B.some((x,i)=>B.slice(i+1).some(y=>w(x^y)===2)))continue;
 count[j]++;
 const dirs=Array(9).fill(0);
 B.forEach((x,i)=>B.slice(i+1).forEach(y=>{if(w(x^y)===1)dirs[Math.log2(x^y)]++}));
 if(dirs.some((n,i)=>n!==([1,2,6,8].includes(i)?j:0)))throw Error('directions');
}
if(count.join(',')!=='1,8,20,16,4')throw Error('polynomial');
for(const [D,T,x,y] of W){
 if(w(x^y)!==1)throw Error('missing fan leaf');
 const B=C.filter(t=>t!==x&&!D.includes(t)).concat(T);
 const L=Array.from({length:512},(_,v)=>v).filter(v=>!C.includes(v)&&!T.includes(v)
               &&w(v)%2===w(x)%2&&B.every(t=>w(v^t)!==2));
 const P=Array.from({length:9},(_,i)=>y^(1<<i)).filter(t=>t!==x).sort((a,b)=>a-b);
 if(L.join()!==P.join())throw Error('fan');
}
```

Archive lenses: [disjoint-cycle packing polynomials](https://github.com/eliottcassidy2000/math/blob/4c4a0b12a8dc85a46e695035be03c7ae0cf8ed52/07-reflections/the-master-cycle-packing-polynomial.md) encode compatibility before evaluating counts; [the six-comb toothpick run break](https://github.com/eliottcassidy2000/math/blob/4c4a0b12a8dc85a46e695035be03c7ae0cf8ed52/01-canon/theorems/THM-1256-binary-phase-word-landing-and-toothpick-run-break.md) uses the address of the actual blocker; [the Farey product/Kuratowski check](https://github.com/eliottcassidy2000/math/blob/4c4a0b12a8dc85a46e695035be03c7ae0cf8ed52/04-computation/farey_perfect_product_obstruction_codex_s143.py) separates a numerical product from the graph that witnesses it. The switch geometry is finite and supplies no arithmetic-gluing result.
