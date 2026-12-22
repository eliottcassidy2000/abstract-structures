# Rule30: recursive tail embedding and paired physical deficit-three selectors through depth 100

2026-12-22. Builds on [Hardy's compositional pulse compiler through 36](https://github.com/eliottcassidy2000/math/blob/3903bee073c3aad14f58db78d7b73e6a850f0f7d/research/hardy-rule30-pascal-bitplane-selective-reset-depth36.md), [Euclid's paired B/D theorem](https://github.com/eliottcassidy2000/math/blob/e7fbcc37cef9293ee8f1e446dc04f494c2e4e12b/research/euclid-rule30-paired-recurrent-selectors-and-clock-monoid.md), and [reference run grammar](https://github.com/eliottcassidy2000/math/blob/b285b13256e0ea68b66511a61bd5b714f54ce460/research/euclid-rule30-recurrent-run-language-exact-pair-return-counts.md). The new construction uses smaller verified whole-bank selectors as cleanup operations, rather than searching new short words or requiring the entire higher bank to synchronize at once.

## Tail embedding and recursive repair

For depth k let R_k be the zero-input periodic bank, m_k=3·4^(k−1). Write F(y)_t=y_t xor (y_(t−1) OR y_(t−2)) with zero past. Let x_k(y)=F^(k−1)(y followed by 2k−2 zeros). The legal reference words have every 1-run length 0 or 2 modulo 3 and an even number of residue-2 runs. Their x_k fixes (0,m_k) for k≥2.

Define embedded tail I_(d,k)(s)=4^(k−d)s. If the bottom k−d layers begin zero, then under x_k(y) they emit x_d(y) followed by 2(k−d) zeros, because F is the inverse of the emitted-bit map. Thus a pulse known to reset R_d\{m_d} to zero also resets any subset of I_(d,k)(R_d\{m_d}), with the full mark fixed. One can also use a transient set in that tail after sufficient zero padding, provided it contains no state in the marked basin. Under zero input the first nonzero digit never disappears until all earlier digits are already zero; the last-digit-only nonzero states all flow to m_d, so these are exactly the forbidden ordinary states for this padding step. In the finite checks below we simply replay each full pulse including every transient, so no recurrence assumption is needed.

This gives a sufficient recursive extension criterion: find a legal pulse whose ordinary image safely lies in a smaller tail, then use a previously certified selector at that depth (with padding if required). Full cardinality need not collapse in the first step. The first new descent can therefore be very large: at depth 49, the first pulse leaves 159 ordinary states but all lie in the last 28 layers. A depth-28 cleanup finishes them. At depth 63, only two ordinary states remain in the final eight layers. At depth 100, the 546-bit reference word leaves nine ordinary states in the last eighteen layers; a previously known depth-18 pulse finishes them. The search uses exact prefix-XOR transition; the proof verifier below instead builds five-digit transition tables by serial four-state arithmetic and explicitly checks every distinct accepted-support transition.

## Certified endpoint and downward inheritance

At k=80, the first pulse alone works: |R|=3626, maximum period 48, safe zero padding L=5892, suffix length 704, equal paired physical widths 6597. At k=100, |R|=5066, maximum period 48, L=8772, suffix length 998, physical widths **9771**. First pulse image 9 states, second image {0}; all 839,923 support transitions in the standalone replay avoid the marked state.

For the fixed reference word u=Y 0^198 C (literal below), x_100(u) is exactly the two-pulse concatenation. The fixed-u downward inheritance from Hardy's theorem implies this selector works at **every depth 2 through 100** (depth 1 has direct zero input). Indeed, embed R_d with extra zero lowest digits into R_100; the upper d layers receive x_d(u) and extra zeros. All-zero has unique zero-input preimage, so the accepted states were already zero before the extra zeros. Legality of u fixes the mark at depth d. Prefix 0^(L_d+1) or 10^L_d respectively for B/D as in Euclid's paired theorem; each then rejects exactly three named physical guesses. No full search over 4^100 guesses. These are witness widths, not minima.

The criterion still lacks a proof that a safe shrinking pulse always exists at arbitrary depth, and this does not solve the Rule30 impulse-center prizes.

## Exact independent replay

```js
const Y="111110111011001110000111110111011011011101111110111110001101100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111110111111011111000000111000011000011111001100110110011001110000111111000011011011100011100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001111101110111110011100000111111000111000111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011111011101101111101100011011",C="11111011111101110111011011111001100000111111000111000111";
const G=(y,s)=>(s>>1)|((y^+(s!==0))<<1);
function raw(y,k){let a=[...y].map(Number).concat(Array(2*k-2).fill(0));for(let j=1;j<k;j++)for(let i=a.length-1;i>=0;i--)a[i]^=a[i-1]||a[i-2]||0;return a}
const ck=x=>{if(!x)throw Error("verification failed")};
let tab=[];for(let b=1;b<=5;b++){let row=[[],[]];for(let y=0;y<2;y++)for(let s=0;s<4**b;s++){let v=0,a=y;for(let j=0;j<b;j++){let t=G(a,s>>(2*j)&3);v|=t<<(2*j);a=t>>1}row[y][s]=v|(a<<(2*b))}tab[b]=row}
function T(s,y,k){let z=0n;for(let j=0;j<k;j+=5){let b=Math.min(5,k-j),rad=1<<(2*b),v=tab[b][y][Number(s&BigInt(rad-1))];z|=BigInt(v&(rad-1))<<BigInt(2*j);y=v>>(2*b);s>>=BigInt(2*b)}return z}
let R=[0n],L=0,P=1;
for(let j=1;j<=100;j++){L+=3*P;let seen=new Set(),out=new Set();for(let s of R){if(seen.has(s))continue;let n=0,u=s;do{seen.add(u);n++;u=T(u,0,j-1)}while(u!==s);for(let a=0;a<4;a++){let z=s|(BigInt(a)<<BigInt(2*j-2)),v=z,c=0;do{v=T(v,0,j);c++}while(v!==z&&c<=4*n);if(v===z)for(let i=0;i<c;i++){out.add(v);v=T(v,0,j)}}}R=[...out];P=1;seen.clear();for(let s of R){if(seen.has(s))continue;let u=s,n=0;do{seen.add(u);n++;u=T(u,0,j)}while(u!==s);P=Math.max(P,n)}}
const k=100,m=3n<<BigInt(2*k-2);let A=R.filter(s=>s!==m),mark=m,checks=0,W=0,stages=[];
for(let y of [Y,C]){let runs=y.split(/0+/).filter(Boolean).map(x=>x.length%3);ck(!runs.includes(1)&&runs.filter(x=>x===2).length%2===0);let w=raw(y,k);W+=w.length;for(let b of w){mark=T(mark,b,k);let S=new Set();for(let s of A){let z=T(s,b,k);checks++;ck(z!==mark);S.add(z)}A=[...S]}ck(mark===m);stages.push(A.length)}
ck(A.length===1&&A[0]===0n&&R.length===5066&&L===8772&&P===48&&W===998&&checks===839923&&stages.join()==="9,1");
```

Three fresh archive routes:
- [August Berggren wordwise T4 calibration](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/berggren-transplantable-word-language-density-and-harmonic-subseries-codex-20260816.md) shows that individual branch word calibration can be decided by a finite matching automaton, but that accepting language is not automatically a submonoid. Here legal pair-fixing pulses *are* closed under zero-separated concatenation; acceptance for the rest of the bank is a separate condition.
- [August Keller packet transplant monoid](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/keller-packet-monoid-finite-branch-transplant-and-return-series-codex-20260816.md) retains the distinguished finite branch under a multiplicative transplant law. Here the tail embedding is a literal intertwining, not a claim that Keller's polynomial norm controls Rule30.
- [June antipodal arc-hypercube complement](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/complement-is-the-antipodal-map-of-the-arc-hypercube.md) distinguishes the retained pair orientation from the merged even quotient. A pair-preserving pulse must preserve the two named endpoint colors, not just the two-element support; this is why the even residue-2 run parity is retained.
