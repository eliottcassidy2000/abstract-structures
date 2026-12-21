# Row 155: eight disjoint minimum uniform XOR blocks

**Exact finite result.** There are eight pairwise disjoint 76-read fixed linear banks on the same 20 actual words. Each bank has every pair distance 40. Their union uses 608 distinct physical XOR functions and has every pair distance 320, correcting any 159 wrong answers. Any initial k of the eight blocks attains the counting lower bound 76k for distance 40k: a binary read separates at most 100 of the 190 pairs. This is not an infinite no-reread extension, an avoidance result for an arbitrary prior bank, or a proof of Gilbreath.

The base comes from [two Hadamard trades](./gilbreath-row155-uniform-76-distinct-read-switching.md) on the [76-read construction](https://github.com/eliottcassidy2000/math/blob/093e4a558ae30041fb5c7ab8b9cc1a9090c1ae0b/research/gilbreath-row155-uniform-period-40-exact-76-physical-reads.md). An independent [no-reread construction](https://github.com/eliottcassidy2000/math/blob/0a495fee24289f2813c265e3d5759bf8080c257f/research/cauchy-gilbreath-row155-76-distinct-physical-xor-reads.md) has the same one-block parameters.

## From symmetry to packing

The four independent affine dependency masks on the 20 word labels are 60,897,25856,786497. Permute labels with the same membership signature in these masks. This preserves the dependency space, hence permutes actual affine-evaluation columns. Normalize at word 0 to recover a linear XOR, unique in the rank-15 chart. Affine permutation preserves all pair distances and cut balances. Search for disjoint translates and verify them below.

```js
const C=[0,1,2,4,8,14,16,32,64,96,128,256,512,1024,1216,2048,4096,8192,16384,16400];
const M=[847,2639,2993,3877,3883,4281,4790,5501,5723,6008,6553,7062,7287,7626,7652,7794,8626,9107,9591,9963,10076,10428,10909,11347,11604,11748,11864,12399,12446,12910,13989,14248,14791,15304,15527,16267,17454,17823,17868,18334,18417,19237,19243,19615,19650,20126,20209,20947,21221,21318,21673,22182,22601,22900,22906,23260,25031,25173,25211,25580,25906,26851,27114,27368,27708,28989,29905,29961,30416,30466,31034,31282,31509,31757,32262,32513];
const perms=[C.map((_,i)=>i),...[[0,16,3,4,2,5,6,9,8,7,14,1,11,13,10,15,17,12,19,18],[0,15,3,4,5,2,6,7,8,9,14,11,12,10,13,16,1,17,18,19],[0,16,2,4,5,3,18,7,8,9,14,17,11,10,13,1,15,12,6,19],[0,17,2,4,3,5,19,9,8,7,10,16,1,14,13,15,11,12,18,6],[0,11,2,5,3,4,19,9,8,7,13,15,16,14,10,12,17,1,18,6],[0,16,5,3,2,4,19,7,8,9,13,11,12,10,14,1,17,15,18,6],[0,11,5,4,2,3,18,7,8,9,10,1,17,14,13,12,16,15,6,19]]];
const p=x=>{let r=0;while(x){r^=1;x&=x-1;}return r;};
const sign=m=>C.reduce((a,x,i)=>a+(p(x&m)<<i),0);
const reverse=new Map(Array.from({length:32768},(_,m)=>[sign(m),m]));
const U=new Set;
for(const a of perms){
  if(new Set(a).size!==20)throw Error("permutation");
  const W=M.map(m=>{
    const v=sign(m);
    let w=a.reduce((s,j,k)=>s+((v>>j&1)<<k),0);
    if(w&1)w^=(1<<20)-1;
    const q=reverse.get(w);
    if(q===undefined||U.has(q))throw Error("physical, disjoint");
    U.add(q);
    return q;
  });
  if(W.length!==76)throw Error("size");
  for(const m of W)if(C.reduce((s,x)=>s+p(x&m),0)!==10)throw Error("balance");
  for(let i=0;i<20;i++)for(let j=0;j<i;j++)
    if(W.reduce((s,m)=>s+p((C[i]^C[j])&m),0)!==40)throw Error("distance");
}
if(U.size!==608)throw Error("total");
```

To convert any returned coordinate mask to raw packed bits, use elimination on the packed word difference basis as in [the original folded-wheel word bank](https://github.com/eliottcassidy2000/math/blob/30dc391cfd597037512c9c86b2ae45e080dcc773/research/gilbreath-folded-wheel-optimal-actual-word-xor-banks.md). The disjointness test is on induced answers rather than arbitrary ambient masks. It is exactly the missing requirement for appending several 76-read blocks without asking the same logical XOR again.

Other cross-archive mechanisms: [Frobenius wall-patch cancellation](https://github.com/eliottcassidy2000/math/blob/6c65cd2f7f2f206379b5c85726693973cf0b3220/research/heraclitus-gilbreath-three-wall-patches-frobenius-smith.md) uses a space of dependence relations rather than a pair statistic; [bilateral Chan–Pak length marks](https://github.com/eliottcassidy2000/math/blob/a189682ad0c04aa0c3ed2915dad05676d05b995b/research/heraclitus-chan-pak-bilateral-carry-collision-and-reversible-length.md) distinguish the full read from an invariant common to multiple realizations.
