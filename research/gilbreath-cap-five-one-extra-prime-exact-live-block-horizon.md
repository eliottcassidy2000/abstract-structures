# Sharp one-prime horizons in the ten-unit live Gilbreath block family

Start from the indefinitely extendable 7# states of the [ten-unit entropy calculation](https://github.com/eliottcassidy2000/math/blob/ab1a7c909d162f9859f97463f9fefbe453c9a156/research/gilbreath-cap-five-ten-unit-return-exact-entropy-and-live-states.md), at the phase 100+64k. Impose one additional prime q>1050 on the 64-gap blocks, starting at an arbitrary q-phase and any live state. This is an exact continuation question in the live block family; it does not impose that extra prime on the first 100 gaps.

## The fixed physical frame and the obstruction

The four states are (residue mod 105, last gap) = (67,3),(71,3),(74,1),(74,3). The two components are the first two and the last two. Position-displacements for each block are exactly 210 plus the change in the displayed residue (so 206/210/214 in the first component, 210 in the second). Thus subtract the residue's offset from its component origin (67 or 74). In this frame the base strictly advances by 210 every block, irrespective of the branch, and every path is just a set of offsets from this base.

In component I there are 53 offsets present on every path; in II there are 54. Use these sets:

- I: 7, 9, 12, 16, 21, 25, 30, 34, 37, 39, 42, 46, 51, 55, 60, 64, 67, 69, 72, 85, 90, 91, 96, 109, 112, 114, 117, 121, 126, 130, 135, 139, 142, 144, 147, 151, 156, 160, 165, 169, 172, 174, 177, 184, 187, 189, 190, 195, 196, 201, 202, 204, 207.
- II: 2, 5, 9, 14, 18, 23, 27, 30, 32, 35, 39, 44, 48, 53, 57, 60, 62, 65, 72, 75, 77, 78, 83, 84, 89, 90, 92, 95, 102, 105, 107, 110, 114, 119, 123, 128, 132, 135, 137, 140, 144, 149, 153, 158, 162, 165, 167, 170, 183, 188, 189, 194, 207, 210.

One mod-210 collision is not captured by those intersections: in I, offsets 4 and 214 differ by 210. If the earlier block must avoid 214, it must end in state (67,3); if the next block must avoid 4, it must start in (71,3). Each avoidance separately works, but both blocks cannot be traversed consecutively. These are the only distinct offsets congruent modulo 210 in either component. The path displacement and all offset assertions are finite checks; the replay below generates the paths directly from the Pascal differences.

## Exact formula for the maximum

At clock origin zero, every mandatory offset a gives a forbidden single block at t=−a/210 mod q. In component I also mark t=−214/210 mod q as the beginning of a forbidden pair (t,t+1), neither member individually forbidden. Sort the mark times cyclically as t_i, including the pair start as a single mark; write e_i=1 for a pair and 0 for a singleton. With t_next lifted into the next period when needed, the exact maximum number of complete blocks is

`max_i(t_next − t_i − 1 + e_next)`.

Changing the initial residue translates all times by the same amount. The formula permits starting at the second member of a forbidden pair and ending at its first member when approaching the next instance. To prove sharpness, note that any two occupied clock phases belonging to offsets not congruent modulo 210 have cyclic distance at least (q−214)/210, hence at least 4. Indeed, multiply a signed phase difference by 210; after adding the offset difference it is a nonzero multiple of q. Thus isolated optional offsets can always be avoided by one legal transition, and a completely unrestricted block between them can connect any needed endpoints in the component. The only two-block cluster is the pair already excluded. This proves both necessity and sufficiency of the marked-gap calculation.

Examples (I, II): 1051: (64,64); 1061: (40,40); 1063: (85,85); 1103: (47,46); 1201: (97,97); 2003: (114,113); 5003: (214,214); 10007: (714,714). Independently checked by direct maximum-run DP through two periods of each prime.

## Path replay

```js
let d=[4];for(let i=0;i<163;i++) d.push(((i===0)^((i&27)===26))?5-d.at(-1):d.at(-1));
for(const C of [[337,357],[370,372]]){
 let o=Math.floor(C[0]/5),P=[];
 for(const v of C){
  let L=[[Math.floor(v/5)-o,v%5+1,[]]];
  for(let i=99;i<163;i++){
   let M=[];for(let [x,g,A] of L) for(let h of [g-d[i],g+d[i]])
    if(h>=1&&h<=5&&[3,5,7].every(p=>(o+x+h)%p))M.push([x+h,h,[...A,x+h]]);
   L=M;
  }
  for(let [x,g,A] of L){
   let w=5*((x+o)%105)+g-1;
   if(C.includes(w)){
    if(x!==210+Math.floor(w/5)-o)throw Error("displacement");
    P.push({v,w,A});
   }
  }
 }
 let S=[...new Set(P.flatMap(p=>p.A))].sort((a,b)=>a-b);
 console.log(P.length,S.filter(a=>P.every(p=>p.A.includes(a))),S.filter(a=>S.includes(a+210)));
 if(C[0]===337)console.log(P.filter(p=>!p.A.includes(214)).map(p=>p.w),
                          P.filter(p=>!p.A.includes(4)).map(p=>p.v));
}
```

Archive checks: the [mixed-prime capacity calculation](https://github.com/eliottcassidy2000/abstract-structures/blob/e0d6340/research/gilbreath-wheel-mixed-prime-deletion-capacities.md) distinguishes individual occupancy from a shared compatible choice; the [Mondrian affine collision atlas](https://github.com/eliottcassidy2000/math/blob/585589fac04deeec061df2ca9ea01fe4d1321b88/research/mondrian-24-affine-scale-collision-rays-and-multiplicities.md) distinguishes coincident geometric exclusions from individual pair tests; the [Collatz carry/router distinction](https://github.com/eliottcassidy2000/abstract-structures/blob/38469771629dff8dbf394fbcaf047a9ca97dd9bd/research/collatz-terminal-guard-sharp-integer-valued-polynomial-degree.md) is the same warning about discarding a state before the next check. Here the concrete state seam changes the maximum (1103, 2003), not merely the number of realizations.

These are continuations in a synthetic wheel automaton, not consecutive-prime or prime-wall bounds.
