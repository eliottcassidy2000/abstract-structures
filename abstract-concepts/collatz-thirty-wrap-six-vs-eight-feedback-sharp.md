# Six for merger side, eight for exact order: the 30-wrap feedback gap

On the original 30-wrap placement, under the full promise of twenty actual lower/upper orders on either rail, the feedback costs with one erroneous bit and distinct physical cells are **six to decide smaller versus larger** and **eight to identify the exact order**. The two-read saving is exact. This is about the rival-order flag, not which pentagon contains the scale. The [thirteen-read fixed optimum on the plus layout](https://github.com/eliottcassidy2000/abstract-structures/blob/445e014e6887413815b9252becd683d0084d8400/abstract-concepts/collatz-thirty-wrap-merger-side-fixed-thirteen.md) therefore has a seven-read adaptive saving on that same rooted placement.

The constructive upper bounds are the [six-read literal branch trees](https://github.com/eliottcassidy2000/math/blob/4d69f44d12070dd25e659f496cc4ba51bdf199d5/research/ramanujan_collatz_thirty_wrap_six_adaptive_order_bits.md) and the [eight-read full-order trees](https://github.com/eliottcassidy2000/abstract-structures/blob/30020dfd504b058b16cb0cd04a7ea9703ee78b81/concepts/curvature-and-duality/collatz-three-wrap-rival-order-eight-adaptive-reads.md) which already fit at three wraps. Independently, generating actual cell representatives on the large sample roots used below gives both trees with at most three distinct products of any repeated profile along a path. There are respectively 31 and 38 different profiles used somewhere across the whole adaptive tree, not on one branch.

## Lower bounds

For exact order, after padding a deterministic depth-d tree to depth d, each possible table gives d+1 distinct transcripts: all truthful and one lie at each possible step, with later replies truthful on its resulting branch. No transcript can serve two table orders. Thus 20(d+1)≤2^d is necessary, ruling out depth seven. The same argument over the ten fixed lower members shows that a separate reliable scale locator needs at least seven, already more than the direct six-read branch classifier.

For the branch lower bound, a fixed-bank distance count alone does not suffice. Instead allow *all integer products*, including products not factorable in the square, and permit any query profile to be repeated. The raw parities modulo a common known product bit have exactly 373 nonconstant profiles up to complement on either rail; the profile lists agree. The following exact depth-five test is false. At any point separate the tables compatible with no lies from those compatible with exactly one. One query with an unspent lie cannot separate opposite classes; two queries cannot separate opposite classes each having an unspent lie. These are just the binary distance-three obstruction along the current proof tree (or they can be checked by the two-step recurrence). No restriction based on the same-scale difference mask enters the recursion.

```js
const coeff=[[1,1,0],[21,11,102],[26,11,153],[27,22,51],[126,121,51],[156,121,357],[216,121,969],[336,121,2193],[16,11,51],[36,11,255]], ALL=(1<<20)-1,A=349525,B=ALL^A;
function profiles(sign,M) {
 const m=coeff.flatMap(([a,b,d])=>{
  const z=(a*M+(sign===1?d:12*(a-b)-d))/b; return[z,z+12];
 });
 const ev=new Map([[31*M,0]]);
 for(let i=0;i<20;i++)for(let j=1;j<=30;j++){
  const P=m[i]*j;if(P<31*M)ev.set(P,(ev.get(P)||0)^(1<<i));
 }
 let x=0;const t=new Set();
 for(const P of [...ev.keys()].sort((a,b)=>a-b)){
  if(P===31*M)break;
  x^=ev.get(P);const z=Math.min(x,ALL^x);if(z)t.add(z);
 }
 return [...t];
}
const Q=profiles(1,743647017), N=profiles(-1,743572683);
if(Q.length!==373||Q.join()!==N.join())throw Error("raw profiles");
const memo=new Map(), twoColors=x=>!!((x&A)&&(x&B));
function win(x,y,d){
 const z=x|y;
 if(!twoColors(z))return true;
 if(!d||(d===1&&x)||(d===2&&twoColors(x)))return false;
 const k=x+2**20*(y+2**20*d);if(memo.has(k))return memo.get(k);
 const seen=new Set();
 for(const q of Q){
  const f=Math.min(q&z,(ALL^q)&z);if(!f||seen.has(f))continue;seen.add(f);
  const v=x&~q,w=(y&~q)|(x&q),a=x&q,b=(y&q)|(x&~q);
  if(win(v,w,d-1)&&win(a,b,d-1)){memo.set(k,true);return true;}
 }
 memo.set(k,false);return false;
}
if(win(ALL,0,5))throw Error("unexpected depth-five tree");
```

The root-parameter calculations are on the same affine placement; before requiring factored products, columns are stable when the rational event slopes have separated. The six-read upper bound uses actual fresh cells, and does not assume that an arbitrary abstract profile can always be moved into a square-root aperture. The proof distinguishes three information requirements: locate a scale, identify a precise table, or answer the branch bit directly. Neither the block nor the bank makes a statement about an infinite Collatz orbit.
