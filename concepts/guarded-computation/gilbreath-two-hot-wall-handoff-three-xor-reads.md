# Two-hot Gilbreath wall handoff: three pooled XORs, or four interval XORs

For the ordinary prime absolute-difference array, put (w_t) on the first column starting after the first difference (so (w_0=1)), and (2h_t) in the second column. Then (w_{t+1}=|w_t-2h_t|). The same identity applies to a finite collar entered with wall value 1. Suppose the cap (h_t\le3) is certified, the Rule-90 parity tape (b_t=h_t\bmod2) is known, and at most (e) contacts have high bit (x_t=\lfloor h_t/2\rfloor=1). The tests below ask whether the **terminal** wall value is 1. They do not certify the cap, the number of hot contacts, or that the wall was 1 at every earlier depth. Carrying the extra high bit is consistent with the [first-wall-failure hinge](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-computation/gilbreath-wall-first-failure-hinge.md); this is not the different [spatial blocker stencil](https://github.com/eliottcassidy2000/math/blob/80b66e287898899ca1f20efc4baf09de8681ff6c/research/gilbreath-two-colour-handoff-universal-vs-positive-syndrome.md).

## Exact memory horizon

The wall takes only values 1, 3, 5. A cold parity-zero contact is identity; two cold parity-one contacts with no intervening hot contact reset every state to 1. Retain only the suffix beginning at the last (2e) parity-one contacts (the whole interval if there are fewer). If there is any hot contact in the discarded prefix, the suffix contains at most (e-1) hot contacts and at least (e+1) cold parity-one contacts. At most (e) hot-separated segments contain those ones, so some segment resets. If the prefix had no hot contact, it just kept the initial 1. Hence the retained suffix can always be entered at 1. The count is sharp for (e\ge1): compare an initial contact 3 versus 1 followed in both tapes by (e-1) copies of ((1,3)), then a final 1. The common suffix has (2e-1) parity-one contacts and the two terminal values are 1 and 3 in some order. At (e=1) this is the exact one-bit test: a hot even contact needs one following parity-one tick, and a hot odd contact needs two.

## Compress two hot contacts without locating them

For (e=2), pad on the left with cold ones if necessary to get four parity-one contacts. The suffix is four successive blocks of the shape (one parity-one contact, then a possibly empty parity-zero run). Record alternating flags ((x_0,\dots,x_7)) for the odd contact and the XOR of the hot bits in the zero run. This is a lossless reduction for the **terminal decision**, under the promise: 0 or 1 hit in a run is literal, while two hits in that run mean there are no other hits anywhere, it is entered at 1, and (h=2) gives (1\to3\to1). Reduced input has weight at most two.

Encoding a mask by its binary slots, three fixed XORs with masks ((16,45,192)) are sufficient. With those bits least-significant first, reject exactly syndrome ({1,4,6}). Four *interval* XORs suffice with masks ((1,60,252,16)), i.e. inclusive slot intervals ([0,0],[2,5],[2,7],[4,4]) in zero-based coordinates. After expanding the zero runs these are literal contiguous intervals of time (empty and known padded positions contribute 0). Three interval XORs cannot work, even on the eight singleton positions. These are parity reports on high bits, not single named difference-cell reads.

**Fixed-bank sharpness, including one wrong report.** On the singleton stencil, safe/unsafe differences include all pairwise differences of the five vectors with masks (0,1,16,17,64). Each difference is realized by some opposite-answer pair, not necessarily by those five inputs themselves. A linear bank must send these five to distinct reports, hence needs at least three bits. For one wrong report the five words need pairwise distance at least three. At length five, appending one parity bit yields length six and pairwise distances at least four. Their ten pair distances sum to at least 40, but at each coordinate at most six pairs disagree, so the sum is at most 36. Thus six reports are necessary. The binary code with columns consisting of the three unit vectors and their three pairwise sums gives six linear reports of the three-bit syndrome with minimum distance three. Each is a fixed XOR over the original flags; no named-contact reconstruction or reread is required.

## Exact replay (37 tapes)

```js
const p=x=>{let s=0;for(;x;x&=x-1)s^=1;return s};
const wt=x=>{let s=0;for(;x;x&=x-1)s++;return s};
const reads=(x,B)=>B.reduce((s,b,j)=>s+(p(b&x)<<j),0);
const end=x=>{let w=1;for(let j=0;j<8;j++)
  w=Math.abs(w-2*((1-j%2)+2*(x>>j&1)));return w===1};
const A=Array.from({length:256},(_,x)=>x).filter(x=>wt(x)<=2);
const F=[...new Set(A.filter(end).flatMap(x=>A.filter(y=>!end(y)).map(y=>x^y)))];
const ok=B=>F.every(x=>reads(x,B)!==0);
if(A.some(x=>end(x)===[1,4,6].includes(reads(x,[16,45,192]))))throw Error("decode");
if(!ok([1,60,252,16]))throw Error("four intervals");
const I=[];for(let i=0;i<8;i++)for(let j=i;j<8;j++)I.push(((2<<(j-i))-1)<<i);
for(let i=0;i<I.length;i++)for(let j=i+1;j<I.length;j++)
  for(let k=j+1;k<I.length;k++)if(ok([I[i],I[j],I[k]]))throw Error("three intervals");
const C=[0,1,16,17,64];
if(C.some((x,i)=>C.slice(i+1).some(y=>!F.includes(x^y))))throw Error("clique");
const G=[16,45,192,16^45,16^192,45^192];
if(F.some(x=>wt(reads(x,G))<3))throw Error("distance");
```

## The stronger obligation is more expensive

For the ordinary odd wall entered at 1, the *first* hot contact always breaks the wall; later it may heal. For example contacts 2,2 end at 1 after having reached 3. Thus certifying *all* depths asks whether every hot flag is zero, not for terminal acceptance. In the abstract model with up to two hot flags on (n) freely placed contacts, a fixed clean XOR bank for the stronger problem needs exactly (lceil\log_2(n+1)\rceil) reads: the (n) columns must be distinct and nonzero, and that condition suffices. On actual primes it remains to control the high flags or to prove a restricted placement theorem from arithmetic. Nothing here upgrades a finite handoff to Gilbreath’s conjecture.
