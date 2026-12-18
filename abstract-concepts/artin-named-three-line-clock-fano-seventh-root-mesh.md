# A seven-phase Fano clock for three named spectral lines

For the named spectrum {0,δ,2δ}, [the coupled obstruction](https://github.com/eliottcassidy2000/math/blob/ac841f5b1dc8ef44fe0d0da7b7a446948b88e274/research/riemann-artin-named-harmonics-shared-clock-exact-obstruction.md) gives a positive shared horizon lower bound δN≥2π+2 arcsin(1/16), and 8π/3 is sharp for independent inputs. **A correlated clock reaches δN=18π/7**, strictly smaller than 8π/3. This is also the *exact* threshold on the mesh 2π/(7δ), not the claimed continuous optimum.

## Three orbit types, no leakage

Use angle units (multiply time by δ), let θ=2π/7, and write (X,Y,Z) for angle coordinates with sum 9θ; Z is unused time. Choose triples of integer positions as follows and randomly permute the three ports:

    (0,4,5)    weight 3/7
    (1,2,6)    weight 3/7
    (3,3,3)    weight 1/7.

All triples sum to 9. Each of the first two is a cyclic (7,3,1) difference set: its six directed differences comprise every nonzero residue once. The two triples partition the non-3 residues. Therefore modulo 7 each named coordinate is uniform; also each ordered coordinate difference is uniform, since each nonzero difference has probability (6/7)/6 and zero has probability 1/7.

The tested Fourier rows are indexed by (a,b,0) with integer span at most 2. Adding a common integer to the three coefficients changes the multiplier by only a constant phase; coordinate permutations preserve the law. After these operations and sign reversal, every nonconstant row is of type (1,0,0), (2,0,0), or (1,−1,0). The first two vanish by the uniform marginals, and the third by the uniform directed difference. Thus every cross-frequency cubic term really vanishes, including the mixed ones. The support gives a 13-atom positive law on the original addition grid. The gain over independence is exactly 2π/(21δ) in time.

## Finite exact dual on the same mesh

If a clock on the seven-phase grid reaches a horizon of 8θ or less, fill the unused time to 8θ and average over permutations of the resulting three-port simplex. This preserves the required zero rows, since their index set is stable under permutations of the ports and shifting all coefficients. For a triple x=(x₁,x₂,x₃) of integers summing to 8, use the symmetric test function
```
H(x) = −1/4 + (1/3) sum_i [
    (30/100) cos(θ x_i) + (194/100) sin(θ x_i)
  + (91/100) cos(2θ x_i) − cos(θ(x_i−x_(i+1)))
].
```
Every averaged sine/cosine in this expression is a linear combination of admitted tests, so exact rejection would give E H=−1/4. Yet **H>1/20** on all ten sorted simplex triples. The replay gives a rational integer certificate: the sine/cosine tables rounded on denominator 100000 have error <1/100000 entrywise, and the minimum after debiting all errors is 1563521/30000000>1/20. For the entry enclosures, reduce angles to [−π,π], use 3.14159265358979<π<3.14159265358980, and bound the sine/cosine Taylor remainders through degree 24 by π^25/25!; symmetry supplies the other entries. Hence 8 grid steps fail and 9 suffice. The certificate uses the mesh sites, not the whole continuum simplex.

## Archive transfers and scope

- [Four-local Fano kernel](https://github.com/eliottcassidy2000/math/blob/96d6a863941698740632680e5f8983a7365522e5/research/systematic-four-local-fano-kernel-and-sidon-fanin.md): its seven-clock proof uses one occurrence of each directed nonzero difference. Here two disjoint Fano difference sets and a singleton turn that same incidence property into three-port cancellation.
- [Seven-by-thirteen current graph](https://github.com/eliottcassidy2000/math/blob/96d6a863941698740632680e5f8983a7365522e5/07-reflections/private-support-seven-by-thirteen-relative-cohomology-flux-boundary-codex-20260815.md): aggregate counts do not identify a static coupling. Here uniform coordinate histograms alone say nothing about the difference probe; the six directed differences are checked separately.
- [Fruit and fourth tetrahedral coordinate](https://github.com/eliottcassidy2000/math/blob/96d6a863941698740632680e5f8983a7365522e5/05-knowledge/results/fruit_tetrahedron_smith_20261206/TETRAHEDRON.md): a positive length diagram can need a separate coordinate to impose a signed return. In the clock the nonnegative slack completes the three-port sum, and rephasing is legal only after that common sum is fixed.

The arc- and root-based clock estimates concern named or hypothetical finite frequencies; nothing here locates an Artin zero.

## Replay

```js
const mod=x=>(x%7+7)%7;
const C=[100000,62349,-22252,-90097,-90097,-22252,62349];
const S=[0,78183,97493,43388,-43388,-97493,-78183];
const U=[[0,4,5],[1,2,6],[3,3,3]],hist=(pairs)=>Array.from({length:7},(_,j)=>pairs.filter(x=>mod(x)===j).length);
if(hist(U.flat()).join()!=="1,1,1,3,1,1,1")throw Error("partition");
let M=[],D=[];
for(let u=0;u<3;u++)for(let j=0;j<3;j++){
 for(let k=0;k<2;k++)M.push(U[u][j]);
 for(let k=0;k<3;k++)if(k!==j)D.push(U[u][j]-U[u][k]);
}
// Two 3-point orbits each weight 3/7, singleton orbit weight 1/7:
if(hist(M.filter((_,i)=>i<12).concat([3,3])).some(x=>x!==2))throw Error("marginal");
if(hist(D.filter((_,i)=>i<12).concat([0,0])).some(x=>x!==2))throw Error("differences");
let min=Infinity, rows=0;
for(let a=0;a<=2;a++)for(let b=a;b<=(8-a)/2;b++){
 const x=[a,b,8-a-b];
 let f=-75*100000;
 for(let i=0;i<3;i++)f+=30*C[mod(x[i])]+194*S[mod(x[i])]+91*C[mod(2*x[i])]-100*C[mod(x[i]-x[(i+1)%3])];
 // Each stored sine or cosine has error < 1/100000; conservative integer loss.
 min=Math.min(min,f-3*(30+194+91+100));rows++;
}
if(rows!==10 || min<=1500000)throw Error("dual positivity");
console.log({rows,min});
```
