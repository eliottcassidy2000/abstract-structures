# Eleven to twelve adaptive physical line reads after one flagged erasure

For the same 400 two-ply initial chess positions and occupancy-line XORs in the [clean](https://github.com/eliottcassidy2000/math/blob/48379446b1411b1e06ba4a9a609b41f8309bd924/research/chess-two-ply-raw-line-parities-optimal-fixed-adaptive.md) and [fixed faulted](https://github.com/eliottcassidy2000/math/blob/56f42db71f0d6d0152c139bdc6f3878e2c9148e1/research/chess-two-ply-raw-lines-exact-distances-two-three.md) results, the distinct adaptive budget with one flagged erasure is 11 or 12. In particular, 12 suffice versus the exact fixed cost of 20. No claim here about wrong unflagged bits, history, or chess outcomes.

Lower bound: erase the root query. All 400 boards remain possible. Even if the erased line may be used later, the clean problem needs 10 more reads.

Upper witness: build a finite tree with candidate set S, remaining budget r, and either an unspent erasure or the exact erased physical line. A probe with honest branches A and B is accepted only if both subtrees close and, when an erasure remains, the additional branch on the entire S closes with that line forbidden. Without an erasure left, distinct physical lines giving locally the same split can be merged only after excluding the erased line. A previously answered physical line is constant on S and is never used again. If a forbidden line becomes constant, its mark may be forgotten because all future candidate sets are smaller. The selected root is rank three. The independent traversal checks all 400 boards at 13 erasure timings (including no erasure), checks the distinctness of every physical query, and returns a singleton at depth at most 12. The displayed upper verification visits 2,498 search states and checks 5,200 replays. It does not exhaust budget 11.

```js
function replay() {
const D=[];for(let x=0;x<8;x++)for(const y of [2,3])D.push([[x,1],[x,y]]);
for(const x of [1,6])for(const u of [x-1,x+1])D.push([[x,0],[u,2]]);
const v=(m,f)=>m.reduce((z,[x,y])=>{if(f)y=7-y;return [y,x+8,16+x+y,38+y-x].reduce((a,b)=>a^1n<<BigInt(b),z);},0n);
const B=D.flatMap(x=>D.map(y=>v(x,0)^v(y,1)));
const L=Array.from({length:46},(_,j)=>B.reduce((z,a,i)=>z|((a>>BigInt(j)&1n)<<BigInt(i)),0n)),F=(1n<<400n)-1n;
const c=new Map([[0n,0],[F,400]]);const wt=u=>{let n=c.get(u);if(n!==undefined)return n;n=0;for(let w=u;w;w>>=32n){let v=Number(w&0xffffffffn);v-=(v>>>1)&0x55555555;v=(v&0x33333333)+((v>>>2)&0x33333333);n+=(((v+(v>>>4))&0x0f0f0f0f)*0x01010101)>>>24;}c.set(u,n);return n;};
const memo=Array.from({length:13},()=>new Map());let visits=0;
const normalize=(S,e)=>e<46&&(!(S&L[e])||(S&L[e])===S)?46:e;
function f(S,r,e){const n=wt(S);if(n<2)return -2;const m=e===47;if(r<1||n>1<<(r-m))return -1;
e=normalize(S,e);const T=memo[r],key=(S<<6n)|BigInt(e);if(T.has(key))return T.get(key);
visits++;const opts=[], seen=new Set();const cap=1<<(r-1-m);
for(let i=0;i<46;i++)if(i!==e){const A=L[i]&S,B=S^A;const na=wt(A),nb=n-na;if(na&&nb&&na<=cap&&nb<=cap){if(!m){const w=A<B?A:B;if(seen.has(w))continue;seen.add(w);}opts.push([Math.max(na,nb),i,A,B]);}}
opts.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);for(const [,i,A,B]of opts)if(f(A,r-1,e)!==-1&&f(B,r-1,e)!==-1&&(!m||f(S,r-1,i)!==-1)){T.set(key,i);return i;}
T.set(key,-1);return -1;}
if(f(F,12,47)!==2)throw Error("first rank");
let replay=0,longest=0;
for(let w=0;w<400;w++)for(let at=1;at<=13;at++){
let S=F,e=47,r=12,seen=0n;const id=1n<<BigInt(w);
while(wt(S)>1){if(!r)throw Error("budget");const i=memo[r].get((S<<6n)|BigInt(normalize(S,e)));if(i===undefined||i<0)throw Error("tree missing");const bit=1n<<BigInt(i);if(seen&bit)throw Error("reread");seen|=bit;
if(13-r===at)e=i;else {const Q=S&L[i]; S=Q&id?Q:S^Q;}r--;}
if(S!==id)throw Error("incorrect leaf");
longest=Math.max(longest,12-r);replay++;
}
if(replay!==5200||longest!==12)throw Error("replay totals");return {visits,replay,longest};
}
console.log(replay());
```

## Three archive tests

- [July moving-edge curvature](https://github.com/eliottcassidy2000/math/blob/4b6991c8c958233b59f5f338de8d919d6d207b47/05-knowledge/results/gmc_moving_edge_profile_and_amm_reframe_opus_S4.out): the fixed-edge approximation drifts at moving index; similarly, a capacity bound for the largest honest branch need not control the third, unreduced erased branch. Here the latter is explicitly closed on the whole candidate set.
- [December formal Witt jet probes](https://github.com/eliottcassidy2000/math/blob/500944879dcb20abf365aa8c707597ec61334397/05-knowledge/results/riemann_witt_formal_jet_sharp_second_conductor_20261210.md): below the second conductor threshold, there is a remaining stabilizer despite the first probe. In the chess model a direction already constant on S never helps break its residual ambiguity; an erased line can be removed from bookkeeping only when it joins these provably constant directions.
- [December Zeckendorf wrap decoder](https://github.com/eliottcassidy2000/math/blob/94f0de8c13f092846bfdb3b2c7056674308338d8/05-knowledge/results/hardy_zeckendorf_one_integer_wrap_recovery_primitive_lucas_20261212.md): a single exact integer can recover a cycle type while losing labels or being fragile under rounding. In this scan, merging identical clean splits *before* recording the erased line is exactly the wrong compression because a second physical line with the same split survives.
