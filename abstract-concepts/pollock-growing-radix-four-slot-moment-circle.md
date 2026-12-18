# Four-slot moment circles give a sublogarithmic Pollock interval bank

For every integer M≥2, one positive, pairwise-distinct shifted tetrahedral moment fiber contains M consecutive totals with
`O(log M / log log M)` indices for large M, and index sum `O(M^(1/3))`, with absolute implied constants. More precisely the number of indices is at most `(4+o(1)) log M / log log M`. The interval can start at a height depending on the bank. This does not cover a prescribed target, nor does it give a fixed five-term budget.

The [common-center obstruction](./pollock-common-center-density-ceiling.md) applies to pairs reflected in a single center; this four-slot tetrahedron preserves both moments but does not fix reflected pairs. The advance over the [69.5 and 108 sparse-digit ladders](https://github.com/eliottcassidy2000/math/blob/4ac63e1366dd3526f4c17a338cfac0621a22aeb8/research/pollock-sparse-digit-gap-ladder.md) is that the radix grows with M, and the extra startup cost stays negligible.

## Four-slot block

Set T(u)=(u³−u)/6, using only u≥2. For i=0,…,n take t_i=(n+i)/(10n) and put A_i=(1−t_i²)/(1+t_i²), B_i=2t_i/(1+t_i²). Let D be the lcm of (10n)²+(n+i)² over those i. Use the four indices obtained by multiplying by D the numbers
```
5+A+B+1,  5+A−B−1,  5−A+B−1,  5−A−B+1.
```
The indices are positive integers ≥2 and distinct, since 1>A>B>0 throughout this parameter range. Their sum is 20D, and their squared sum is 108D² by A²+B²=1. Their total shifted tetrahedral value is a constant plus 4D³AB. The derivative of AB as a function of t is 2(1−6t²+t⁴)/(1+t²)³, bounded above and below by positive constants on [1/10,1/5]. Thus the integer digit chain has width W asymptotic in order to D³ and maximum gap g asymptotic in order to D³/n; the constants are absolute. Also log D=O(n log n) by bounding the lcm by the product. This is a circle slice of the tetrahedral sign frame, the same cubic read that is hidden by the quadratic radius; one pair is not enough to vary it.

## Growth and uniform cost

Start with length at least g by repeating the [fixed distinct thirteen-digit bank](https://github.com/eliottcassidy2000/math/blob/42f61a2e34e85bfa843376085c9f025716d2be22/research/pollock-variable-scale-fifteen-digit-bank-and-distinct-thirteen.md), using scale factors 1,2,2²,… (retain eight consecutive choices). Translate the first block above 1 if necessary. This uses O(log(g+2)) indices, has length at most 8 max(g,1), and total index and maximum index O(g^(1/3)). Distinctness across blocks comes from translating each past the preceding maximum. Multiplying indices by an integer k and then translating them by a constant changes the width and gaps by exactly k³: expanding the cubic, all other terms depend only on the first two moments and block size.

If the current number of consecutive totals is L≥g, add a four-slot block at scale k=floor((L/g)^(1/3)). Consecutive translates are spaced by at most L. The new length is L+Wk³, at least (1+W/(8g))L, since floor(x)≥x/2 for x≥1. For the last block use the smaller of this k and ceil(((M−L)/W)^(1/3)). This still reaches M if the uncapped step would have done so. The final width increment is ≤8 max(M,W).

Choose n=floor(log M/(log log M)^3) for sufficiently large M. Then log(g+2)=O(n log n)=o(log M/log log M), W=M^o(1)<M, and the number of four-slot growth stages is ≤1+log M/log(1+W/(8g)), with denominator (1+o(1)) log log M. The constant 4 follows.

For the height bound, a block with increment Wk³ has maximum index before translation ≤8Dk=O((Wk³)^(1/3)) with an absolute constant. The lengths of the full steps grow at least geometrically by an absolute factor >1 for all sufficiently large M, so summing the cube roots of these lengths, and their successive partial sums for translations, is O(M^(1/3)). Add the capped final block separately, plus the geometric startup, to obtain the asserted total-index cost. Finitely many small M can use the thirteen-digit bank alone and be absorbed into the constant.

Exact replay of block widths and gaps (BigInt):
```js
function bank(n){
 const rows=[];let D=1n;const gcd=(a,b)=>b?gcd(b,a%b):a;
 for(let i=0n;i<=BigInt(n);i++){const u=BigInt(n)+i,v=BigInt(10*n),q=u*u+v*v;D=D/gcd(D,q)*q;rows.push([v*v-u*u,2n*u*v,q]);}
 const out=rows.map(([x,y,q])=>{const A=x*(D/q),B=y*(D/q),m=5n*D;return [m+A+B+D,m+A-B-D,m-A+B-D,m-A-B+D]});
 const T=u=>(u**3n-u)/6n;const totals=out.map(r=>r.reduce((s,u)=>s+T(u),0n));
 for(let i=0;i<out.length;i++){const r=out[i];if(new Set(r).size!==4||r.some(x=>x<2n)||r.reduce((s,u)=>s+u,0n)!==20n*D||r.reduce((s,u)=>s+u*u,0n)!==108n*D*D||(i&&totals[i]<=totals[i-1]))throw Error(n);}
 const g=totals.slice(1).reduce((a,t,i)=>t-totals[i]>a?t-totals[i]:a,0n);
 return [D,g,totals.at(-1)-totals[0]];
}
for (const n of [2,8,30,100,250]) {
 const [D,g,W]=bank(n);
 console.log(n,D.toString(2).length,Number(1000n*W/g)/1000);
}
```

Next question: can the start of the covered interval be moved to a prescribed height without destroying the moment match or the slot bound? The preceding construction spends its translation freedom on positivity and distinctness and does not justify that step.
