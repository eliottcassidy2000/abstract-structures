# A203069 chooses a unique narrow optimum in every sufficiently large seam

The [all-ranks seam theorem](https://github.com/eliottcassidy2000/math/blob/6966bb0372208cef3291c9da204542fc7a703689/research/hardy_additive_seam_all_ranks_after_gap_seed_20261213.md) gives the exact number of errors and all minimizing masks. This note decides *which* of those masks to use when keeping [A203069](https://oeis.org/A203069) as the address order.

Let q≥64 be a power of two and k=q/8. An optimal mask has eight bad cliques on the cosets of some dimension-(r−3) address subspace K. Its width in a chart is the maximum positional span of its cosets. The natural kernel K₀ is the low-bit subspace {0,…,k−1}.

**For q≥1,024, K₀ is the unique minimum-width optimal mask in the clipped A203069 order.** The closest width-(k−1) optimal block layout, in maximum per-address motion, is obtained by stably sorting the greedy chart into its eight natural intervals, leaving all in-block order intact. It moves every address by at most eight positions. These are statements about *globally minimum-error masks*. A band with a narrower but higher-error feasible assignment is not excluded by this uniqueness theorem.

## Uniform bandwidth and relocation bounds

More generally let P be any chart of q addresses whose inverse positions satisfy |P⁻¹(x)−x|≤Δ, starting at zero. Then:

- The natural kernel has width at most k−1+2Δ.
- Every other kernel has width at least 3k/2−1−2Δ. Indeed project K onto the three high bits. If its image has dimension j≥1, its largest high label is at least 2^j−1. The fiber over that label has k/2^j members, so its largest low address is at least k/2^j−1. Hence K contains an address at least (2^j−1)k+k/2^j−1≥3k/2−1. Its position and that of zero witness the stated width.
- If k>8Δ, the width comparison is strict. Any move that puts an optimal mask into consecutive k-blocks has width at most k−1+2δ in the old order, where δ is its maximum move. The stable sort into the natural blocks has δ≤Δ: the natural order is a feasible assignment of that same block's old positions to its new slots, and uncrossing makes the sorted assignment at least as good. Thus no minimizing move can use another kernel. It cannot put a natural block into any different slot either: the sorted positions within the group are each within Δ of their own slot and at least k−Δ>Δ from the corresponding position in a different block. Another uncrossing proves that keeping in-block order gives an optimal move.

The [sharp width-eight certificate](https://github.com/eliottcassidy2000/math/blob/d8dd131d0782519de8222ce4be5daaf051701f2d/05-knowledge/results/a203069-sharp-window-and-isolated-prime-displacements.md) gives Δ=8 for the full permutation. Clipping to labels at most q preserves this bound. No deletion occurs before original position q−8. A smaller original position therefore keeps its old displacement; a larger original position keeps a clipped position at least q−8 and can only move earlier, so neither signed displacement exceeds 8.

The optimal width for q≥1,024 is determined by just the boundary neighborhoods: for each natural block it is the difference between the maximum and minimum chart positions. With displacement Δ, only the first and last 2Δ+1 labels of the block can attain those extrema. Straight greedy replay gives:

| q | Best global-optimum width minus (k−1) | Minimum move |
|---:|---:|---:|
| 1,024 | 6 | 4 |
| 2,048 | 3 | 3 |
| 4,096 | 3 | 3 |
| 8,192 | 5 | 3 |
| 16,384 | 6 | 4 |
| 32,768 | 2 | 2 |
| 65,536 | 4 | 4 |
| 131,072 | 6 | 4 |
| 262,144 | 2 | 2 |

## Bounds for arbitrary, rather than optimal, repairs

Natural order has least feasible width exactly k−1 for every q≥64. The pullback attains it. To rule out width k−2, the six addresses (0,k−1,2k−2,3k−3,4k,8k−4) have xor zero and gaps at least k−1. Every arc between them would have to be good. The XOR of all 15 edge evaluators on an even xor-zero set is zero: the coefficient of each row covector is the xor of all six addresses. Thus the 15 simultaneous unit right-hand sides are impossible. In any chart with displacement Δ the same witness gives width at least k−1−2Δ, whether or not the board minimizes the number of errors.

At the *second* cost, there is a different scale. For q≥32,768 the [one-row second-mask classification](https://github.com/eliottcassidy2000/math/blob/f7dc376776b220795485682da840dddc973c0868/research/heraclitus_additive_seam_second_cost_mask_classification_20261213.md) says every such mask changes one row of an optimum. Its initial bad degree is q/8−1; all error-count increase 3q/8 is incident to this row, so its final bad degree is q/2−1. In **any** order a row of this degree needs width at least ceil((q/2−1)/2)=**q/4**. Thus A203069 can display a global optimum at width at most q/8+15, but no second-cost mask below q/4. This separation uses the changed-row structure, not the prime-gap series.

## Replay of the table

```js
function chart(q){
 const cap=2*q+64,p=new Uint8Array(cap);p.fill(1,2);
 for(let d=2;d*d<cap;d++)if(p[d])for(let j=d*d;j<cap;j+=d)p[j]=0;
 const used=new Uint8Array(q+32);used[1]=1;
 const low=[2,3],P=[0];let x=1;
 for(let n=2;P.length<q;n++)for(let y=low[n&1];;y+=2){
  if(y>=used.length||x+y>=cap)throw Error("sieve coverage");
  if(used[y]||p[x+y])continue;
  used[y]=1;while(used[low[n&1]])low[n&1]+=2;x=y;if(y<=q)P.push(y-1);break;
 }
 const k=q/8,pos=Array(q);P.forEach((x,i)=>pos[x]=i);
 if(pos.some((y,x)=>Math.abs(y-x)>8))throw Error("clip displacement");
 let overhead=0,move=0;
 for(let b=0;b<8;b++){
  const a=pos.slice(k*b,k*(b+1)).sort((x,y)=>x-y);
  overhead=Math.max(overhead,a.at(-1)-a[0]-(k-1));
  for(let j=0;j<k;j++)move=Math.max(move,Math.abs(a[j]-(k*b+j)));
 }
 return [overhead,move];
}
const got=Array.from({length:9},(_,r)=>chart(2**(r+10)));
if(String(got)!=="6,4,3,3,3,3,5,3,6,4,2,2,4,4,6,4,2,2")throw Error(got);
```
