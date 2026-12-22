# Actual consecutive primes: seven-gap natural cycle needs three fresh binary queries with trusted span

**Proved unconditionally for the prescribed first-stage observer; not the unrestricted adaptive optimum or the leading-wall conjecture.** The [dyadic cycle theorem](https://github.com/eliottcassidy2000/math/blob/3662954d835ec6fe437849e7c893fa2bc907cf1b/research/hadamard-gilbreath-binary-apex-adaptive-cycle-lucas-exact-dyadic-lower.md) obtains a k-read lower bound from all 2^k−1 single-error candidates conditional on Dickson at longer lengths. We can remove one endpoint candidate altogether, and the smaller packet now has literal seven-gap witnesses.

## A missing endpoint is harmless

Consider 2^k−2 consecutive candidate gap positions with alternating binary target labels, k≥3. The whole span is trusted; all adjacent intervals have already been queried. On each candidate exactly one distinct adjacent report lies by the same amount D; every later interval answer distinguishes only membership in its contiguous gap block. In the induced circular candidate order there are T=2^k−2 color transitions. Each binary query can remove at most two transitions across its two child lists, so depth k−1 would require all 2^(k−1) leaves and equality at every internal node.

At the root, equality forces both daughter blocks to have odd cardinality (closing an even alternating block adds a transition instead of losing two in total). The selected daughter is physically consecutive, because the candidates form one physical interval and the query selects an interval. Follow it. At any subsequent odd contiguous alternating block the circular closure has no color transition. Equality forces a strictly internal odd selected subblock, so follow that branch. The last internal node is a three-position contiguous A,B,A block, where equality demands isolating the physical middle position. Its singleton report has already been used. Contradiction. Thus k further reads are needed despite the missing endpoint.

## Literal data

Take the adjacent half-gap reports b=(1,5,1,3,5,1,5) and trusted half-span 27. Every candidate equals b+6e_j (0-based j); j=0 is not needed. The following six consecutive-prime windows exist:

| j | consecutive primes | apex of absolute half-gap difference triangle |
|---|---|---|
| 1 | 305717, 305719, 305741, 305743, 305749, 305759, 305761, 305771 | 0 |
| 2 | 1705817, 1705819, 1705829, 1705843, 1705849, 1705859, 1705861, 1705871 | 2 |
| 3 | 11445209, 11445211, 11445221, 11445223, 11445241, 11445251, 11445253, 11445263 | 0 |
| 4 | 59009, 59011, 59021, 59023, 59029, 59051, 59053, 59063 | 2 |
| 5 | 2394629, 2394631, 2394641, 2394643, 2394649, 2394659, 2394673, 2394683 | 0 |
| 6 | 9198557, 9198559, 9198569, 9198571, 9198577, 9198587, 9198589, 9198611 | 2 |

Each has identical ordered residues (5,7,5,7,1,11,1,11) modulo 12. All have half-span 27. All 330 integer positions in the six closed windows were independently trial-divided. Thus their apices alternate 0,2,0,2,0,2, and any adaptive observer receiving the displayed adjacent transcript requires at least three extra *fresh* reads for zero versus positive, even with all those mod-12 residues supplied. Three suffice for any one-lie seven-gap tape with exact span: if the reports disagree with the span, the location is the unique index whose reported gap is wrong. A length-four read splits the seven candidate locations 4/3, then length-two reads and fresh length-two chords identify the remaining location, always in ≤3 reads. With consistent sum there is no wrong adjacent report. Hence the exact prescribed-stage total is 7+3=10.

The witness search indexed all seven-gap words below 20,000,000 (1,233,034 distinct word/start-residue records with half-gaps <128), tested ±6,±12,±18,±24 offsets off zero-apex words and stopped at a six-position obstruction. No claim of earliestness. The six actual windows alone are a standalone certificate.

## Independent replay
```js
const rows=[[1,[305717,305719,305741,305743,305749,305759,305761,305771],0],[2,[1705817,1705819,1705829,1705843,1705849,1705859,1705861,1705871],2],[3,[11445209,11445211,11445221,11445223,11445241,11445251,11445253,11445263],0],[4,[59009,59011,59021,59023,59029,59051,59053,59063],2],[5,[2394629,2394631,2394641,2394643,2394649,2394659,2394673,2394683],0],[6,[9198557,9198559,9198569,9198571,9198577,9198587,9198589,9198611],2]];
const b=[1,5,1,3,5,1,5],isPrime=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true};
function apex(a){a=a.slice();while(a.length>1)a=a.slice(1).map((x,i)=>Math.abs(x-a[i]));return a[0]}
for(const [j,p,c] of rows){let got=[];for(let i=p[0];i<=p.at(-1);i++)if(isPrime(i))got.push(i);if(String(got)!==String(p))throw Error("consecutiveness");let g=p.slice(1).map((x,i)=>(x-p[i])/2);if(String(g)!==String(b.map((v,i)=>v+(i===j?6:0)))||apex(g)!==c||String(p.map(x=>x%12))!=="5,7,5,7,1,11,1,11")throw Error("fiber")}
const Q=[];for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)if(j-i<6)Q.push(((1<<(j-i+1))-1)<<i);
function solve(S,C,d){if(!(S&C)||!(S&~C))return true;if(!d)return false;return Q.some(q=>{let a=S&q,b=S^a;return a&&b&&solve(a,C,d-1)&&solve(b,C,d-1)})}
if(solve(126,84,2)||!solve(126,84,3))throw Error("depth");
```

## New archive lenses
- [June large-owner two-block determinant](https://github.com/eliottcassidy2000/math/blob/a18c2dee2aaa0a46a96f9e98b9e8b348dbc1131f/07-reflections/lrc-large-owner-two-block-determinant-rank1-obstruction-s595.md) distinguishes local admissibility from a common CRT-automaton solution. Here six independent cut witnesses would not suffice; the six tapes must fit one actual first transcript.
- [August Keller five-face norm matrix](https://github.com/eliottcassidy2000/math/blob/a18c2dee2aaa0a46a96f9e98b9e8b348dbc1131f/07-reflections/keller-five-face-tropical-norm-matrix-and-cassini-sidecar-codex-20260816.md) records branch multiplicity and hidden Newton faces rather than a single pole. Here the colored order and the legality of a specific singleton probe must survive, not only the tally of positive apices.
- [August fixed-a triangle period](https://github.com/eliottcassidy2000/math/blob/a18c2dee2aaa0a46a96f9e98b9e8b348dbc1131f/07-reflections/jc2-exceptional-fixed-a-triangle-period-codex-20260824.md) uses a genuine three-branch closure relation, not merely pairwise branch tests. Here the last consecutive A,B,A triple is likewise exactly the unresolvable seam under the physical no-reread restriction; permitting a fresh singleton would destroy it.

These are interior zero-test lower bounds and do not prove Gilbreath itself.
