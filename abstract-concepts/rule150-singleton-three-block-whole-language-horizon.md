# Three blocks replay the whole Rule 150 singleton language, sharply

Write L_k(t) for the set of all width-k words anywhere in singleton row t, including the zero exterior. If B is dyadic and B≥4, then for every k≤B+2 and t=Bq+r, with 0≤r<B, **the entire set L_k(t) equals L_k(Bq'+r) for some q' in {0,1,2}**. For B=2 this holds for k≤3. At k=B+1 the residue-preserving uniform deadline 3B−1 is sharp for every B≥2. This improves the [general five-phase whole-language replay](https://github.com/eliottcassidy2000/math/blob/0f0e15d798ad4b5da2bf21c65f9d75211f44202e/research/rule150-all-width-spatial-languages-five-phase-compression.md) specifically for the singleton, not for general finite seeds.

## Five coarse phases collapse to three

Put p(X)=1+X+X². Factoring p(X)^(Bq+r) into p(X)^r p(X^B)^q, a k-window involves at most three consecutive coefficients of the high row: contributing coarse sites are multiples of B in an interval with endpoint difference 2r+k−1<3B. Both directions of the window comparison hold by keeping the low site residue. Therefore the [five coarse triple-language phases](https://github.com/eliottcassidy2000/abstract-structures/blob/b38c87a342059c690b6c3b10cdfd112bf356fdf9/abstract-concepts/rule150-five-state-spatial-triple-language.md) give representatives q=0,1,2,3,5.

A width-k language after appending one low time digit is determined by the old language of width at most floor((k+1)/2)+1. In an odd row, the odd sites copy one coefficient each; the even sites XOR the two neighboring old coefficients. In an even row the gaps are zero. Use both alignments of the spatial window. Stripping all but the first two low time bits consequently asks for width at most six, since floor((2^b+3)/2)+1=2^(b−1)+2. At width six, compare the five samples q=0,1,2,3,5 at rows 4q+s. The equality labels, ordered by q, are:

| s | Equality labels |
|---|---|
| 0,1 | 01011 |
| 2,3 | 01221 |

The small table is directly replayed. In each row every class is already among q'=0,1,2. Appending the same remaining low digits preserves the equality at the queried width. For B=2 and k≤3 a direct check on the five coarse representatives suffices.

## Sharp at k=B+1

Consider residue r=B−1. Rows 2B−1 and 3B−1 have opposite parity of the 2-adic valuation of t+1, so exactly one contains 111 by [the triple clock](https://github.com/eliottcassidy2000/math/blob/b1a1c1947ac539fae7abb4d8ea67bab2a9dadc65/research/gauss-rule150-moving-three-word-language.md). Thus their width-B+1 languages differ.

Compare rows B−1 and 3B−1 through period-three words. In the first row the polynomial is p(X^B)/p(X); the reciprocal is the repeated 110 sequence. Before index B and afterward the supported coefficients have different rotations of 110, since B is not divisible by 3. A word of length B+1 entirely inside the occupied interval necessarily crosses the boundary at B. When both pieces have length at least two its two phases disagree. The remaining entirely inside start, 0, fails on the first coefficient of the second block, because the shifted reciprocal toggles that coefficient. Outside the occupied interval an occurrence of a pure period-three rotation can use at most one exterior zero, so at most two rotations occur in this row. In row 3B−1, p(X^B)^3/p(X) has zero numerator coefficient at 2B; blocks 1 and 2 are one uninterrupted nonzero period-three sequence of length 2B. For B≥4 they contain all three rotations of width B+1. Thus row 3B−1 differs also from row B−1; for B=2 check the three triple sets directly.

This replays jointly occurring words while preserving the **time** residue. It does not replay every spatial location, or say the sequence of spatial languages is periodic.

## Replay

~~~js

const next=x=>x^(x<<1n)^(x<<2n);
function lang(x,k){const M=(1n<<BigInt(k))-1n,s=new Set([0n]);for(let p=x<<BigInt(k-1);p;p>>=1n)s.add(p&M);return [...s].sort((a,b)=>a<b?-1:a>b?1:0).join(",");}
function rows(T){let x=1n;const W=[];for(let t=0;t<T;t++){W.push(x);x=next(x);}return W;}
const U=rows(24),rep=[0,1,2,3,5];
const phase=(k,B,r)=>{const seen=[];return rep.map(q=>{const z=lang(U[B*q+r],k);if(!seen.includes(z))seen.push(z);return seen.indexOf(z);}).join("");};
const table=[0,1,2,3].map(r=>phase(6,4,r));
if(table.join()!=="01011,01011,01221,01221")throw Error(table);
for(let B=2;B<=64;B*=2){
 const W=rows(6*B), k=B+1;
 for(let r=0;r<B;r++){const S=new Set([0,1,2].map(q=>lang(W[B*q+r],k)));for(const q of [3,5])if(!S.has(lang(W[B*q+r],k)))throw Error([B,r,q]);}
 const r=B-1,F=lang(W[2*B+r],k);
 if([0,1].some(q=>F===lang(W[B*q+r],k)))throw Error(["not sharp",B]);
}
console.log(table);
~~~
