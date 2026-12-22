# The two-edit Rule 30 pulse is safe through depth 1024 and shares C's eventual tip filter

Extends [Euclid's full-bank 512 theorem](https://github.com/eliottcassidy2000/math/blob/eac34b6c128af74ca7db417d6605b63cd6993910/research/euclid-rule30-two-flip-no-bad-basin-recurrent-compiler-depth512.md) using [Neményi's birth-only prefix trie](https://github.com/eliottcassidy2000/math/blob/4794667ba94a295876753f1bd69405db8c59000a/research/nemenyi-rule30-birth-prefix-trie-768-right-tip-phase-compression.md). D is the pulse obtained from C by flipping zero-based bits 9 and 26:
    11111011101101110111011011011001100000111111000111000111

## Exhaustive new births: 513 through 1024

The modified trie visited 10,099,818 exact named prefix nodes with peak 32,180 and 33,390 cached input-period words. **No new bad birth.** Combined with the independent audit through 512 and the zero-layer embedding, there are no ordinary recurrent states reaching the reject basin through stack depth 1024. Euclid's universal right-tip shrink is unchanged. Thus the whole recurrent bank admits repeated D plus zero padding with no phase-choice search through that depth. Paired physical selectors therefore give the same three-reject conclusion, now out of 4^1024 histories. No width optimality or infinite-depth safety is claimed.

### Independent word-size and trimming check

Start a birth at bottom digit 3 and periodic emitted word 1. A candidate next digit is recurrent exactly when its monodromy under the current periodic word returns within four periods. Keep its literal digit and least-period output. During an actual pulse discard a branch as soon as a nonfinal terminal digit is nonzero. On a surviving branch, an output with terminal zero has support ending exactly two cells before its input, because the inverse F expands the right endpoint by two and the two initial-history exceptions are at the other end. Hence the next layer needs only the shorter buffer, rounded to 16 bits. Rounded zero padding is safe: a nonzero four-state digit never becomes zero under zero input, and after terminal zero the continued output is zero. Word transitions are looked up by (digit,16-bit input) and child transitions cached by the exact periodic word. Caching does not identify different named prefixes, which remain separate traversal paths. The code reproduced the known C births 29 and 38 exactly on the independent 1..80 control.

## The right-tip filter cannot distinguish the two pulses above birth 39

Use the same reversed-tip map R(x)=(x<<2) XOR ((x<<1) OR x) mod 2^56. For C and D the first equal state occurs at iteration **39**. All five safe candidates from Euclid's depth-64 edit search also enter the same named phase of C at the following exact times:

- edits 9 and 26: 39
- edits 29 and 30: 39
- edits 30 and 32: 41
- edits 38 and 41: 47
- edits 40 and 41: 54

Since the comparison for a birth b uses R^(b-1), the entire 56-bit necessary tip equality is **identical** for C and D at every b>=40 (all five share it at b>=55). In particular D has the same eventual phase basin and the same 30-bit compression obstruction as C. This is stronger than the pair just sharing a legal suffix: looking at any larger right-tip window inside the fixed top-input length cannot distinguish their necessary condition in large births. It does not assert equality of actual recurrent realizability sets or eventual bad births.

The tip check is just integer iteration of the two literal words interpreted as binary numbers, with the last character the least significant bit. Stop at the first equality. The fixed 56-bit mask makes first meeting exact and forward equality permanent.

## Replay and three older mechanisms
- [Sun 2–4–6–8 local/global hole](https://github.com/eliottcassidy2000/math/blob/dc0d5cda9ef3862ccba3cf70f44d914db8a8b19e/07-reflections/sun-2468-counterexample-local-global-carry-frontiers-20260824.md): matching a finite necessary filter does not determine actual global realizability, just as C and D can share the eventual tip filter.
- [August Rule30 staircase and repeated-root charts](https://github.com/eliottcassidy2000/math/blob/dc0d5cda9ef3862ccba3cf70f44d914db8a8b19e/07-reflections/rule30-two-repeated-root-rings-ballistic-ramification-and-staircase-entropy-codex-20260815.md): mark the actual terminal height; here an accepted zero layer removes two cells from the support.
- [S181 Berggren causal moving coordinates](https://github.com/eliottcassidy2000/math/blob/dc0d5cda9ef3862ccba3cf70f44d914db8a8b19e/07-reflections/berggren-positive-cubes-and-amm-causal-horizons-kps-s181.md): adjust the coordinate as the reachable domain moves. Here a stationary byte rectangle is unnecessary once the right endpoint retreats exactly.

~~~js

const D="11111011101101110111011011011001100000111111000111000111";
const C="11111011111101110111011011111001100000111111000111000111";
function G(y,s){return ((y^+(s!==0))<<1)|(s>>1)}
const tab=new Uint32Array(4*65536);
for(let s=0;s<4;s++)for(let x=0;x<65536;x++){let q=s,w=0;for(let i=0;i<16;i++){q=G((x>>i)&1,q);w|=(q>>1)<<i;}tab[s*65536+x]=q*65536+w}
const cache=new Map();
function children(w){if(cache.has(w))return cache.get(w);let out=[];for(let s=0;s<4;s++){let q=s,v="";for(let i=0;i<4*w.length;i++){q=G(+w[i%w.length],q);v+=q>>1;if((i+1)%w.length===0&&q===s){let period=v.length;outer:for(let j=1;j<period;j++)if(period%j===0){for(let t=j;t<period;t++)if(v[t]!==v[t%j])continue outer;period=j;break;}out.push([s,v.slice(0,period)]);break}}}cache.set(w,out);return out}
function scan(word,begin,end){
 let X=0n;for(let i=0;i<word.length;i++)if(word[i]==="1")X|=1n<<BigInt(i);
 for(let i=1;i<begin;i++)X^=(X<<1n)|(X<<2n);
 let vis=0, peak=0,bad=[],path=new Uint8Array(end), buf=Array.from({length:end+1},()=>new Uint16Array(Math.ceil((word.length+2*end)/16)));
 function dfs(dep,b,s,w){
  vis++;path[dep-1]=s;
  let nb=Math.ceil((word.length+2*(b-dep))/16), I=buf[dep-1],O=buf[dep],a;
  for(let i=0;i<nb;i++){a=tab[s*65536+I[i]];O[i]=a&65535;s=a>>>16;}
  if(dep===b){if(s){let l=0n,h=0n;for(let i=0;i<b;i++){if(path[i]&1)l|=1n<<BigInt(i);if(path[i]&2)h|=1n<<BigInt(i);}bad.push([b,l.toString(16),h.toString(16)]);}return}
  if(s)return;
  for(const [s2,w2] of children(w)) dfs(dep+1,b,s2,w2);
 }
 for(let b=begin;b<=end;b++){
  const n=Math.ceil((word.length+2*b-2)/16);let x=X;for(let i=0;i<n;i++){buf[0][i]=Number(x&65535n);x>>=16n;}
  let v=vis;dfs(1,b,3,"1");peak=Math.max(peak,vis-v);X^=(X<<1n)|(X<<2n);
 }
 return {begin,end,vis,peak,bad,streams:cache.size};
}

const c=scan(C,1,80);
if(c.bad.map(x=>x[0]).join()!=="1,29,38")throw Error("known C control");
const ans=scan(D,513,1024);
if(ans.vis!==10099818||ans.peak!==32180||ans.bad.length)throw Error("new fence");
console.log({c,ans});
~~~

No Rule30 center-column prize or unrestricted reset theorem is proved.
