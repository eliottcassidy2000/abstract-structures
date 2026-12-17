# One wrong fourth-cell read: nine adaptive probes, for either target

The [fixed clean banks](https://github.com/eliottcassidy2000/math/blob/7041e14071dba5f733da3d323ff5a248ae57127f/research/lonely-runner-four-coset-seam-physical-probe-budgets.md) use six physical probes for decision and eight for exact counts. The [clean adaptive trees](https://github.com/eliottcassidy2000/math/blob/b14a5298c6064b0ed5106bb61d9cbcb84e436f8a/research/lonely-runner-four-coset-seam-adaptive-four-probes.md) use four for either target. Following the [physical cut-code error atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/cut-code-two-lie-last-three-incidences.md), distinguish a corrupted report from a new cell and from a second look at the same cell.

**Exact noisy budgets.** With one adversarial wrong reply and repeat queries allowed, the optimal adaptive worst-case budget is **nine** for either decision or counts. The optimal first cells are all except 02 and 13 in both models (even though clean counts can start optimally only at 00,11,22,33). Without repeat queries, one wrong reply, or even one known erasure, makes either target impossible: each signature type has a pair differing solely at 02. If repeat queries are allowed, one erasure alone has exact adaptive budget five: retry the erased read, and an adversary can erase the first read before any information is learned.

## Fixed multiset budgets for all errors and erasures

For e wrong and s erased reports, set D=2e+s+1. A fixed multiset of probes succeeds iff the weighted Hamming distance of every pair of signatures is at least D. If distance≤2e+s, erase up to s differing positions and split the rest between errors for the two candidates. Conversely, fewer than D differing positions can be hidden on a common transcript only if they sum to at most 2e+s.

Use the six disjoint requirements in the decision bank and eight in the count bank. Each has a pair whose precise difference set is that group, so its group must get at least D reads. Conversely every nonempty signature difference set contains at least one *whole* group. Otherwise choose one probe outside that difference set in every group to contradict the proved sufficiency of every minimal clean bank. Thus the sharp budgets are **6D and 8D**. The numbers of minimum multisets are (D+1)^4 and (D+1)^2 respectively: split D reads arbitrarily across the two-cell groups, and place D at each singleton. For one error these give 18 and 24.

## Exact adaptive replay

A transcript keeps two disjoint subsets of signatures: A, those with no mismatch so far, and B, those with exactly one mismatch. For a cell and a reply whose equality fiber is Y, the next state is (A∩Y, (B∩Y)∪(A\Y)). A reply outside the listed truthful alphabet has Y empty. The adversary may choose any reply with a nonempty child. A state is won when at most one signature survives; otherwise a depth-d win needs a probe whose every child is won at depth d−1. This proves the minimax recurrence by induction on d even for repeated probes or a child whose candidate set stays unchanged. No search assumption beyond the exact cell model is made. The replay obtains all rows from the count recursion before checking depth eight fails and nine succeeds.

```js
const P=Array.from({length:4},(_,a)=>Array.from({length:4-a},(_,k)=>[a,a+k])).flat();
const A=[];
const complete=(cells)=>{
  const marks=new Uint8Array(4);
  function rec(k){
    if(k===8)return 1;
    const side=k>>1,left=side>>1,right=2+(side%2);
    let total=0;
    for(let x=0;x<4;x++){
      const l=1<<x,r=1<<((x+cells[side][k%2])&3);
      if((marks[left]&l)||(marks[right]&r))continue;
      marks[left]|=l;marks[right]|=r;
      total+=rec(k+1);
      marks[left]^=l;marks[right]^=r;
    }
    return total;
  }
  return rec(0);
};
for(const x of P)for(const y of P)for(const z of P)A.push(P.map(w=>complete([x,y,z,w])));
function search(rows){
 const U=[...new Map(rows.map(r=>[r.join(),r])).values()], n=U.length;
 const full=(1<<n)-1, cache=new Map();
 const cols=P.map((_,j)=>Object.values(U.reduce((D,r,i)=>{
   D[r[j]]=(D[r[j]]||0)|(1<<i);return D;
 },{})));
 function ok(A,B,d){
  const C=A|B;
  if(!(C&(C-1)))return true;
  if(!d)return false;
  const key=[A,B,d].join();
  if(cache.has(key))return cache.get(key);
  const ans=cols.some(K=>pass(K,A,B,d));
  cache.set(key,ans);
  return ans;
 }
 function pass(K,A,B,d){
  return [...K,0].every(m=>ok(A&m,(B&m)|(A&~m),d-1));
 }
 if(ok(full,0,8)||!ok(full,0,9))throw Error("one-error budget");
 const starts=P.filter((_,j)=>pass(cols[j],full,0,9)).map(x=>x.join(""));
 if(starts.join()!=="00,01,03,11,12,22,23,33")throw Error("first query");
}
search(A);
search(A.map(r=>r.map(x=>+!!x)));
```

Three archive calibration lenses: [tournament product alignment](https://github.com/eliottcassidy2000/math/blob/1fb5f5d00a363ecf1fbc6ddbce8bf7d6173aceac/research/lagrange_tournament_tiling_alignment_tensor_polytope_20261212.md) separates arbitrary integral basis reads from named allowable seams; [Cayley spanning-tree variance](https://github.com/eliottcassidy2000/math/blob/1fb5f5d00a363ecf1fbc6ddbce8bf7d6173aceac/01-canon/theorems/THM-2096-cayley-tree-variance-energy-obstruction.md) keeps adjacent versus disjoint incidence rather than relying on one mean, as our difference groups do; [the seven-point unit-distance wheel](https://github.com/eliottcassidy2000/math/blob/1fb5f5d00a363ecf1fbc6ddbce8bf7d6173aceac/07-reflections/hn-moser-spindle-field-tower-fta-s687.md) gives different exact models of the same seven labels, reminding us that seven signatures alone do not determine a physical read budget. This neither certifies all runner grid lifts nor resolves Lonely Runner.
