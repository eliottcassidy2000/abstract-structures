# Sharp ascent-obstruction size for odd affine maps

This extends the [four-ascent Collatz obstruction](https://github.com/eliottcassidy2000/math/blob/356311c88fbe9e80c71d2b6bd24b2be0ffbaf515/research/collatz-four-ascent-sharp-helly-marked-band-test.md) to the positive accelerated odd map T(x)=(ax+1)/2^v, with odd integer a≥3 and v=v₂(ax+1). Fix finite named dyadic bands and take the base height sufficiently large for that word. Put d=floor(log₂a), α=log₂a−d, δ=1−α. For incompatible sets of maximal-rise marks, the sharp worst-case size of a smallest incompatible subset is
```
N = ceil(2/δ) − 1.
```
In particular a=3,5,7,15,31 give N=4,2,10,21,43. Here maximal rise means an increase of d in the band index, and smaller increments are unrestricted by this phase test. Larger increments are impossible in the stated large-height regime.

## Reduction and sharpness

For backward step index q, write its band increment as Δ. The cumulative terminal-phase formula in the cited compiler is unchanged with log₂3 replaced by log₂a: all the positive carry errors are O(L/m); at fixed L the fractional thresholds are finitely many distinct interior points, so their order and the endpoint cuts stabilize. Thus the halving count on this step is
`d − Δ + ceil(qα−θ) − ceil((q−1)α−θ)`.
The difference of ceilings is 0 or 1. A maximal rise requires it to be 1, giving the allowed arc [(q−1)α,qα) modulo one; the forbidden arc starts at qα and has length δ. For smaller increments the exponent is always positive. Conversely an open feasible interval gives an actual odd trajectory at sufficiently large scale: an admissible halving word is one odd cylinder modulo a power of 2, because a is odd, and its affine positions can be chosen inside the named open bands. This is local realization only.

In a minimal cover by n equal forbidden arcs with cyclic start gaps g_i, every g_i≤δ, and removing a start would uncover the circle, so every g_(i−1)+g_i>δ. Their sum is 2; hence nδ<2 and n≤N.

For sharpness Nδ≥2−δ>1, and Nδ<2. Exactly equispaced N starts therefore satisfy both strict inequalities g_i<δ and g_(i−1)+g_i>δ. The fractional parts of qα for positive q are dense: a is an odd integer greater than one, so log₂a is irrational, and the ordinary irrational-rotation density argument applies. Approximate the equispaced starts closely by distinct qα to preserve both inequalities. Put an ascent of size d at each of those backward indices and stays elsewhere. All N marks conflict, but removing any one leaves an open feasible phase interval, realized at sufficiently large height. For a=2^j−1, this obstruction size is 2 log(2)·2^j+O(1), so no uniform bound across multipliers follows from the Collatz value four.

## Exact finite witnesses

The candidate indices below were proposed numerically and verified only by comparing integers. If R(q)=a^q/2^floor(log₂(a^q)), a positive start gap is smaller than δ iff the corresponding ratio of R values (including a factor 2 at wraparound) is less than 2^(d+1)/a. For two neighboring gaps apply the same comparison to the two-step ratio.
```js
const data=[[3,[53,103,153,203]],[5,[146,73]],[7,[109,41,435,367,408,340,272,204,136,68]],[15,[537,1879,783,1588,1029,470,1812,179,1521,425,1767,1208,112,1454,358,1700,604,1946,1387,291,1633]],[31,[3515,3318,3252,3055,2858,2661,2595,2398,2201,2004,1938,1741,1544,1347,4796,4599,887,690,4139,3942,230,33,3482,3285,3088,2891,2825,2628,2431,2234,2168,1971,1774,1577,1511,1314,1117,4566,4369,657,460,3909,3712]]];
for(const [m,qs] of data){
 const a=BigInt(m), K=1n<<BigInt(m.toString(2).length), n=qs.length;
 const P=qs.map(q=>{const N=a**BigInt(q);return [N,1n<<BigInt(N.toString(2).length-1)]});
 for(let i=0;i<n;i++){
   const [x,xd]=P[i];
   if(i&&P[i-1][0]*xd>=x*P[i-1][1])throw Error("phase order");
   for(let j=1;j<=2;j++){
     const [y,yd]=P[(i+j)%n];
     const z=a*y*xd*(i+j>=n?2n:1n)-K*x*yd;
     if(j===1?z>=0n:z<=0n)throw Error("cover or minimality");
   }
 }
 if(K**BigInt(n)>=4n*a**BigInt(n)||K**BigInt(n+1)<4n*a**BigInt(n+1))throw Error("sharp upper bound");
}
```

This is a phase-compatibility bound, not an assertion about periodic orbits, simultaneous realizability at a fixed small base height, or a transfer from the other uses of these integers in the atlas.
