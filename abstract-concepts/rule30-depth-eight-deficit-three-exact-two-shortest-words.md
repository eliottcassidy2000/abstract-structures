# Rule 30 depth eight deficit-three: exactly two shortest words and one physical reject selector

**Finite exact, unrestricted width lower bound at the prescribed inverse depth.** This extends [Weil's depth-eight deficit-three witness](https://github.com/eliottcassidy2000/math/blob/817485ef046ff5d00036e3965efde2dfb30b9ece/research/weil-rule30-deficit-four-permanent-hole-and-depth-eight-three.md) and [Cauchy's depth-seven shortest-word census](https://github.com/eliottcassidy2000/math/blob/7f661bf800f9fe653e742d08ab69df86395fabaf/research/cauchy-rule30-defect-selector-depth-seven-all-shortest-words.md). Work in their initialized fixed-wall inverse scan, not the central-column Rule 30 problem.

At depth 8, exactly two width-56 scan words have 65,533=4^8−3 prehistories:
```
10000000000010010111011101011001010011001000011100010011
10000000000010010111011110001010010011001000011100010011
```
Both reject the same physical terminal guesses 5461,38229,54613, all belonging to initialized state 49153 under the two-bit/layer numbering. Each word has branch counts 16,384;16,384;16,381;16,384. Independent literal inverse recursion produced 65,533 distinct prehistories each and verified all 131,066 by forward BigInt iteration.

## Exact shortest-word counting with the capped quotient

The deterministic mass transition commutes with coordinatewise cap min(c,4). The terminal complement mass is exactly three iff its capped sum is three. A prefix whose current positive mass groups have no subset of total three can never accept, since groups merge and do not split. Thus both the cap and pruning preserve the entire acceptance language. In particular a cap-vector may stand for many physical preimages without losing distinct **input scan words**: from the single initial vector and deterministic transitions each input word gives exactly one path. Keep the shortest arrival depth at each state, sum BigInt path counts for same-depth arrivals, and stop after processing the full layer before the first accepting depth. This is an exact shortest-word count, since any longer arrival at the same state can replace its prefix with a shorter route and would contradict minimality. Parent lists reconstruct every shortest accepting word.

Independent traversal gives first width 56, 506,161 processed vectors, 547,294 discovered (including partial unused next layer), 245,394 rejected/non-enqueued edges (including nonwinning edges at the first accepting depth), one accepting edge with two distinct paths. It therefore recovers the earlier width bound and supplies the new multiplicity.

## Replay
```js
const k=8,D=3,N=4**k,cap=D+1,G=(y,s)=>((y^+(s!==0))<<1)|(s>>1);
let init=new Uint32Array(N),orig=[];
for(let u=0;u<N;u++){let pref=[],s=0;for(let j=0;j<k;j++){let a=u>>(2*j)&3,e=[a&1,a>>1];for(let b of pref){a=G(b,a);e.push(a>>1)}pref=e;s|=a<<(2*j)}init[s]++;orig.push(s)}
let T=[new Uint16Array(N),new Uint16Array(N)];for(let y=0;y<2;y++)for(let s=0;s<N;s++){let b=y,t=0;for(let j=0;j<k;j++){let a=G(b,s>>(2*j)&3);t|=a<<(2*j);b=a>>1}T[y][s]=t}
let a0=[];for(let s=0;s<N;s++)if(init[s])a0.push(s,Math.min(init[s],cap));
const key=a=>String.fromCharCode(...a),K0=key(a0);
let S=[K0],seen=new Map([[K0,0]]),P=[-1],Y=[0],L=[0],W=[1n],pruned=0,win=0n,firstDepth=Infinity,hitEdges=[],extra=new Map(),acc=new Uint8Array(N),head=0;
for(;head<S.length;head++){if(L[head]+1>firstDepth)break;let a=S[head];for(let y=0;y<2;y++){let touched=[];for(let j=0;j<a.length;j+=2){let t=T[y][a.charCodeAt(j)];if(!acc[t])touched.push(t);acc[t]=Math.min(cap,acc[t]+a.charCodeAt(j+1))}
let out=0,sub=1;for(let t of touched){let c=acc[t];if(t)out+=c;if(c<=D)sub|=sub<<c}
if(out===D){firstDepth=L[head]+1;win+=W[head];hitEdges.push([head,y]);for(let t of touched)acc[t]=0;continue}
if(!(sub&(1<<D))||L[head]+1===firstDepth){pruned++;for(let t of touched)acc[t]=0;continue}
touched.sort((a,b)=>a-b);let v=[];for(let t of touched){v.push(t,acc[t]);acc[t]=0}let s=key(v),z=seen.get(s);if(z===undefined){z=S.length;seen.set(s,z);S.push(s);P.push(head);Y.push(y);L.push(L[head]+1);W.push(W[head])}else if(L[z]===L[head]+1){W[z]+=W[head];if(!extra.has(z))extra.set(z,[]);extra.get(z).push([head,y])}}}
let words=[];function rec(h){if(P[h]<0)return [""];let out=[];for(let [p,y] of [[P[h],Y[h]],...(extra.get(h)??[])])for(let w of rec(p))out.push(w+y);return out}
for(let [h,y] of hitEdges)for(let w of rec(h))words.push(w+y);words.sort();
if(firstDepth!==56||win!==2n||head!==506161||S.length!==547294||pruned!==245394||hitEdges.length!==1||words.join()!=="10000000000010010111011101011001010011001000011100010011,10000000000010010111011110001010010011001000011100010011")throw Error("census");
function pre(s){let out=[];for(let a=0;a<2;a++)for(let b=0;b<2;b++){let x=[a,b];for(let i=0;i<s.length;i++)x.push(Number(s[i])^(x[i]|x[i+1]));if(x.at(-2)===0&&x.at(-1)===0)out.push(x.slice(0,s.length).join(""))}return out}
for(let w of words){let reject=[];for(let u=0;u<N;u++){let s=orig[u];for(let ch of w)s=T[+ch][s];if(s)reject.push(u)}
if(reject.join()!=="5461,38229,54613"||reject.some(u=>orig[u]!==49153))throw Error("selector");
let B=pre(w).map(s=>[s]);for(let j=1;j<8;j++)B=B.map(x=>x.flatMap(pre));
let all=B.flat(),mask=(1n<<BigInt(w.length))-1n,target=BigInt("0b"+w);
if(B.map(x=>x.length).join()!=="16384,16384,16381,16384"||new Set(all).size!==65533)throw Error("inverse");
for(let x of all){let z=BigInt("0b"+x);for(let j=0;j<8;j++)z=((z<<2n)^(z|(z<<1n)))&mask;if(z!==target)throw Error("forward")}
}
```

## Three archive transfers
- [Coefficient tiling and prime-irreducible addresses](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/coefficient-tiling-and-prime-irreducible-addresses.md): even identical polynomial sign tiles can hide different recombination data; the initialized states must retain addresses, not an unordered mass histogram.
- [August Berggren wordwise T4 calibration](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/berggren-transplantable-word-language-density-and-harmonic-subseries-codex-20260816.md) separates a finite deterministic acceptance language from a generator-equivariant construction. Here a common reject selector does not identify a unique word; count shortest paths in the exact deterministic language.
- [Infinite-game n+2 recursion](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/infinite-game-nplus2-recursion-s616.md) uses a finite phase machine separately from a well-founded proof rank. Here unrestricted-width minimum comes from exhausting all lower BFS layers, not merely a bounded beam path.

No extension of the central-column Rule 30 prizes or permanent deficit-three behavior beyond the already known depth-nine witness is claimed.
