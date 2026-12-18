# A prime-wheel rigidity law for ideal moment pairs

Let p be an odd prime, and A,B two lists of p−1 integers with equal power sums in degrees 1 through p−2. In their mod-p residue histograms, **either they agree exactly, or one list is concentrated entirely at one residue and the other uses every remaining residue once.** In particular, joint admissibility at p forces exact histogram agreement. This distinguishes a genuinely informative wheel read from a histogram already forced by moments and admissibility.

## Proof

Let d_i be the count at residue i in A minus that in B. The p−1 equations Σ i^k d_i=0 over F_p, for k=0,…,p−2, have rank p−1: a polynomial of degree ≤p−2 that vanishes on all p residues is zero. Their kernel is the constant vectors, since all those powers sum to zero. Thus all d_i≡δ mod p.

If δ=0 the integer bounds |d_i|≤p−1 imply all d_i=0. Otherwise choose 1≤δ≤p−1. Each d_i is δ or δ−p, and the integer sum is zero, so exactly p−δ entries are positive. Their total δ(p−δ) is at most p−1. Only δ=1 or p−1 is possible, giving the two patterns stated above, up to exchanging the boards. The exceptional pattern is realizable mod p; its root polynomials are translates of X^(p−1) and X^(p−1)−1. In the exceptional case the union covers every residue even before shared pins are inserted, proving the joint-admissibility consequence.

At width w=p+2 the number of free sites is p−1 when the first and last gaps and span are pinned. Thus a jointly admissible ideal pair gets its mod-3 histogram for free at width five, mod 5 at width seven, and mod 7 at width nine. This is the residue-level analogue of the [root polynomial constant test](https://github.com/eliottcassidy2000/math/blob/a9c6db1deb4e98d714469692ebf4f2fd17dff840/research/gilbreath-ideal-moment-alias-prime-power-splitting-tree.md); it does not assert agreement at prime-square precision, at other primes, or on a combined CRT modulus.

## The width-seven minimum is jointly admissible, but not found as a consecutive run

A wheel-pruned replay of [the tetrahedral census](https://github.com/eliottcassidy2000/math/blob/1c73adabfe2f2cdae841547e587e6f942d42d2af/research/gilbreath_width7_tetrahedral_census.js) independently reproduces [Hadamard's half-span 150 minimum](https://github.com/eliottcassidy2000/math/blob/7a7882e7581d93cd3d2346a8269cd3af95e70183/research/gilbreath-width-seven-sharp-wheel-admissible-span-150.md) for even *separate* admissibility. The two pairs are reflections. The representative is A=(0,1,25,36,124,142,145,150), B=(0,1,22,40,121,144,145,150), with apices 3 and 1. Their common missing half-offset classes include 2 mod 3, 3 mod 5, 6 mod 7, 4 mod 11 and 3 mod 13. The union has 12 sites, all doubled for odd-prime positions, so no larger prime can obstruct it. The equal mod-5 histogram already follows from the ideal moments and this joint admissibility.

I sieved the four templates A, B, reflection(A), reflection(B) with all sites below 20 million. The numbers of translations with all marked sites prime were 3,3,5,1, respectively; **every one had an extra prime inside the span**. For example, A starts at 585839, 4402379 and 14798009. This is a finite check on the shortest admissible templates, separate from [Hardy's scan of all actual width-seven windows below 100 million](https://github.com/eliottcassidy2000/math/blob/e72bb13d769e85f38dbca46ef75299b9a4b615d2/research/hardy-gilbreath-width-seven-actual-prime-cubic-moment-scan.md).

```js
const X=20_000_000,C=new Uint8Array(X>>1);
C[0]=1;
for(let p=3;p*p<X;p+=2) if(!C[p>>1])
  for(let j=p*p>>1;j<C.length;j+=p) C[j]=1;
const A=[0,1,25,36,124,142,145,150],B=[0,1,22,40,121,144,145,150];
const flip=T=>T.slice().reverse().map(t=>150-t);
for(const T of [A,B,flip(A),flip(B)]){
  const used=new Set(T), all=[], consecutive=[];
  for(let i=1;i+150<C.length;i++){
    if(T.some(t=>C[i+t]))continue;
    all.push(2*i+1);
    if(Array.from({length:149},(_,k)=>k+1).every(j=>used.has(j)||C[i+j]))
      consecutive.push(2*i+1);
  }
  console.log(all,consecutive);
}
```

Admissibility filters marked sites; consecutive-prime realization must also exclude unmarked sites. No proof of the prime-2 leading wall follows.
