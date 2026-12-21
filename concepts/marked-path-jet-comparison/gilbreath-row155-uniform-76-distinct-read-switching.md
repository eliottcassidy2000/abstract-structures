# Row 155: the minimum uniform fault block needs no repeated read

[The 76-read physical design](https://github.com/eliottcassidy2000/math/blob/093e4a558ae30041fb5c7ab8b9cc1a9090c1ae0b/research/gilbreath-row155-uniform-period-40-exact-76-physical-reads.md) reached the minimum uniform distance 40 but repeated masks 3877 and 19243. Two four-column trades give **76 distinct balanced XOR functions** with the same distance 40 on the 20 actual words:

| Remove one of each | Add one of each |
|---|---|
| 9559, 11636, 25063, 27076 | 9591, 11604, 25031, 27108 |
| 3877, 11754, 19243, 27108 | 3883, 11748, 19237, 27114 |

Apply the rows in order; 27108 is an intermediate mask. Distinctness here is on the 20 actual words, not just distinct representatives in a larger ambient space. This settles no internal reread for one minimum period block, not disjointness from an arbitrary earlier bank or the ability to concatenate unlimited distinct periods.

## Why the trade preserves every distance

Write each column in signs ±1, normalizing at word 0. If four coordinate masks XOR to zero, their four signs multiply to +1 at every word. Negate one column and multiply the four columns by the normalized 4-by-4 Hadamard matrix with character rows indexed 0,3,5,6. Each new sign is then again ±1: its unnormalized sum has an odd number of minus signs, hence is ±2. Reorient each new column at word 0. Orthogonality preserves the full row Gram matrix and therefore every Hamming distance. Each new column stays balanced, being a linear combination of balanced columns. The nonautomatic test is physical representability: the new signs must be linear XORs on the rank-15 chart. The explicit outputs above pass that test, and the following verification does not rely on the trade-discovery search.

```js
const C=[0,1,2,4,8,14,16,32,64,96,128,256,512,1024,1216,2048,4096,8192,16384,16400];
const M=[847,29905,2639,30416,2993,3877,19243,3877,19243,4281,8626,4790,10428,5501,7287,7794,6008,5723,6553,9107,7062,10909,7626,7652,9559,11347,11864,10076,9963,11636,11754,12399,20209,12910,18417,12446,13989,31034,14248,31282,15527,28989,14791,19650,15304,17868,16267,31509,17454,17823,18334,20126,19615,20947,22601,23260,21318,21221,21673,25906,22182,27708,22900,22906,25063,26851,27368,25580,25173,25211,27076,29961,30466,32262,31757,32513];
const steps=[[[9559,11636,25063,27076],[9591,11604,25031,27108]],[[3877,11754,19243,27108],[3883,11748,19237,27114]]];
const p=x=>{let r=0;while(x){r^=1;x&=x-1;}return r;};
for(const [old,add] of steps){for(const m of old){const i=M.indexOf(m);if(i<0)throw Error("remove");M.splice(i,1);}M.push(...add);}
if(M.length!==76||new Set(M).size!==76)throw Error("distinct");
const sig=m=>C.reduce((s,x,i)=>s+(p(x&m)<<i),0);
if(new Set(M.map(sig)).size!==76)throw Error("actual distinctness");
for(const m of M)if(C.reduce((s,x)=>s+p(x&m),0)!==10)throw Error("balance");
for(let i=0;i<C.length;i++)for(let j=0;j<i;j++)
 if(M.reduce((s,m)=>s+p((C[i]^C[j])&m),0)!==40)throw Error("distance");
```

## Physical masks for the seven surviving replacements

In the source packing, use the following hexadecimal replacements (27108 cancels between trades). They are also obtained by linear elimination against the original physical mask bank, so no use of unavailable coordinates is required.
```
3883 200000000000000000000000000000000000000242000000000010001040000000
9591 10c300000100000800104000000a
11604 200000000000000000000000000000000000001201000001000018001040000001
11748 200000000000000000000000000000000000000001000001000018001040000001
19237 200000000000000000000000000000000000000280000000000010001000000009
25031 2c3000001000008001000000003
27114 2000000000000000000000000000000000000000c3000001000018001000000008
```

A second exact check: all 6004 balanced masks lie in the hyperplane perpendicular to the XOR of the 20 words, which is 15169. The original and switched designs both span that entire 14-dimensional hyperplane (ordinary binary elimination). Thus balance hides one linear direction in the ambient chart, while still separating all actual possibilities. This is independent of the prime-renewal step.

Archive translations: [the folded NFA and actual-word bank](https://github.com/eliottcassidy2000/math/blob/30dc391cfd597037512c9c86b2ae45e080dcc773/research/gilbreath-folded-wheel-optimal-actual-word-xor-banks.md) distinguish physical XORs from abstract cuts; [three-way Frobenius wall patches](https://github.com/eliottcassidy2000/math/blob/6c65cd2f7f2f206379b5c85726693973cf0b3220/research/heraclitus-gilbreath-three-wall-patches-frobenius-smith.md) warn that pairwise identities alone need not certify realizability of the full set; [rooted tournament CRT windows](https://github.com/eliottcassidy2000/math/blob/9a5acc3e8dc384e2f310474dc6a3a7a70d805134/research/euclid-chan-pak-shared-root-composition-and-crt-window-obstruction.md) give an analogous reason to check integral placements after a composition has preserved its projected invariant.
