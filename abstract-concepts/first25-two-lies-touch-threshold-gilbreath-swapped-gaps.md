# Two wrong answers: sharp physical touch threshold and a swapped prime-gap witness

## Square-sum paths

Use the ten undirected Hamilton paths in the square-sum graph on {1,…,25} with prescribed initial vertex 18. Read the XOR of at most two physical edge-presence bits; a wrong answer corrupts a returned bit, not the stored edge. A cap applies per execution branch. This extends the [one-error adaptive result](https://github.com/eliottcassidy2000/math/blob/b2fba487f1bd655edec8a0f05ae21cbb7de70ecb/research/heraclitus-first25-adaptive-physical-edge-touch-budgets.md).

**The minimum per-edge cap for correcting two wrong answers is three, even with feedback. Under cap three, the minimum fixed bank has 19 queries.** The adaptive query count at cap three is not settled here: it is between 9 and 19 inclusive.

For the feedback lower bound on cap, take any two of the actual paths whose symmetric difference has two edges. A cap of two permits at most four disagreements along the adversary's common transcript. At successive disagreements use alternating truthful answers from the two paths; at agreements use the shared answer. Each path needs at most two lies, so no adaptive tree can distinguish the two. More generally the argument works whenever cap times raw difference size is at most twice the allowed number of lies.

For fixed queries under cap three, the eight raw distance-two pairs impose the constraints in the [fixed-bank physical fan-out atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/b037dee98a935cf73d8a27e28827465b0afcdb9a/abstract-concepts/first25-square-sum-local-xor-physical-edge-fanout.md). The two differing coordinates in each pair must have total degree at least five. In fact they cannot be queried together because such a query contributes zero to their separation and consumes two of the at most six touches. The eight constraints form six disjoint edges and a two-leaf star on the physical coordinates. Six edges require 30 touches; the star needs at least seven (center 3 and leaves 2,2). At most two touches per query gives at least ceil(37/2)=19 fixed queries.

The following bank has distinct queries, no physical edge appears more than three times, and all 45 pair separations are at least five, so nearest answer word decodes two errors. For the adaptive query-count lower bound, pad a tree to a common depth k. For each path the lie sets of sizes 0,1,2 give distinct transcripts; transcript families for different paths must be disjoint. At k=8, ten times (1+8+28) is greater than 2^8.

```js
const G=(a,b)=>b?G(b,a%b):a, E=[], A=Array.from({length:26},()=>[]);
for(let b=2;b<=25;b++)for(let a=1;a<b;a++)if([4,9,16,25,36,49].includes(a+b)){
 const i=E.length;E.push([a,b,G(a,b)]);A[a].push([b,i]);A[b].push([a,i]);
}
const paths=[];
function dfs(x,S,F,d){
 if(d===25){paths.push(F);return;}
 for(const [y,i] of A[x])if(!(S&(1<<y)))dfs(y,S|(1<<y),F|(1n<<BigInt(i)),d+1);
}
dfs(18,1<<18,0n,1);
if(paths.length!==10)throw Error("paths");
const ix=E.map((e,i)=>i).filter(i=>new Set(paths.map(f=>f>>BigInt(i)&1n)).size>1);
const word=f=>ix.reduce((a,i,j)=>a|(Number(f>>BigInt(i)&1n)<<j),0);
const W=paths.map(word),P=[];
for(let i=0;i<W.length;i++)for(let j=0;j<i;j++)P.push([i,j,W[i]^W[j]]);
const pc=x=>{let k=0;for(;x;x&=x-1)k++;return k};


const queries=[4097,8196,8448,288,10,80,4100,4128,2560,65540,9,2112,528,1026,640,17408,1032,16512,3];
if(new Set(queries).size!==19 || queries.some(q=>pc(q)>2))throw Error("queries");
if(ix.some((_,j)=>queries.filter(q=>q&(1<<j)).length>3))throw Error("cap");
const dist=P.map(p=>queries.reduce((d,q)=>d+(pc(p[2]&q)%2),0));
if(Math.min(...dist)!==5)throw Error("distance");
```

## Gilbreath: a live-prime witness against forgetting the order of two gaps

The consecutive-prime windows (241,251,257,263,269,271) and (541,547,557,563,569,571) each start at 1 modulo 30 and have span 30. Their half-gap rows are respectively (5,3,3,3,1) and (3,5,3,3,1). They have the same multiset, coordinatewise parity, and final residue. The absolute-difference apex is respectively 0 and 2. Direct trial division through 23 checks both sequences and the intervening composites (every number is at most 571).

For a local observer whose output depends only on the half-gap coordinates it touches, a cap of two touches per coordinate does not permit deciding apex ≤1 with two wrong binary answers: the same feedback adversary applies to the two swapped coordinates. Any position-blind moment of the half-gaps gives exactly the same answer even without noise. This is a concrete information obstruction on actual prime windows, not an assertion about the leading prime-2 boundary of Gilbreath's conjecture.

The [Project Zeros paired-transport result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ff7f84fa88e5b4d1174d03ff21dfd20acbe3756e/sources/heraclitus-project-zeros-sharp-joint-transport-second-moment.md) makes the distinction numerical: the positionwise coupling here has absolute displacement sum 4 and squared displacement sum 8, but coupling the equal multisets optimally costs zero and erases the very swap that changes the apex. This use is a finite observer comparison, not a theorem about filtration descent.

## Three archive draws

- [Septimal toothpick stalk](https://github.com/eliottcassidy2000/math/blob/6e133aa3ed41b6edc8388172b0a366226716472f/01-canon/theorems/THM-2372-hard-septimal-signed-stalk-and-toothpick-divisibility.md): the aggregate defect there leaves a sparse set of actual handoff positions. Here distance-two handoffs likewise localize the budget to a sparse support graph: six isolated pairs and a star yield a packing lower bound that aggregate clean capacity misses.
- [Antipodal hypercube landmarks](https://github.com/eliottcassidy2000/math/blob/828ee42007e43db0f66b9bbaf26da042e4041da1/05-knowledge/results/chanpak_moonshine_prime_blocks_20261118/LANDMARK_CUT_SELECTOR.md): the old resolving-set test asks every pair to have at least one histogram distinction. A version robust against corruption of two individual binary returns instead needs five distinctions per pair; histogram resolution alone does not certify that.
- [Pépin half-turn and Fermat-line mirror](https://github.com/eliottcassidy2000/math/blob/b4234f728c0516b5fc521c001d69e26f3d2508d5/01-canon/theorems/THM-4800-pepin-as-the-valuation-two-collatz-branch-trivial-cycle-half-turn-fermat-line-arc-mersenne-mirror.md): a reflection can coexist with a distinguished origin. In the XOR bank, complementing all raw bits is invisible to every two-edge query; these ten paths avoid the complementary ambiguity, but a larger family containing a complementary pair would need a singleton or a reference bit.
