# Spend the gap cap only when a new large gap appears

The [constant-cap frontier](https://github.com/eliottcassidy2000/math/blob/cac940256c5dff726fe003ee1d81cb1dc052bdf6/research/gilbreath_exact_cooling_gap_cap_frontier_20261214.md) certifies 87 successors of 84,047 and 52 of 38,873. On the same fixed initial driver word and using the same [inverse Pascal decoder](https://github.com/eliottcassidy2000/math/blob/b3eb88c471bc705c500fc4363e2106b8eb52cc80/research/gilbreath_exact_inverse_pascal_cooling_decoder_20261214.md), replace the cap at stage k by H_k, the maximum of all initial half-drivers and the first k+1 new half-gaps.

**Why this is legal.** Absolute differences of two numbers in [0,H_k] stay there. All earlier aligned edges and the new launch are therefore bounded at stage k by H_k, but earlier cooling charges need not be recomputed: whatever happens later leaves the existing edges unchanged. The stage needs H_k−1 certified ones on the preceding binary tail. Use the earliest cutoff meeting that threshold, which leaves the largest interval for the next stage. This greedy rule is optimal among schedules for this observer with nondecreasing caps bounding all initial drivers and all launches so far: every admissible schedule has cap at least H_k at stage k, and its prior cutoff cannot be earlier by induction. An earlier start can only make the relaxed minimum count on a fixed terminal interval larger, since every admissible solution on the larger interval restricts to one on the smaller interval. Caps based on other information, moving initial checkpoints and different cooling witnesses are outside that optimality claim.

| Fixed prime | Constant cap | Running cap | Last certified prime | First rejected endpoint |
|---:|---:|---:|---:|---:|
| 84,047 | 87 | **92** | 85,087 | 85,091 |
| 38,873 | 52 | **61** | 39,509 | 39,511 |

This uses only the true future gaps as incoming sizes, not their wall heights, future comparison signs, or even future gap residues in the Pascal decoder. Cooling alone certifies 1. It supplies no all-depth next-gap bound.

Exact replay, using bank and prefixMin from the linked decoder:
```js
function flex(p){
 let b=bank(p),H=Math.max(...b),A=b.findLastIndex(x=>x>1)+1;
 let u=new Uint8Array(p+50000),pr=[];
 for(let j=2;j<u.length;j++)if(!u[j]){
   if(j>=p)pr.push(j);
   for(let q=j*j;q<u.length;q+=j)u[q]=1;
 }
 for(let k=0;k<pr.length-1;k++){
   H=Math.max(H,(pr[k+1]-pr[k])/2);
   if(H<=1)continue;
   const m=prefixMin(b,A,k),U=b.length-A;
   if(m(U)<H-1)return [k,pr[k],pr[k+1]];
   let L=0,R=U;while(R-L>1){const x=(R+L)>>1;if(m(x)>=H-1)R=x;else L=x;}
   A+=R-1;
 }
}
if(flex(84047).join()!=="92,85087,85091"||
   flex(38873).join()!=="61,39509,39511")throw Error("running cap");
```
