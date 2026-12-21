# Binary third row collapses both physical gap ceilings to 39 primes

The [unrestricted physical caps](https://github.com/eliottcassidy2000/abstract-structures/blob/3d9c115f48a207591f61bb9d6ae4f29578b550a6/concepts/marked-path-jet-comparison/gilbreath-physical-half-gap-4-5-global-ceilings.md) are 41 sites at full gaps ≤8 and 75 at full gaps ≤10. If the literal third row, measured in half-gap units, must be binary and nonzero, the sharp *all-wheel* ceiling is **39 sites for both caps**. This is an unconditional upper bound on actual consecutive-prime windows. A single admissible shape of gap cap 8 attains it in the full wheel; actual attainment is conditional on Dickson.

## Two-gap transfer

Sieve odd integers by 3,5,7,11,13,17,19 in one period W=9,699,690. For each retained site store the maximum path length with each pair of last half-gaps (a,b) and a flag f for whether the third row has shown a one. Earlier site histories can be dropped: for next half-gap g, the exact next height is | |a−b|−|b−g| |. Reject height >1, and update f by OR with the height. The pair a=0 or b=0 is an initial sentinel; g≥1, so it cannot occur once a full pair exists. Every true capped run past 19 is one of these increasing paths, even though the paths can skip eligible wheel sites. The boundary component crossing the period cut is just (−1,1), so no path of interest is split.

The exact binary maxima (number of prime sites rather than number of third-row cells) are:

| Maximum sieving prime | Full gap cap 8 | Full gap cap 10 |
|---|---:|---:|
| 7 | 44 | 44 |
| 11 | 41 | 41 |
| 13 | 40 | 40 |
| 17 | 40 | 40 |
| 19 | 39 | 39 |

The small-prime exception is harmless: the entire initial cap-8 and cap-10 prime component ends at 113 and has only 30 primes (including 2), as checked in the physical-cap note.

## Full-wheel lower witness

The following 39 wheel sites have gaps ≤8, binary nonzero third row, and miss a residue class modulo each prime ≤39:

    14711, 14713, 14717, 14719, 14723, 14731, 14737, 14741, 14743, 14747, 14753, 14761, 14767, 14771, 14779, 14783, 14789, 14797, 14803, 14809, 14813, 14821, 14827, 14831, 14837, 14843, 14851, 14857, 14863, 14867, 14869, 14873, 14879, 14881, 14887, 14891, 14893, 14897, 14899

The missed-residue test for primes beyond 19 only needs 23,29,31,37. All larger primes exceed the length. To lift at unit scale, prescribe a translate divisible by the wheel period and pick avoiding residues for those extra primes. Give each skipped odd site not already guarded its own fresh prime greater than the diameter and greater than 39. Then on the CRT progression all skipped positions are composite for large translates. The selected forms satisfy admissibility by the residue check, so Dickson gives an actual consecutive-prime run.

The archive ingredients are [transfer with marked addresses](https://github.com/eliottcassidy2000/math/blob/5c7e086411ca395e317cae355ae95fe07c4c63cc/research/eight-plane-zeckendorf-ferrers-three-sheet-addresses.md), [integer local checks rather than parity alone](https://github.com/eliottcassidy2000/math/blob/5c7e086411ca395e317cae355ae95fe07c4c63cc/research/weil-moore-57-edge-grid-exact-smith-and-transversal-lattice.md), and the [finite capped-run wheel reduction](https://github.com/eliottcassidy2000/math/blob/d5ac2404a39bad95223baffb66ce919d489da525/research/gilbreath-bounded-prime-runs-exact-finite-reduction-to-admissibility.md). This is a maximal length for the specific literal binary requirement, not a proof of the global Gilbreath wall.

```js
function best(H,ps){
 const W=2*ps.reduce((a,b)=>a*b,1),N=W/2,B=new Uint8Array(N);
 for(const p of ps)for(let i=(p-1)/2;i<N;i+=p)B[i]=1;
 const R=H+1,S=R*R*2,ring=Array.from({length:H+1},()=>new Uint16Array(S));let best=0,end=0;
 // Include the tiny wrap component by starting H odd cells before zero.
 for(let i=-H;i<N;i++){
  const row=ring[(i+H)%(H+1)];row.fill(0);
  if(B[(i+N)%N])continue;
  row[0]=1;
  for(let g=1;g<=H&&i-g>=-H;g++){
   const old=ring[(i-g+H)%(H+1)];
   for(let a=0;a<=H;a++)for(let b=0;b<=H;b++)for(let f=0;f<2;f++){
    const l=old[2*(a*R+b)+f];if(!l)continue;
    const d=a?Math.abs(Math.abs(a-b)-Math.abs(b-g)):0;if(d>1)continue;
    const F=f|d,k=2*(b*R+g)+F;
    if(row[k]<l+1)row[k]=l+1;
    if(F&&l+1>best){best=l+1;end=2*i+1;}
   }
  }
 }
 return {H,W,best,end};}
console.log(best(4,[3,5,7,11,13,17,19]));
console.log(best(5,[3,5,7,11,13,17,19]));
```
