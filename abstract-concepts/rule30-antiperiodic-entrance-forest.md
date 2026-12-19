# The Rule 30 period-doubling entrances form a binary forest

This refines [the periodic spatial seam map](https://github.com/eliottcassidy2000/abstract-structures/blob/b2368ae9acda38781236c714fbb18a02cfac1585/abstract-concepts/rule30-spatial-boundary-permutation-nonaffine-eight-clock.md) and the [previous full-period necklace count](https://app.slack.com/archives/C0CR5PHT4LR/p1796968240700009). Work on full-period Rule 30 words of dyadic temporal period P≥2, with time rotation R. A word w leaving a zero column reaches the next zero after a finite path, with word Γ(w) immediately preceding that zero. The potential next words v satisfy

    (R+I)v = Γ(w).

An odd-weight Γ(w) has no solution at period P, and has two antiperiodic solutions at period 2P; an even-weight Γ(w) has two complementary solutions at period P. If w has full period P then so does Γ(w), by invertibility and compatibility of Γ with repetitions. Thus both P-period successors, when available, have full period too.

**Exactly which entrances are reachable from the previous period?** Each full-period word v has a unique possible full-period predecessor Γ⁻¹((R+I)v), provided (R+I)v still has full period. If its period is smaller it has period dividing P/2. Then (R+I)(R^(P/2)+I)v=0, so (R^(P/2)+I)v is constant. Full period excludes zero, leaving precisely the all-ones word. In other words the roots of the full-period graph are exactly the words with complementary halves; these are exactly the first full-period words after an actual doubling. A path from such a root cannot enter a cycle, since every nonroot has only one possible predecessor. Those paths form disjoint rooted binary trees, and every branch ends at a leaf with odd exit weight. There can also be other components not reachable from the prior period.

This statement descends to necklaces without merging the two children: if two full-period words are complements and rotations of one another, the necessary rotation is by P/2, making them roots. A child cannot be a root. The exact ambient counts of full-period necklaces are

    roots = 2^(P/2)/P,
    odd exits = 2^(P−1)/P,
    nonleaf vertices = (2^(P−1)−2^(P/2))/P.

Indeed all smaller-period words have even weight, and Γ permutes the full-period words. Consequently every branch from a genuine doubling entrance uses at most 1+(2^(P−1)−2^(P/2))/P seams before doubling again. This is a bound on the **number of seam crossings**, not on the raw count of spatial columns between them.

**Sharp small-clock calculation.** For P=2,4,8 every admissible entrance is a leaf already at its first seam. The table gives entrance representatives up to rotation, with bit zero the least significant phase. The distance between the first P-period and the first 2P-period column is the spatial seam length plus one.

| P | Entrance | Exit Γ(w) | Distance to doubling |
|---:|---:|---:|---:|
| 2 | 1 | 1 | 5 |
| 4 | 3 | 14 | 21 |
| 8 | 15 | 94 | 88 |
| 8 | 45 | 67 | 371 |

Exact replay: enumerate the complementary-half words; quotient by minimal rotation. For each pair (u,v) with v nonzero enumerate w and choose the unique word satisfying Rw=u XOR(v OR w). Iterate from (0,entrance) to (exit,0), counting edges; verify the exit popcount is odd. This recovers the [physical impulse's diagonal pivot spacings](https://app.slack.com/archives/C0CR5PHT4LR/p1796965763840829) 3→8→29→400: all three attain the maximum entrance delay at their level. It makes no assertion about the physical branch at later levels or about the center column.

## The complete period-16 entrance forest

For P=16 there are sixteen entrance necklaces. Their rooted trees contain 634 vertices up to phase rotation and 325 terminal leaves. The worst spatial delay from period 16 to 32 is **3,148,367** columns and the most seams on one branch is 52. The physical entrance at column 400 is the phase class of 40800, whose least rotation as an integer is 1275. Its shortest and longest possible delays in the abstract forest are 87,467 and 893,835, over 16 leaves, agreeing with the older individual branch replay. The known physical first period-32 column is 87867, so that particular entrance follows its shortest branch, not its longest. This comparison does not explain the physical transient's branch choices.

| Entrance mask | Leaves | Shortest delay | Longest delay | Most seams |
|---:|---:|---:|---:|---:|
| 11475 | 1 | 171541 | 171541 | 1 |
| 10965 | 3 | 119348 | 240050 | 3 |
| 9435 | 1 | 125209 | 125209 | 1 |
| 6885 | 1 | 214006 | 214006 | 1 |
| 6375 | 1 | 62791 | 62791 | 1 |
| 5865 | 1 | 114129 | 114129 | 1 |
| 5355 | 4 | 40344 | 235026 | 3 |
| 4845 | 41 | 76107 | 1011919 | 11 |
| 3825 | 3 | 202615 | 322923 | 3 |
| 3315 | 18 | 87338 | 655420 | 8 |
| 2805 | 1 | 26356 | 26356 | 1 |
| 2295 | 213 | 157256 | 3148367 | 52 |
| 1785 | 1 | 44841 | 44841 | 1 |
| 1275 | 16 | 87467 | 893835 | 12 |
| 765 | 5 | 104369 | 457045 | 4 |
| 255 | 15 | 154238 | 657209 | 8 |

Replay: for each entrance use the same seam iteration. In the even case replace its exit u by both solutions v of (R+I)v=u and add the two branches; the bit-prefix XOR of u with initial bit 0 gives one solution, and its complement the other. Add one column per zero-wall crossing, so a chain of seam lengths ℓ₁,…,ℓ_d has delay Σ(ℓᵢ+1). The following 16-bit seam solver avoids enumerating the output word: with L the cyclic left rotation, the one-step recurrence is w=L(u XOR v) XOR [L(NOT v) AND L(w)], and substitution doubling gives the solution in four rounds because v contains a reset.

```js
const P=16, M=65535, rot=(x,k)=>((x<<k)|(x>>>(P-k)))&M;
function step(u,v){
  let w=rot(u^v,1),z=rot(M^v,1);
  for(let k=1;k<P;k*=2){w^=z&rot(w,k);z&=rot(z,k);}
  return w;
}
function seam(seed){
  let u=0,v=seed,n=0;
  while(v){const w=step(u,v);u=v;v=w;n++;}
  return [u,n];
}
const table=[];
for(let h=0;h<256;h++){
  const x=h|((255^h)<<8);
  if(Array.from({length:15},(_,i)=>rot(x,i+1)).some(y=>y<x))continue;
  let K=[[x,0,0]],l=0,lo=Infinity,hi=0,max=0;
  while(K.length){
    let [w,d,s]=K.pop();
    const [u,n]=seam(w);s+=n+1;d++;
    let b=0,z=0;
    for(let i=0;i<P;i++){if(b)z|=1<<i;b^=u>>i&1;}
    if(b){l++;lo=Math.min(lo,s);hi=Math.max(hi,s);max=Math.max(max,d);}
    else K.push([z,d,s],[M^z,d,s]);
  }
  table.push([x,l,lo,hi,max]);
}
if(table.length!==16||table.reduce((a,b)=>a+b[1],0)!==325||
   Math.max(...table.map(r=>r[3]))!==3148367||
   Math.max(...table.map(r=>r[4]))!==52)throw Error(JSON.stringify(table));
```
