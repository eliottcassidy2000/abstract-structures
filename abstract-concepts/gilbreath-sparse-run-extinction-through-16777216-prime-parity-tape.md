# Sparse Gilbreath defect runs on two larger prime parity tapes

Replace the heights of a fixed tape by their parities, then raise exactly k chosen odd addresses from 1 to 3. The tape itself comes from actual consecutive half-gaps starting at prime 3. The raised values are **synthetic**: this test does not preserve the original number of height-three entries. Starting from the [million-gap pair law](https://github.com/eliottcassidy2000/math/blob/7631784841d1f3ca57986e2eca97ae84f48b513a/research/fermat-gilbreath-cap-three-exact-sparse-pair-shuffle-and-cooling-30.md), I computed exact worst lifetimes for k=1,…,5.

| Initial half-gaps | Final prime | Depth of parity tape | k=1 | k=2 | k=3 | k=4 | k=5 |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 2,097,152 | 34,136,077 | 160 | 22 (2) | 27 (1) | 32 (1) | 36 (1) | 40 (1) |
| 16,777,216 | 310,248,343 | 229 | 28 (1) | 31 (3) | 33 (2) | 40 (1) | 50 (1) |

Parentheses count all maximizing k-sets. The scan counts single consecutive runs; it certifies every k-set here because the maximum strictly increases at each successive k. A split placement has shorter runs and cannot reach the displayed maximum. At 2^24 the three worst pairs are (6885999,6886004), (13643623,13643642), (13730327,13730338). The two worst triples extend the middle pair on either side. The unique five-site maximizer is (14887934,14887936,14887949,14887954,14887961), extending the unique worst quadruple. Indices are zero-based in the folded row. Free even blockers do not raise any lifetime; any fixed number may be placed outside this finite interval as long as enough even positions remain.

The genuine 2^24 row passes from cap three at 229 to cap two at 234, as proved in the [actual prime certificate](https://github.com/eliottcassidy2000/math/blob/6cdec5e9dc39e5a93bbad99a7eca5662a2299ffa/research/heraclitus-gilbreath-cap-two-wall-through-16777216-actual-half-gaps.md). That five-fold wait and the synthetic 50-fold wait are different experiments. At 2^21 the genuine row already has cap two at the chosen depth 160. The parity-tape construction independently checks the prime endpoints, not the asserted actual height thresholds.

## Exact component rule and fixed-budget distribution

Fix a finite parity tape and choose k odd sites to raise from 1 to 3; leave even sites 0, or hold any chosen 2-blockers fixed. A maximal run of chosen odd indices is a run in the **ordered list of odd addresses**, not necessarily consecutive physical addresses. Surround its marked sites by the largest physical interval not crossing any unchosen odd site. On that interval put a binary 1 at each marked site and 0 elsewhere. The [extreme-window rule](https://github.com/eliottcassidy2000/math/blob/7631784841d1f3ca57986e2eca97ae84f48b513a/research/fermat-gilbreath-cap-three-exact-sparse-pair-shuffle-and-cooling-30.md) says a 3 at depth t requires an all-extreme ancestral window and is equivalent there to an odd binary Pascal sum. Every such window lies in one of these intervals; otherwise it hits an unchosen odd site of height 1. Fixed 2-blockers divide an interval further, and its lifetime is the maximum of the lifetimes of its resulting pieces. Thus the total lifetime is exactly the maximum over runs, not a sum.

Let G(i,r) be the lifetime of the run of r odd indices ending at odd index i (1-based), with the immediate surrounding odd indices unchosen whenever present. To count configurations with lifetime at most t, define D(i,k) on the first i odd indices, sealing the right boundary by leaving index i+1 unchosen if present. Then

    D(i,k) = D(i−1,k) +
             Σ_(1≤r≤min(i,k)) [G(i,r)≤t] D(i−r−1,k−r).

Use D(−1,0)=D(0,0)=1 and D(−1,k)=D(0,k)=0 for k>0. The first term leaves i unchosen. Each summand chooses the final run and, if present, leaves its predecessor unchosen; the induction automatically treats that predecessor as a barrier. Divide D(a,k) by binom(a,k) for the exact conditional CDF, where a is the number of odd sites. The recurrence uses O(a k²) integer additions and O(k²) stored entries once the local lifetimes are available. It recovers the pair correction and includes components of every run length up to k.

For freely shuffled even blockers, an odd placement only cares about even addresses in its active intervals. Each interior gap between successive odd indices is active iff at least one neighboring odd index is chosen. Its selection probability is 2k/a−k(k−1)/(a(a−1)); an end gap has probability k/a. With b even positions and e uniformly chosen blockers, coupling with no blockers costs at most 2ke/a in total variation (cap at 1). Blockers cannot prolong the lifetime. The bound does not assume that actual prime defects are exchangeable.

## Three archive transfers

- [March golden exceptional points](https://github.com/eliottcassidy2000/math/blob/723863c754c324ae8011df893f3f98e806d28fe7/01-canon/theorems/THM-224-golden-exceptional-points.md): the local two-root merger depends on a named coupling. Here the shortest cancellations likewise come from named sites together; the two isolated times do not determine the merged time.
- [July six-rail cylinder](https://github.com/eliottcassidy2000/math/blob/7f7bea5470c5190ca6d3e2e8416aa6d625873e42/01-canon/theorems/THM-2607-constant-six-rail-boundary-holonomy-invoice.md): retaining oriented endpoints detects differences that the target phase cannot recover. In the shuffle calculation the old odd neighbors are hard boundaries, not inferred from the number of marks.
- [October aliquot parity bridge](https://github.com/eliottcassidy2000/math/blob/e399906e950d179f6a618d2ef2ca902a78aeccf5/05-knowledge/results/number_tournament_bridges_20261014.md): exact parity flips require a marked exceptional source. Here parity alone permits synthetic placements but does not assert that a true prime row places any height-three marks there.

## Replay (JavaScript)

Only parity is needed for these finite experiments. Compute depth D using the factorization (1+S)^D=∏_(j:D_j=1)(1+S^(2^j)) over F₂, where S is a one-place shift. The local triangle, however, is checked at every depth to read the first extinction. The cache key keeps exact left and right barriers and every marked position.
```js
const run = (n,limit,d,maxK)=>{
 const C=new Uint8Array((limit>>1)+1),b=new Uint8Array(n);
 for(let i=3;i*i<=limit;i+=2)if(!C[i>>1])for(let j=i*i;j<=limit;j+=2*i)C[j>>1]=1;
 let j=0,p=3;for(let i=5;i<=limit&&j<n;i+=2)if(!C[i>>1]){b[j++]=((i-p)>>1)&1;p=i;}if(j!==n)throw Error("sieve");
 let l=n;for(let s=1;s<=d;s*=2)if(d&s){l-=s;for(let i=0;i<l;i++)b[i]^=b[i+s];}if(l!==n-d)throw Error("length");
 const O=new Uint32Array(l);let a=0;for(let i=0;i<l;i++)if(b[i])O[a++]=i;
 const all=[],st=new Uint8Array(128);
 for(let k=1;k<=maxK;k++){
  let best=0,count=0,marks=[],cache=new Map(),hist=Array(128).fill(0);
  for(let i=0;i+k<=a;i++){
   const lo=i?O[i-1]+1:0,hi=i+k<a?O[i+k]-1:l-1,L=hi-lo+1;if(L>=128)throw Error("width");
   let key=L;for(let s=0;s<k;s++)key=key*128+O[i+s]-lo;
   let t=cache.get(key);
   if(t===undefined){
    st.fill(0,0,L);for(let s=0;s<k;s++)st[O[i+s]-lo]=1;
    for(t=1;t<=L;t++){let live=0;for(let x=0;x<L-t;x++){st[x]^=st[x+1];live|=st[x];}if(!live)break;}
    cache.set(key,t);
   }
   hist[t]++;
   if(t>best){best=t;count=0;marks=[];}
   if(t===best){count++;if(marks.length<15)marks.push(Array.from(O.subarray(i,i+k)));}
  }
  all.push({k,best,count,marks,cache:cache.size,hist:hist.slice(0,best+1)});
 }
 return {n,p,d,l,a,all};
};
for (const args of [[2**21,34136100,160,5],[2**24,310248400,229,5]]) {
  const r = run(...args);
  console.log(r.n, r.p, r.a, r.all.map(z => [z.best,z.count,z.marks]));
}
```
