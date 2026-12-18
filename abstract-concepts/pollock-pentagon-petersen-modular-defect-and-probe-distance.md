# Pollock: pentagon-to-Petersen defect and comparison distance

These are exact finite tests, not Pollock representation theorems.

## Modular graph obstruction

The tetrahedral and octahedral images modulo 5 are both {0,1,4}, and modulo 10 both {0,1,4,5,6,9}, by finite residue evaluation (for the tetrahedral sequence use indices modulo 20; the octahedral polynomial can be read mod 10). On distinct vertices the allowed-difference graphs are C5 and C5[K2]. The second graph has five blocks of two, indexed mod 5. Every bijective Petersen labeling by Z/10 has at least two edges across nonadjacent blocks. This minimum is attained using outer labels 0,1,2,3,4, inner labels 5,7,6,9,8, with outer edges i↔i+1, inner i↔i+2 and matching spokes.

For the lower bound, edge transitivity lets us put the only potentially bad edge on a spoke. On either legal pentagonal rim the block moves are 0,±1. If one rim winds, all five moves have identical sign, so each rim (the second uses the complementary labels) has exactly one vertex per block; the second rim must also wind. The spoke partner map in the block coordinates is i↦±2i+b: adjacency on the outer rim cannot map to adjacency on the inner rim by girth five, so the partner map identifies one C5 with the complement of the other. Its displacement runs over all five residues and gives two bad spokes. If neither winds, each rim has block span at most two in a lift to the integers, because a return across three units costs six moves. By block capacity and rotation/reflection the first has occupancies (2,2,1,0,0), the second (0,0,1,2,2). At most one spoke from block 1 can be legal, and if exactly one is illegal then the two block-0 vertices must map to block 4. The two vertices in each doubly occupied end block are adjacent along their rim: traversing the span and returning takes four moves, and the extra move repeats the end block. The two spokes and those rim edges form a 4-cycle, impossible.

For comparison, [the archive's all-moduli local basis test](https://github.com/eliottcassidy2000/math/blob/ece52dd8c238062f08b988af5fc8d2e3277ce0da/research/pollock-five-families-exact-all-moduli-local-bases.md) addresses value coverage, not this embedding obstruction. [Brady](https://arxiv.org/abs/1509.04316) proves the seven-octahedral assertion for N>exp(10^7) using a different, 6-regular quaternion graph; its nonbacktracking avoidance test is a model for a graph proof with arithmetic content.

## Same graph, a stronger observation than unrestricted cuts

Given ordered summands a_1,…,a_k of known total N, label each pair by a_i+a_j and read the signed difference on each disjoint-pair edge. This is a constrained potential code on KG(k,2). For k=5, the comparison pentagon on cyclic adjacent pairs (step two) has distance 2, whereas all 15 Petersen edges have distance 9. For k=7 all 105 reports have distance 60. Thus on valid tuples there is unique correction of up to 4 or 29 arbitrary wrong reports in the full banks. This does not imply uniqueness given N alone or find a tuple for an unrepresented N.

For the pentagon, a nonconstant cyclic potential has at least two changes, and if all pair-sum differences agree then their differences are constant; the odd-cycle pair-sum map forces a constant slot difference, which is zero by the known total. For the full banks, sort the nonconstant vector of slot differences. On every four entries A≤B≤C≤D, A+B differs from C+D unless all equal; A+C differs from B+D unless A=B,C=D; and A+D differs from B+C at least when D=C,B>A or B=A,D>C. These mandatory tests depend only on the equality pattern. The following replay evaluates every nonconstant pattern and independently checks the modular bound.

```js

const E=[];for(let i=0;i<5;i++){E.push([i,(i+1)%5],[5+i,5+(i+2)%5],[i,5+i]);}
const bad=(a,b)=>[2,3].includes((a-b+10)%5);
let best=15,hist=Array(16).fill(0);const a=[0];
function dfs(u){if(a.length===10){const w=E.reduce((s,[i,j])=>s+bad(a[i],a[j]),0);best=Math.min(best,w);hist[w]++;return;}for(let x=1;x<10;x++)if(!(u>>x&1)){a.push(x);dfs(u|1<<x);a.pop();}}
dfs(1);if(best!==2||hist[2]!==1920||E.reduce((s,[i,j])=>s+bad([0,1,2,3,4,5,7,6,9,8][i],[0,1,2,3,4,5,7,6,9,8][j]),0)!==2)throw Error("Moore comparisons");
function lb(n){
 let w0=Infinity;
 for(let mask=1;mask<2**(n-1);mask++){
  const a=[0];for(let i=0;i<n-1;i++)a.push(a.at(-1)+(mask>>i&1));
  let w=0;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)for(let l=k+1;l<n;l++){
   const [A,B,C,D]=[a[i],a[j],a[k],a[l]];
   w+=Number(A!==C||B!==D)+Number(A!==B||C!==D)+Number(D===C&&B>A||B===A&&D>C);
  }
  w0=Math.min(w0,w);
 }
 return w0;
}
if([5,6,7].map(lb).join()!=="9,27,60")throw Error("comparison code");
function wt(a){let n=a.length,r=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)for(let l=k+1;l<n;l++){
 const [A,B,C,D]=[a[i],a[j],a[k],a[l]];
 r+=Number(A+B!==C+D)+Number(A+C!==B+D)+Number(A+D!==B+C);
}return r;}
const v=[6,-4,6,-4,-4],pair=v.map((a,i)=>a+v[(i+1)%5]);
if(wt(v)!==9||pair.filter((r,i)=>r!==pair[(i+2)%5]).length!==2||wt([6,-1,-1,-1,-1,-1,-1])!==60)throw Error("sharp witnesses");
console.log({best,minimalLabelings:hist[2],distances:[5,6,7].map(lb)});

```

Sharpness occurs on actual figurate tuples: tetrahedral (10,0,10,0,0) and (4,4,4,4,4) of total 20 attain 2 and 9; octahedral (6,0,0,0,0,0,0) and (0,1,1,1,1,1,1) of total 6 attain 60. Ordered slots, not sorted representations, are the code messages.

Archive comparison: the [tournament pentagon boundary register](https://github.com/eliottcassidy2000/math/blob/71bc16fffa33c3d6f10e86fa44b48eedfc2ebe59/research/m05-petersen-two-pentagon-boundaries-tournament-holonomy.md) and the [free-potential cut code](https://github.com/eliottcassidy2000/math/blob/0921a990fc85993d1a1d182a2c94a0f6758a70a8/research/petersen-cut-code-adaptive-detection-twelve-reconstruction-thirteen.md) read different channels of the same geometry. The free-potential case admits a single-vertex cut of weight three; the pair-sum restriction eliminates those defects. This kind of retained-information distinction is also why an exact polyhedral counting test, such as the [archive's Ehrhart probe](https://github.com/eliottcassidy2000/math/blob/3f5ab0a26cc0669a8c435ae72f7fad995469d43a/04-computation/ehrhart_independence_test.py), needs the correct feasible set, not only its low-dimensional shadow.
