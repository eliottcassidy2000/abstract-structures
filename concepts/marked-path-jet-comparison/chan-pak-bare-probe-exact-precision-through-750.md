# Bare strong-probe precision is exact through 750 gates

For the [same five gate types and two-public-vertex collar](https://github.com/eliottcassidy2000/math/blob/4c746f45c8412fa2c6506e7bb9d2b5c9715d0900/research/nemenyi-chan-pak-bare-strong-probe-low-bits-through160.md), the Hamilton count is H=h+f, with h the gate-product on (17,23,29,33,37) and f divisible by 2^(3m) at m gates. The exact minimum number of low bits is:

| Number of gates m | Bits |
|---|---:|
| 1–10 | 7, 9, 10, 11, 11, 15, 15, 15, 15, 15 (respectively) |
| 11 | 15 |
| 12 | 16 |
| 13–22 | 19 |
| 23–26 | 20 |
| 27–45 | 25 |
| 46–91 | 30 |
| 92–183 | 31 |
| 184–212 | 32 |
| 213–265 | 34 |
| 266–457 | 36 |
| 458–511 | 40 |
| 512–750 | 42 |

These are bit lengths to decode an already available count, not bits to compute it, and not a coverage theorem.

## Search difference vectors, not histograms

Let e be the difference of two five-type histograms of equal total. Its coordinates sum to zero. The smallest m at which e occurs is its positive mass, Σmax(e_i,0): its positive and negative parts realize that m, and any larger m follows by adding common filler. Equality modulo 2^k is unchanged by that filler because all factors are odd.

For a collision with m≤M, each coordinate is in [−M,M]. Quotient all four named factors by 37, eliminating the fifth exponent. Enumerate (e_1,e_2) with hash key (17/37)^e_1(23/37)^e_2 mod 2^k and match it with (29/37)^(−e_3)(33/37)^(−e_4). In each half also restrict the two-coordinate sum to [−M,M], a necessary condition. Retain all ties, discard zero, recover the fifth exponent, and take the minimum positive mass. This is O(M²) table work per precision plus buckets' exact cross-match time, instead of enumerating O(M⁴) histograms. The collision criterion is both necessary and sufficient. For the table at m≥11, the certified optimal precision is always at most 3m, so the perturbation f does not affect either sufficiency or the lower bound.

The cheapest collision mod 2^29 is e=(6,40,−1,−8,−37) up to negation, with positive mass 46. Its doubles give the unique shortest collisions at 30 and 31 bits (92 and 184). At 32 bits the minimizer changes to (95,26,−124,−89,92), of mass 213, and persists at 33. Doubling the first difference gives a candidate via the dyadic lifting formula, not an optimality proof.

## Archive cross-checks

1. [Fibonacci/Pisano digit clocks](https://github.com/eliottcassidy2000/math/blob/bdfc6e8cd1af31d4cc6f3afe2e45d1f8912e8d14/05-knowledge/results/pisano_all_bases_least_return_20261207/README.md) also lift by squaring, but with one named return parameter. Here the shortest vector can change direction when precision rises.
2. [Mondrian prescribed valuations](https://github.com/eliottcassidy2000/math/blob/bdfc6e8cd1af31d4cc6f3afe2e45d1f8912e8d14/research/mondrian-bezout-frontier-prescribed-prime-valuations.md) distinguishes a local valuation constraint from the smallest feasible shape gap at a given budget. Here the kernel is the congruence and positive mass is the feasibility budget; minimum mass, not just an exhibited relation, determines the first failed width.
3. [Marked Collatz–Pell four-digit reader](https://github.com/eliottcassidy2000/math/blob/bdfc6e8cd1af31d4cc6f3afe2e45d1f8912e8d14/research/collatz-pell-four-live-digits-sharp-prime-and-branch.md) keeps the branch as extra information after reading the local digits. Our fourth exponent and the fifth determined exponent both matter: dropping a named factor changes the kernel, rather than only changing output precision.

## Replay (JS)

```js
const scan=(M,lo,hi)=>{const out=[];for(let k=lo;k<=hi;k++){const q=1n<<BigInt(k),mask=q-1n,mod=x=>x&mask;const inv=a=>{let b=1n;for(let i=1;i<k;i*=2)b=mod(b*(2n-a*b));if(mod(a*b)!==1n)throw Error("inverse");return b;};
const logs=[17n,23n,29n,33n].map((a,i)=>{let x=mod(a*inv(37n));if(i>=2)x=inv(x);const p=[x===0n?0n:1n];for(let j=0;j<2*M;j++)p.push(mod(p[j]*x));const scale=inv(p[M]);return p.map(y=>mod(y*scale));});
const scale=2*M+1, T=new Map(),seen=new Map();
for(let x=-M;x<=M;x++)for(let y=Math.max(-M,-M-x);y<=Math.min(M,M-x);y++){const a=mod(logs[0][x+M]*logs[1][y+M]),i=(x+M)*scale+(y+M);if(!T.has(a))T.set(a,i);else{if(!seen.has(a))seen.set(a,[T.get(a)]);seen.get(a).push(i);}}
let best=M+1,win=[];
for(let z=-M;z<=M;z++)for(let w=Math.max(-M,-M-z);w<=Math.min(M,M-z);w++){const a=mod(logs[2][z+M]*logs[3][w+M]);if(!T.has(a))continue;for(let b of seen.get(a)??[T.get(a)]){const x=Math.floor(b/scale)-M,y=b%scale-M,t=-x-y-z-w;if(!x&&!y&&!z&&!w)continue;const u=[x,y,z,w,t];const cost=u.reduce((s,t)=>s+Math.max(0,t),0);if(cost>best||cost>M)continue;if(cost<best){best=cost;win=[];}win.push(u);}}
out.push({k,best:best>M?null:best,win,collisions:seen.size});}return out;};
for(const [M,lo,hi,expected] of [
  [30,14,14,[6]],
  [100,15,24,[12,13,13,13,23,27,27,27,27,27]],
  [300,25,35,[46,46,46,46,46,92,184,213,213,266,266]],
  [750,36,42,[458,458,458,458,512,512,null]]
]){
  const got=scan(M,lo,hi);
  if(got.some((r,i)=>r.best!==expected[i]))throw Error(JSON.stringify(got));
  console.log(got);
}
```

The first ten entries use the original direct H=h+f replay. No asymptotic threshold beyond 750 is inferred.
