# Rule30: repeated depth-18 tail cleanup certifies paired selectors through 127

2026-12-22. Continuing [the depth-100 tail compiler](https://github.com/eliottcassidy2000/abstract-structures/blob/3c70b22e0a6fa2176ba41952f00c7e2dd7a6dcf5/abstract-concepts/rule30-tail-embedding-compositional-recurrent-selectors-depth100.md), with [Euclid's projected-level forward-return veto](https://github.com/eliottcassidy2000/math/blob/c1a19f70fd558819da8618291a8470520c8944ee/research/euclid-rule30-projected-level-forward-return-veto-and-two-pulse-depth43.md).

The complete depth-100 reference pulse transfers to depth 127 without a mark collision and leaves exactly **five ordinary states, confined to the final 18 layers**. The very same 56-bit depth-18 cleanup used at 100 resets all five to zero. Recomputed bank and independent serial five-digit replay: R_127 has 7586 states, maximum period 48, safe zero prefix L_127=12660, raw suffix 1360; paired physical width **14021**. Every depth 1..127 now has a deficit-three B/D certificate by the fixed-reference downward inheritance theorem. The highest-depth pair is 0^(L+1)w, 10^L w, each accepting exactly 4^127−3 physical guesses.

The first pulse has 800 reference bits, and its two sequential components are exactly the prior depth-100 pulse words with 198 reference zeros between. No new beam or physical tuple enumeration was needed. The necessary projected-level veto is also absent for the *combined* reference word U=Y 0^252 C: none of F^j(U), 1≤j≤2000, belongs to the un-oriented legal run language. At j=127 it has 199 runs of length 1 mod 3. This is finite evidence beyond the required projected levels, not a uniform proof or sufficiency of the veto test.

## Exact replay

```js
const Y="11111011101100111000011111011101101101110111111011111000110110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011111011111101111100000011100001100001111100110011011001100111000011111100001101101110001110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111110111011111001110000011111100011100011100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001111101110110111110110001101100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011111011111101110111011011111001100000111111000111000111",C="11111011111101110111011011111001100000111111000111000111",k=127;
const G=(y,s)=>(s>>1)|((y^+(s!==0))<<1),ck=x=>{if(!x)throw Error("failed")};
function raw(y,k){let a=[...y].map(Number).concat(Array(2*k-2).fill(0));for(let j=1;j<k;j++)for(let i=a.length-1;i>=0;i--)a[i]^=a[i-1]||a[i-2]||0;return a}
let tab=[];for(let b=1;b<=5;b++){let row=[[],[]];for(let y=0;y<2;y++)for(let s=0;s<4**b;s++){let v=0,a=y;for(let j=0;j<b;j++){let t=G(a,s>>(2*j)&3);v|=t<<(2*j);a=t>>1}row[y][s]=v|(a<<(2*b))}tab[b]=row}
function T(s,y,k){let z=0n;for(let j=0;j<k;j+=5){let b=Math.min(5,k-j),rad=1<<(2*b),v=tab[b][y][Number(s&BigInt(rad-1))];z|=BigInt(v&(rad-1))<<BigInt(2*j);y=v>>(2*b);s>>=BigInt(2*b)}return z}
let R=[0n],L=0,P=1;
for(let j=1;j<=k;j++){L+=3*P;let seen=new Set(),out=new Set();for(let s of R){if(seen.has(s))continue;let n=0,u=s;do{seen.add(u);n++;u=T(u,0,j-1)}while(u!==s);for(let a=0;a<4;a++){let z=s|(BigInt(a)<<BigInt(2*j-2)),v=z,c=0;do{v=T(v,0,j);c++}while(v!==z&&c<=4*n);if(v===z)for(let i=0;i<c;i++){out.add(v);v=T(v,0,j)}}}R=[...out];P=1;seen.clear();for(let s of R){if(seen.has(s))continue;let u=s,n=0;do{seen.add(u);n++;u=T(u,0,j)}while(u!==s);P=Math.max(P,n)}}
let m=3n<<BigInt(2*k-2),A=R.filter(s=>s!==m),mark=m,checks=0,W=0,stages=[];for(let y of [Y,C]){let runs=y.split(/0+/).filter(Boolean).map(x=>x.length%3);ck(!runs.includes(1)&&runs.filter(x=>x===2).length%2===0);let w=raw(y,k);W+=w.length;for(let b of w){mark=T(mark,b,k);let S=new Set();for(let s of A){let z=T(s,b,k);checks++;ck(z!==mark);S.add(z)}A=[...S]}ck(mark===m);stages.push(A.length)}
ck(A.length===1&&A[0]===0n&&R.length===7586&&P===48&&L===12660&&W===1360&&checks===1614194&&stages.join()==="5,1");
let U=Y+"0".repeat(252)+C,x=0n;for(let i=0;i<U.length;i++)if(U[i]==="1")x|=1n<<BigInt(i);
for(let j=1;j<=2000;j++){x^=(x<<1n)|(x<<2n);let bad=x.toString(2).split(/0+/).filter(s=>s.length%3===1).length;ck(bad>0);if(j===127)ck(bad===199)}
```

Three fresh archive routes:
- [June large-owner residue automata](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/lrc-large-owner-residue-automaton-s581.md) distinguishes formal surviving residue classes from a bounded physical candidate. Here Euclid's projected run veto is only a necessary screen, and the recurrent-bank replay is the exact fallback.
- [August three-clock/two-cubic bouquet observer](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/finite-state-harmonic-two-cubic-bouquet-observer-synthesis-20260814.md) separates a word clock, index clock, and evaluated value carrier. Iterating F is a unary auxiliary clock, while selective reset is the labeled word-semigroup action on each actual recurrent bank.
- [July dyadic tail character/GMC/JC comparison](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/dyadic-tail-character-versus-gmc-orbit-incidence-and-jc-pole-descent-codex-20260724.md) permits discarding coordinates on a stratum only after a separate defect read. Here the first pulse certifies 109 zero lower layers for every remaining state, and the cleanup retains the exact 18-layer tail and mark.

No all-depth selective reset, Rule30 impulse-center prize or Collatz descent conclusion is asserted.
