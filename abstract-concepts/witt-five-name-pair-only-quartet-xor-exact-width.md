# Five names, pair reports only: the exact quartet XOR budget

The [four-name theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/15aba4cd380de1324edbf5bef189cdd0401e9dad/sources/witt-four-name-overlap-exact-width-distance-budget.md) determines the hidden quartet XOR if no fifth word is present. [The five-through-eight-name budget](https://github.com/eliottcassidy2000/math/blob/cd7f0921c94540b0bfce959760199e1a3188eb64/research/split-witt-top-xor-budget-four-through-eight-names.md) keeps all proper anchored XORs. Here we keep **only the ten pair distances of five named, same-parity words**. Select four named words, take their XOR, and ask how much its weight can change unseen. Equivalently the fifth word is the anchor and the query XORs its four nonanchor differences.

For minimum pair separation 2s, s≥1, the maximum gap is 4J, where
```
J = min(floor(n/4), n−3s, 3n−10s).
```
If n<ceil(10s/3), no such five-word board exists. Every nonnegative j≤J is attainable. In particular five words at separation four hide a quartet XOR gap of four in width seven under pair-only reports, whereas at that width they cannot yet hide anything if every proper anchored XOR is retained.

## Lower bound: one unmatched bank wastes two units of total distance

Ignore the fifth word momentarily. Anchor one of the quartet and form its three-bit column histogram. With the six pair distances of the quartet fixed, a gap of 4j forces j unmatched copies of the even parity bank versus the odd bank. The quartet-only lower bound from Euler gives n≥4j and n≥3s+j.

Now use the fifth word on the side containing those j even banks. Each even bank on the quartet contains one column constant on all four names (000 relative to the anchor) and three balanced 2|2 cuts. A constant quartet column can contribute at most four to the sum over the ten pairs of all five names. Each balanced quartet column can contribute at most six. Thus each even bank contributes at most 4+3·6=22 instead of 24. Every remaining column contributes at most six. Therefore
```
20s ≤ sum of all ten distances ≤ 6n−2j,
```
or n≥ceil((10s+j)/3). This uses the actual common pair reports and does not assume that the fifth word is the same between the two histograms.

## Three exact blocks

Number the first four entries of each of the following tuples as the selected quartet; the fifth is the extra name. Integers encode binary words.
```
width 4, separation 2, gap 4:
  (0, 6,10,12,15)  vs  (0, 9,10,12,15)
width 7, separation 4, gap 4:
  (0,54,90,108,15) vs  (0,57,90,108,15)
```
Both variants of each block have identical ten distances and even word parity. Moreover the quartet XOR is the zero word on the left, and has weight four on the right. A third block is any common five-word code of separation 2b with width ceil(10b/3), available from the [five-word residual formula](./witt-last-overlap-exact-budgets-five-through-eight-names.md); it contributes no gap.

If j≥s, concatenate j width-four blocks. If j≤s≤2j, concatenate s−j width-seven blocks and 2j−s width-four blocks. The resulting width is 3s+j. If s≥2j, concatenate j width-seven blocks and a common code of separation 2(s−2j). The resulting width is ceil((10s+j)/3). Pad with zero columns as necessary. These three regimes attain exactly the maximum of the three lower bounds.

This is a labelled cube statement about the amount lost by pair reports. It does not identify unlabelled tournament isomorphism or provide arithmetic descent.

## Witness replay

```js
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const cases=[
 [[0,6,10,12,15],[0,9,10,12,15],2,4],
 [[0,54,90,108,15],[0,57,90,108,15],4,7]
];
for(const [A,B,d,n] of cases){
 if([...A,...B].some(v=>pop(v)%2||v>=2**n))throw Error('shore');
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){
   const a=pop(A[i]^A[j]),b=pop(B[i]^B[j]);
   if(a!==b||a<d)throw Error('distance');
 }
 const f=X=>pop(X.slice(0,4).reduce((u,v)=>u^v,0));
 if(f(A)!==0||f(B)!==4)throw Error('gap');
}
```
