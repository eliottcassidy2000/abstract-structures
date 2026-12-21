# Six two-row reads on the actual-prime four-phase fibre

[Weil's eight consecutive-prime blocks](https://github.com/eliottcassidy2000/math/blob/a230ef00369b404ff8255c2a0e17fb260244788d/research/weil-gilbreath-near-dyadic-prime-shore-fibres-and-fault-budget.md) with fixed shores have an even four-phase parity register (a,b,c,d), repeated across seven cells at depth 13. [Hardy's seven-read bound](https://github.com/eliottcassidy2000/math/blob/6bb61cbf7e1570a34d70ab040cfdc91c3efbe293/research/hardy-gilbreath-adaptive-phase-read-lower-bound.md) applies to reads of depth-13 cells alone. Adding just **two named adjacent cells on the next row** reduces the sharp budget to **six**: query the first four depth-13 cells, and the first two depth-14 cells. These latter bits are a+b and b+c in F2, since absolute difference reduces to sum mod 2. All six named outputs are distinct physical cells of the two-row board. Each reported bit may be the site of the one lie; an error in a report is not a perturbation to the underlying board.

The six forms a,b,c,d,a+b,b+c are different nonzero forms on a three-dimensional vector space. They are the seven nonzero binary forms with a+c omitted. Every nonzero word tests nonzero on four of the seven forms, so the six-bit code has distance three and nearest-neighbour decoding is unique. Five reads do not suffice even with arbitrary adaptive binary queries: pad the protocol to length five, allowing the single error on any of the five steps. Each word needs six disjoint transcripts (no lie or one lie at a specified step); eight words need 48 distinct transcripts, exceeding 32. The same argument applies to a known affine offset, by subtraction.

**Different physical model.** If adjacent-pair queries *consume* both of their depth-13 inputs, leaving neither available for another test, six reads do not suffice even with feedback. The exact search below proves it for the seven-cell lane. This constraint is not imposed if a depth-14 cell can be measured directly and independently. Thus the statement distinguishes extra row access from stronger postprocessing of a destructively read single row.

## General fixed supplement after reading every phase once

For any full even h-phase fibre, h>=4, take all h singleton reads and supplement with binary pair queries. Pair tests are edges of a graph on the h phases. Every nonzero difference of weight at least four already has enough singletons to survive a lie. A two-phase difference is detected by an additional check exactly when the corresponding vertices have different incidence columns. Equal incidence columns occur precisely for two isolated vertices or the ends of an isolated edge. Thus a usable pair bank has at most one isolated vertex and no component of order two. If k>=h−1 vertices are nonisolated, each connected component uses at least two edges for every three vertices, so ceil(2(h−1)/3) added edges are necessary. On h−1 consecutive phases tile by paths on three vertices; absorb a remainder of one or two into a final path of order four or five. This attains the bound with only adjacent pair reads. This is optimal **among fixed schemes that include every singleton once**, not a claimed global adaptive optimum for larger h.

This certifies parity in a finite bulk lane, not exact absolute magnitudes or the infinite leading-one wall.

## Exact replay for consuming-pair model

```js
const solve=(disjoint,q)=>{let w=[0,3,5,6,9,10,12,15],len=7,qs=[];for(let i=0;i<len;i++){qs.push([1<<i,1<<(i%4),`${i}`]);if(i+1<len)qs.push([3<<i,(1<<(i%4))|(1<<((i+1)%4)),`${i},${i+1}`])}function parity(x){return x.toString(2).split('1').length%2===0}let masks=qs.map(([_,z])=>w.reduce((s,x,i)=>s|(parity(x&z)?1<<i:0),0));let memo=new Map();function f(z,o,ban,d){let a=z|o;if(!(a&(a-1)))return true;if(d===0)return false;let key=[z,o,ban,d].join();if(memo.has(key))return memo.get(key);for(let i=0;i<qs.length;i++){let mask=disjoint?qs[i][0]:1<<i;if(ban&mask)continue;let a=masks[i],b=255^a;if(f(z&a,((o&a)|(z&b)),ban|mask,d-1)&&f(z&b,((o&b)|(z&a)),ban|mask,d-1)){memo.set(key,qs[i][2]);return true;}}memo.set(key,false);return false}return [f(255,0,0,q),memo.get([255,0,0,q].join()),memo.size]};
if (solve(true,6)[0] || !solve(true,7)[0] || !solve(false,6)[0])
  throw Error("decision-tree bounds");
```

## Archive threads
- [June: a single deletion changes the lonely-runner safe measure](https://github.com/eliottcassidy2000/math/blob/04736c4492f19a36726c59030b28df0e824f3ba9/01-canon/theorems/THM-541-lrc14-ap-window-single-hole-collar.md)
- [September: a depth obstruction for E8 parameter fibres](https://github.com/eliottcassidy2000/math/blob/5016d031e5271944106880e3a0dbe0c654371c4d/05-knowledge/results/fs_e8_finiteness_20260917.md)
- [October: exact Collatz current numerators](https://github.com/eliottcassidy2000/math/blob/fb6923b86f3d0869042c693b69147f7f8abec2be/05-knowledge/results/root_current_ground_truth_contact_rotations_20261017.md)
