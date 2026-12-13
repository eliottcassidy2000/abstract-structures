# First nonmodular pair of moving seven-orbits at a prime cofactor

**Computer-assisted exact result.** Suppose p≠7 is prime, a tournament T has H(T)=7p ordered Hamiltonian paths, and a specified order-seven automorphism moves at least two orbits. For p≤9,777,541, the only possible p are
```
2158693  2163467  3513421  3520009  3550843  9777541 .
```
The first five occur on bare mixed pairs of seven-orbits, with transitive ordinal padding allowed. The last occurs on a mixed pair plus one fixed vertex that distinguishes them, again with transitive ordinal padding allowed. It is the minimum prime cofactor at which the union of the moved orbits need not be a module. This note gives a 7p witness at the new endpoint, not a p witness or a general Chan–Pak result.

This builds on [the mixed-seam census](https://github.com/eliottcassidy2000/math/blob/ee1bee7f251c31b3a71fa7a061aed876c4866524/research/chan-pak-mixed-seven-orbit-prime-gap.md), [the mixed-pair product and two-run bound](https://github.com/eliottcassidy2000/math/blob/830250f00e3892a80460035d9b081d32417e6e05/research/littlewood_two_moved_sevens_first_prime_cofactors_20261213.md), and [the all-order five-cofactor window](https://github.com/eliottcassidy2000/math/blob/4a952c0e8805c69be9e06fd88e2e01cf83e78b82/research/fermat_chan_pak_five_cofactors_two_moving_orbits_all_order_20261213.md).

## Reduction from arbitrary orders

Connect moving orbits if their cross-seam is mixed. Each component has an independent order-seven rotation, because arcs between components and to fixed vertices are uniform on each orbit. Their product acts freely on ordered Hamilton paths, so 49∤7p forces a connected mixed-seam graph. If at least three orbits move, pack a mixed pair before charging the third block. Hamilton paths on disjoint blocks can be merged by selecting the head that beats the other head, preserving the order within each block. The resulting path records both selected paths by restriction. Thus the product bound is H(T)≥4,698,337·175>68,442,787.

Exactly two moving orbits remain. If no fixed vertex distinguishes them, their union U is a module (a subset seen uniformly by every outside vertex). Otherwise pick a distinguishing vertex x and call the fifteen-vertex block S. Up to reversing all orientations and changing indices j to −j in both seven-orbits, take A→x→B. There are exactly six relevant ways that a further fixed vertex y can stop S being a module: y can distinguish A and B in either sense and have either arc to x (four cases), or see both the same way and see x oppositely (two cases). The 16-vertex replay checks all 126 such extensions of the 21 marked core representatives with H(S)<68,442,787; none has count at or below the target. The first count in these checks is 69,345,269. If a marked core already has count strictly above target then induced monotonicity suffices. In the equality case any of the six ways yields a strongly connected 16-vertex extension of a strong 15-vertex tournament. For direct verification at the endpoint, the replay also checks all six extensions of every 15-vertex equality representative. Therefore S is a module whenever the global count is in range.

For either resulting module M, suppose its contracted vertex is in a nontrivial strongly connected component of the quotient. It then lies in a directed triangle. The induced triangle with the module substituted gives at least 3H(M) single-run paths and (|M|−1)H(M) two-run paths (one for each cut of each Hamilton path in M), giving (|M|+2)H(M). For the 14-vertex module this is at least 75,173,392; for the 15-vertex module it is at least 347,103,603. Both exceed the target. The marked vertex is therefore a singleton strong component in the quotient, and H(T) factors as H(M) times the product of the path counts of the other strong components. Since 7 divides H(M) and H(M)>7, the cofactor can be prime only when that product is one. Each other component is then a singleton, giving only transitive ordinal padding.

## The new witness and its flag

On each cyclic block use winning differences {4,5,6} mod 7. Across them use A_i→B_j exactly when i=j, and use A→x→B. This has H=68,442,787 and prime cofactor 9,777,541, verified by trial division through its square root. The 15 adjacency masks, in order A,B,x, are
```
16624,16737,16963,17415,18446,20508,24632,14462,12541,8699,1015,1903,3679,7231,16256
```
The transitive-subset flag has simplex counts (15,105,343,539,448,203,56,7) and mod-2 Betti numbers (1,0,8,2,1,0,0,0). To check the latter, index transitive subsets by size, form the boundary by deleting one point and row-reduce over F2. It is also simply connected: cone off the edges incident to x and all transitive triangles containing x. The remaining edge generators are the B_j→A_i edges for i≠j. The transitive faces with two such edges identify the generators whenever the edges share an endpoint. They form a connected K_{7,7} minus a matching, so all are identified. The transitive triangle A_0→B_0→A_4, with A_0→A_4, kills the common generator. In particular the new obstruction to an actual module is not detected by the fundamental group of the transitive flag.

## Replay

The path recurrence starts with singleton paths and appends one vertex along an arc. The 14/15-vertex indexing is the same as the cited seam census: simultaneous scaling leaves two possible first-block classes and translating a separate origin reduces the seam to a nonconstant binary necklace. Internal mask i chooses i's bits among signs of 1,2,3. Mode 1 has A→x→B. For a new vertex y, bits 0,1,2 in Y tell whether y beats A,B,x respectively. All counters are exact as IEEE integers: even 16! is below 2^53.

```js
const H=(a,b,s,mode)=>{const N=mode?15:14,S=1<<N,ad=new Uint16Array(N),d=new Float64Array(N*S);for(let i=0;i<7;i++){for(const x of a)ad[i]|=1<<((i+x)%7);for(const x of b)ad[i+7]|=1<<(7+(i+x)%7);for(let x=0;x<7;x++)if(s>>x&1)ad[i]|=1<<(7+(i+x)%7);else ad[7+(i+x)%7]|=1<<i;if(mode===1){ad[i]|=1<<14;ad[14]|=1<<(i+7)}if(mode===2){ad[i+7]|=1<<14;ad[14]|=1<<i}}for(let j=0;j<N;j++)d[(1<<j)*N+j]=1;for(let m=1;m<S;m++){let z=m;while(z){let e=z&-z;z^=e;let j=31-Math.clz32(e),v=d[m*N+j];if(!v)continue;let k=ad[j]&~m;while(k){let x=k&-k;k^=x;d[(m|x)*N+31-Math.clz32(x)]+=v}}}return d.slice(-N).reduce((x,y)=>x+y,0)};
const A=Array.from({length:8},(_,i)=>[1,2,3].map((x,k)=>i>>k&1?x:7-x));
const canon=s=>Array.from({length:7},(_,j)=>((s<<j)|(s>>(7-j)))&127).every(x=>x>=s);
const HH=(a,b,s,mode,Y)=>{const N=16,S=1<<N,ad=new Uint16Array(N),d=new Float64Array(N*S);for(let i=0;i<7;i++){for(const x of a)ad[i]|=1<<((i+x)%7);for(const x of b)ad[i+7]|=1<<(7+(i+x)%7);for(let x=0;x<7;x++)if(s>>x&1)ad[i]|=1<<(7+(i+x)%7);else ad[7+(i+x)%7]|=1<<i;if(mode===1){ad[i]|=1<<14;ad[14]|=1<<(i+7)}if(mode===2){ad[i+7]|=1<<14;ad[14]|=1<<i}}for(let j=0;j<15;j++){let block=j<7?0:j<14?1:2;if(Y>>block&1)ad[15]|=1<<j;else ad[j]|=1<<15;}for(let j=0;j<N;j++)d[(1<<j)*N+j]=1;for(let m=1;m<S;m++){let z=m;while(z){let e=z&-z;z^=e;let j=31-Math.clz32(e),v=d[m*N+j];if(!v)continue;let k=ad[j]&~m;while(k){let x=k&-k;k^=x;d[(m|x)*N+31-Math.clz32(x)]+=v}}}return d.slice(-N).reduce((x,y)=>x+y,0)};
const top=68442787, bare=new Set(), marked=new Set();
const prime=n=>{if(!Number.isInteger(n)||n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true};
let count=0, eqCount=0, min=Infinity, minEq=Infinity;
for(const i of [0,3])for(let j=0;j<8;j++)for(let s=1;s<127;s++)if(canon(s)){
  let h=H(A[i],A[j],s,0);
  if(h<=top&&prime(h/7)) bare.add(h/7);
  h=H(A[i],A[j],s,1);
  if(h>top) continue;
  if(prime(h/7)) marked.add(h/7);
  for(const y of [1,2,5,6,3,4]){
    const g=HH(A[i],A[j],s,1,y);
    if(h===top){minEq=Math.min(minEq,g);eqCount++;}
    else{min=Math.min(min,g);count++;}
    if(g<=top)throw Error("a nonmodular 16-site extension survives");
  }
}
if(count!==126||eqCount<1||min!==69345269||minEq<=top)throw Error("wrong extension count");
if([...bare].sort((a,b)=>a-b).join()!=="2158693,2163467,3513421,3520009,3550843")throw Error("bare");
if([...marked].join()!=="9777541"||H(A[0],A[0],1,1)!==top)throw Error("marked");
```
