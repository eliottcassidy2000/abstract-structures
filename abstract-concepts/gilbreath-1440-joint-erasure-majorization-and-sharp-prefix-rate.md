# Exact joint checksum storage for the 1440-phase erasure witness

The original [six-coordinate phase witness](https://github.com/eliottcassidy2000/math/blob/70d39243edb0057190548d4aa3845aeb53cedad1/research/gilbreath-1440-witness-152-states-six-phase-reads.md) and [one-window prefix optimum](https://github.com/eliottcassidy2000/math/blob/0db161b5ce7d2ff2c58b405ee503e3d7f6edbf87/research/gilbreath-1440-erasure-optimal-prefix-storage-13-over-8.md) assume 128 possible switch words. Here there are m independent windows, with at most one announced phase erasure **per window**, and a separately trusted joint checksum of the words. Phase vectors may be chosen independently from the successful options for each word. The checksum code is prefix-free. The criterion is recovery of the words, not actual prime realization.

## The missing edges give two components

Write a word as a five-bit address `u=w&93` and a sheet `s=w&34`. At each address the sheets 0,32,34 form a triangle; sheet 2 has no edge to any triangle, at any address. Within a sheet the four coordinate flips 1,4,8,64 are always edges. Flip 16 is always an edge on sheet 2; on the triangle component it is present exactly when bit 0 of the address is set. These are all edges (complete exact replay below). Thus the components are a 32-word cube and a 96-word triangle bundle. The cube partitions into 16 clique edges, and its bipartition has two equal 16-word classes. The triangle bundle partitions into 32 clique triangles and has a balanced three-coloring: color = sheet index plus parity of the address, modulo three. Each triangle reads all three colors exactly once.

## Sharp joint profile, not just the largest class

Two distinct tuples conflict exactly when their words are equal or adjacent in every coordinate. The component in each coordinate is therefore an invariant of confusability for the tuple. A component pattern with r triangle coordinates and m-r cube coordinates has a clique partition and matching balanced coloring with
```
K_r = 3^r 2^(m-r) colors,
C_r = 32^r 16^(m-r) words per class.
```
Indeed the clique partitions multiply, and a joint independent class can take at most one word per product clique. Hence the j largest checksum classes take at most `C_r min(j,K_r)` words of this component pattern. This bound holds even with an arbitrarily large alphabet.

Reuse the integers 1 through `K_r` as color labels in each component pattern. Different patterns do not conflict. Aligning these local labels attains *every* j-prefix bound simultaneously, so the exact majorizing profile of class sizes is
```
W_j = sum over r with K_r >= j of binom(m,r) C_r,  1 <= j <= 3^m.
```
Divide by `128^m` for uniform words. For any prefix code, assigning its shortest lengths to the largest masses minimizes its expected length. Partial summation then shows that this profile beats every competing class profile for those lengths (dropping surplus codewords if needed). Running Huffman on the displayed profile is therefore the exact optimum, not merely an attainable upper bound. The minimum number of symbols is `3^m`, by the all-triangle pattern. For m=2, the weights are four 9s, two 8s and three 4s over 64, giving **25/8 bits** total instead of 13/4 for two separate checksums.

## Sharp asymptotic storage

Let R be the number of triangle components; it is binomial with parameter 3/4. Given R=r, the optimal label J is uniform on 1,...,K_r. Thus (H(J|R)=m(1/4+(3/4)\log_2 3)). Let `Rhat(J)` be the first r with `J<=K_r`. Then the nonnegative error `D=R-Rhat(J)` satisfies `Pr(D>=d | R=r)<=(2/3)^d`, since the color ranges have ratio 3/2. Its mean is at most two and its entropy is uniformly bounded (compare with a geometric distribution of mean two by the entropy inequality). Since R is recovered from J and D, `H(R|J)<=H(D)=O(1)`. The binomial entropy is `(1/2) log_2 m+O(1)` by Stirling, and a prefix code costs within one bit of H(J). Therefore the optimal mean is
```
m(1/4 + (3/4) log_2 3) + (1/2) log_2 m + O(1).
```
The logarithmic term is genuine: the color reveals the number of triangle components up to bounded-entropy uncertainty.

## Exact replay of the graph
```js
function mk(){
const P=[13,19,23,29,31,41,43],D=[[2,6,10],[5,6,9,12],[16,19],[15,18],[4,7],[2,5,30],[11,14,30,36,39]];
let all=[[]];for(let a of D)all=all.flatMap(q=>a.map(r=>[...q,r]));
const M=Array.from({length:128},(_,w)=>{
const T=[8661,...Array.from({length:8},(_,j)=>1155*j)],H=[];
for(let j=0;j<7;j++){let a=1155*j+576,b=a+3;if(w>>j&1)[a,b]=[b,a];H.push(a);T.push(b);}
return all.filter(q=>P.every((p,i)=>T.every(t=>t%p!==q[i]))&&H.every(h=>P.some((p,i)=>h%p===q[i]))).map(q=>q.slice(1));
});
const dist=(A,B)=>Math.min(...A.flatMap(a=>B.map(b=>a.filter((v,i)=>v!==b[i]).length)));
return {M, E:Array.from({length:128},(_,i)=>Array.from({length:128},(_,j)=>i!==j&&dist(M[i],M[j])===1))};
}
const {E}=mk();
let edges=0;
for(let i=0;i<128;i++) for(let j=i+1;j<128;j++){
  const d=i^j,A=i&34,B=j&34;
  const p=A===B ? [1,4,8,64].includes(d) || (d===16 && (A===2 || !!(i&1)))
               : ((i&93)===(j&93) && A!==2 && B!==2);
  if(E[i][j]!==p) throw Error([i,j]);
  edges+=Number(p);
}
if(edges!==392) throw Error(edges);
```

## Archive tests
- [Four-comb toothpick fibre](https://github.com/eliottcassidy2000/math/blob/0a6e958bb50ecff1e6d4f9e2b66f4c62b43d308b/01-canon/theorems/THM-1127-four-comb-toothpick-self-similarity.md): keep the original torus carrier and count exact fibres. Here retaining the two component types is what turns a single independent-set bound into an exact full profile.
- [Reset-two frieze and source guards](https://github.com/eliottcassidy2000/math/blob/0a6e958bb50ecff1e6d4f9e2b66f4c62b43d308b/05-knowledge/results/frieze_collatz_reset2_20261007.md): a coordinate lift does not supply its missing arithmetic guard. The checksum recovers the switch word from phase readings; it still does not turn a modular phase menu into simultaneous primes.
- [Noble incidence flags versus edgewise subdivision](https://github.com/eliottcassidy2000/math/blob/0a6e958bb50ecff1e6d4f9e2b66f4c62b43d308b/05-knowledge/results/noble_subdivision_flags_20261004.md): equal total counts do not imply interchangeable flags. Here the 32/96 split, not total word count, determines the optimal repeated-read budget and its second-order term.
