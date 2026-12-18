# The depth-eight Gilbreath hub has an interior-only four/five return window deck

Start with the [exact depth-eight decision diagram](https://github.com/eliottcassidy2000/abstract-structures/blob/d69f965c4f0ed58cd8f12fd959b2c9145ee725ba/abstract-concepts/gilbreath-hub-decision-diagram-five-seven-eight.md) and the [total five-to-four truncation failure](https://github.com/eliottcassidy2000/math/blob/37267a30c90a6b304627172dd178706790b87877/research/gilbreath-hub-depth-specific-banks-failure-of-window-heredity.md). Let W_m be the admitted language for the separately chosen individually m-permissive bank in the fixed cap-291 hub. Here are the exact numbers of tapes in W_8 whose named window belongs to W_m. Slot indices start at 1. The final column counts a tape once even if several of its windows work.

| Window length | Counts by starting slot | At least one |
|---|---|---:|
| 2 | 1,992,479,424; 21,703,112,640; 7,373,020,128; 31,227,114,684; 29,998,391,466; 0; 0 | 90,289,712,634 |
| 3 | 44,311,780,992; 64,536,161,388; 35,127,846,240; 62,035,549,304; 7,833,899,388; 34,496,943,308 | 240,278,418,071 |
| 4 | 0; 2,860,331,760; 3,891,168,684; 0; 0 | 6,751,500,444 |
| 5 | 0; 28,027,296; 51,504,000; 0 | 79,531,296 |

So neither end of a surviving eight-tape can carry a valid four- or five-window, but both lengths have survivors in slots 2 and 3. At either of these lengths the two successful slot events are disjoint: their union counts are exactly the sums of the two nonzero cells. At length four only about 0.277% of W_8 admits any marked window, at length five about 0.00326%. This is stronger than a single non-hereditary witness. Unlike ordinary fixed-bank truncation, such a claim includes the stricter short-depth tests after restriction.

## Exact replay: lift the shorter decision diagram rather than enumerating windows

Use the `O, gen, solve` from the [depth-eight replay](https://github.com/eliottcassidy2000/abstract-structures/blob/d69f965c4f0ed58cd8f12fd959b2c9145ee725ba/abstract-concepts/gilbreath-hub-decision-diagram-five-seven-eight.md). In `solve`, expose `node, idx, A` by adding these fields to the returned object; they are the existing constructor, level table and child table. The alphabet repeats every five coordinates, so a shorter decision diagram becomes a predicate at window start j by shifting every test level by 5j; terminals are unchanged. Intersect this lifted predicate with W_8 to get a slot count, and take the Boolean union before counting the last column. All counts are exact BigInts.

```js
const M=solve(8), stats=[];
const op=(x,y,and)=>{M.clear();return M.apply(x,y,and);};
for(const m of [1,2,3,4,5]){
 const z=solve(m), slots=[];
 for(let j=0;j<=8-m;j++){
  const memo=new Map;
  const lift=n=>{if(n<2)return n;
   if(!memo.has(n))memo.set(n,M.node(z.idx[n]+5*j,z.A[n].map(lift)));
   return memo.get(n);
  };
  slots.push(op(M.state,lift(z.state),true));
 }
 stats.push([m,slots.map(x=>String(M.count(x))),String(M.count(slots.reduce((s,x)=>op(s,x,false),0)))]);
}
if(JSON.stringify(stats)!=="[[1,[\"0\",\"0\",\"0\",\"0\",\"0\",\"0\",\"0\",\"0\"],\"0\"],[2,[\"1992479424\",\"21703112640\",\"7373020128\",\"31227114684\",\"29998391466\",\"0\",\"0\"],\"90289712634\"],[3,[\"44311780992\",\"64536161388\",\"35127846240\",\"62035549304\",\"7833399384\",\"34496943308\"],\"240278418071\"],[4,[\"0\",\"2860331760\",\"3891168684\",\"0\",\"0\"],\"6751500444\"],[5,[\"0\",\"28027296\",\"51504000\",\"0\"],\"79531296\"]]")throw Error("window deck");
```

## Unrelated archive lenses

- [Gap-tournament deletion deck](https://github.com/eliottcassidy2000/math/blob/55afd043d7a3bd4d272d5a32a9a65f07681f1b58/04-computation/b3_gap_tournament_deletion_deck_codex_S14.py): distinguish the named deletion card from a histogram of cards. Here summing slot counts would get the length-two and length-three union wrong; for the five-windows it works only because the two live slots are disjoint.
- [Berggren resonant-window overlap](https://github.com/eliottcassidy2000/math/blob/55afd043d7a3bd4d272d5a32a9a65f07681f1b58/research/berggren-odd-odd-regulator-resonance-local-height-overlap.md): sharing the same height cutoff does not imply overlap at a named lag. Here shifting a predicate by one hub advance can turn an empty overlap into billions of words, despite identical local length; the cutoff cannot replace the lag.
- [Petersen dual-carrier correction](https://github.com/eliottcassidy2000/math/blob/55afd043d7a3bd4d272d5a32a9a65f07681f1b58/07-reflections/six-patterns-and-where-they-lead.md): the same pair index does not identify two underlying root-space objects. Here the same physical window index does not identify the depth-four and inherited depth-eight observer. Sharpening shorter local constraints can reverse the acceptance bit.

These are exact finite wheel-language counts, not consecutive-prime windows or a solution of Gilbreath's conjecture. The still-open transfer is from the depth-selected models to actual prime gaps, which do not drop tests once a path is extended.
