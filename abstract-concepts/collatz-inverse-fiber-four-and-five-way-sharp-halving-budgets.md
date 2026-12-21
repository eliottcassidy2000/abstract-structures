# Sharp four- and five-way equal-budget Collatz inverse fibres

Use the [public Principia inverse-fibre question](https://github.com/PrincipiaMathOrg/collatz/blob/main/agent-code/collatz-frontier/most_promising_approaches.md#stationary-inverse-fiber-extinction) as a source, along with [the sharp two-way result](https://github.com/eliottcassidy2000/abstract-structures/blob/152decb3a8d6343afe994bd72e46b50d9ead980c/abstract-concepts/collatz-overlapping-three-letter-endpoint-transfer.md) and the recent triple-fibre carry search. An odd valuation word of depth r is a list of positive numbers a_j specifying exact valuations of 3x+1. Its excess is Σa_j−r. Distinct words in one fibre have the same odd endpoint, depth, and total halving budget.

- Four-way: the least excess **6**, first possible at depth **6**. Four starts **7971, 7973, 7979, 7983** reach **1421** with six odd steps and twelve halvings. At excess ≤6 there is no five-way fibre at any depth.
- Five-way: the least excess **7**, first possible at depth **5**. Five starts **7537, 7541, 7555, 7559, 7567** reach **449** with five odd steps and twelve halvings. At excess ≤7 there is no six-way fibre at any depth.
- Each witness extends at the same excess to every larger depth by appending a common run of valuation ones on a suitable endpoint progression. Thus the first depths are not cutoffs on the proof of impossibility.

These are exact statements for inverse fibres, not claims that a positive non-descending orbit is forced into one.

## Finite carry proof

An odd endpoint z for a word has residue mod 3^r equal to the backward sum of the terms 3^j 2^(−A_j), where A_j counts the halvings in the last j+1 letters, and j starts at zero. This follows by repeatedly substituting y↦(2^a y−1)/3. The congruence ensures all intermediate divisions are integral: modulo each lower power of 3 only the corresponding suffix survives. Starting from odd z, integral predecessors are also odd (odd numerator divided by 3), and sufficiently large z gives positivity. Hence the requested words share a positive endpoint iff their backward sums agree modulo 3^r.

Keep K suffixes in reverse lexicographic order (their reversed words, read from earliest chosen letter to latest). After j letters let e_i be the cumulative excess of suffix i, M=max e_i, and H_i=2^(j+M)(S_i−S_0)/3^j, where S_i is the partial backward sum, with the reference i=0. At any viable state these H_i are integers. Appending one more earlier letter changes the carry by
     
    3H_i' = 2^(1+M'−M) H_i + 2^(M'−e_i') − 2^(M'−e_0').
     
Keep only integral transitions. Divide this equality by 2^M' to see that |H_i|/2^M≤1 is invariant: the earlier value contracts by 2/3 and the two dyadic terms differ by at most 1/3 after normalization. Thus with excess cap E this is a finite graph, even when r is unbounded. The graph needs only e, H, and the K−1 adjacent “already distinct” flags. A still-tied neighboring pair must append letters in sorted order; once split, its order is permanently determined. Accept exactly when all e_i agree and all adjacent flags are set. Breadth-first search gives the shortest depth, while exhausting a cap with no acceptance proves impossibility at *all* depths.

To prolong a witness, prescribe z≡−1 mod 2^(h+1) before appending h valuation-one steps. This works since the forward map with valuation one sends x+1 to 3(x+1)/2. This dyadic condition is compatible by CRT with the original endpoint's ternary class; choose a sufficiently large positive odd z. Every appended step costs one halving, leaving excess unchanged.

## Reproducible exact small-cap certificate

```js

function carry(K,E){
 const full=(1<<(K-1))-1, Q=[{z:Array(K).fill(0),h:Array(K-1).fill(0),f:0,p:-1,t:[]}], seen=new Set([JSON.stringify([Q[0].z,Q[0].h,0])]);
 for(let n=0;n<Q.length;n++){
  const {z,h,f}=Q[n];
  if(f===full && z.every(x=>x===z[0])){
   const words=Array.from({length:K},()=>[]);
   for(let i=n;Q[i].p>=0;i=Q[i].p)Q[i].t.forEach((x,j)=>words[j].push(x+1));
   return {E,states:Q.length,words};
  }
  const M=Math.max(...z),u=[];
  function step(j,g){
   if(j===K){
    const M1=Math.max(...u), w=2**(1+M1-M), t0=2**(M1-u[0]), vv=[];
    for(let i=1;i<K;i++){let c=w*h[i-1]+2**(M1-u[i])-t0;if(c%3)return;vv.push(c/3);}
    const key=JSON.stringify([u,vv,g]);
    if(!seen.has(key)){seen.add(key);Q.push({z:u.slice(),h:vv,f:g,p:n,t:u.map((x,i)=>x-z[i])});}
    return;
   }
   const tied=j>0&&!(f&(1<<(j-1)));const lo=tied?z[j]+u[j-1]-z[j-1]:z[j];
   for(let i=lo;i<=E;i++){u[j]=i;step(j+1,tied&&i>lo?g|(1<<(j-1)):g);}
  }
  step(0,f);
 }
 return {E,states:Q.length,words:null};
}
const a=carry(4,5), b=carry(4,6), c=carry(5,6), d=carry(5,7), e=carry(6,7);
if(a.words!==null||a.states!==227||b.words?.[0].length!==6||
   c.words!==null||c.states!==3581||
   d.words?.[0].length!==5||
   e.words!==null||e.states!==100381) throw Error("carry certificate");
function starts(words,z) {
 return words.map(word=>{
   let x=BigInt(z);
   for(const a of word.slice().reverse()) {
     x=(x<<BigInt(a))-1n;
     if(x%3n)throw Error("not an integer predecessor");
     x/=3n;
   }
   return String(x);
 });
}
if(starts(b.words,1421).join()!=="7971,7973,7979,7983" ||
   starts(d.words,449).join()!=="7537,7541,7555,7559,7567")throw Error("witness");
```

## Older mechanisms

- [Approximate rational Nim](https://github.com/eliottcassidy2000/math/blob/23ede89cee36f40d247bef029b79a26f4046fb3c/05-knowledge/results/nim_rational_approximate_tilt_carry_graph_20261211.md): a normalized carry contraction proves finite-state closure independent of word length. Here simultaneous ternary congruences, not a depth cap, exclude the lower budgets.
- [Selector sidecars and first mismatch](https://github.com/eliottcassidy2000/math/blob/23ede89cee36f40d247bef029b79a26f4046fb3c/07-reflections/selector-sidecars-cycles-first-mismatch-and-operation-saturation-all-frontiers-20260823.md): retaining just total excess counts would confuse identical and distinct histories. Ordering the histories keeps exactly K−1 irreversible adjacent flags.
- [Nested 105 clocks and the 125 terminal compiler](https://github.com/eliottcassidy2000/math/blob/23ede89cee36f40d247bef029b79a26f4046fb3c/05-knowledge/results/digit_125_nested_105_20261018q.md): a terminal phase shift can preserve an entire named cylinder. Here CRT lets a known ternary endpoint fibre accept an arbitrarily long common dyadic suffix, without transferring that certificate to an arbitrary seed.
