# One reverse Pascal pass tests every height release at a Gilbreath deadline

This is an exact stopping test for the [overlapping suffix-credit ledger](https://github.com/eliottcassidy2000/math/blob/6a8e1f72a33a77bc7ed05dd497ce0ce74abd6ce0/research/gauss-gilbreath-suffix-charge-overlapping-height-ledger.md), not a claim about infinite prime adjacency or exact worst-case integer heights.

Fix a starting cap B at time 0; let A(t)≤B be the predecessor's guaranteed cap, p_w(t) its parity, and w the j free Pascal bits. The rule U(t+1)=max(A(t),U(t)−p_w(t)) gives a valid upper bound for the absolute difference at each tick. If x≥a, then x−a≤U−p; if x<a, then a−x≤A. Unroll:
```
U_w(T)=max(B−Σ_[0,T) p_w,
           max_{0≤s<T}(A(s)−Σ_[s+1,T) p_w)).
```
Put C(u)=min_w Σ_[u,T) p_w. Maximizing over w and over the height releases commutes. Therefore the entire target test is *exactly*
```
C(0) ≥ B−H   and   C(s+1) ≥ A(s)−H  for all 0≤s<T.
```
On a plateau of A keep just the **last** s: C(u) is nonincreasing in u. If A stays at most H after T, attaining H at T guarantees that the cap is permanent. A failing test only rules out this ledger at that deadline; the real absolute differences can be lower.

## Implementation change

Feed a single minimum-charge tree in **decreasing** time starting at T−1. Each update is the original actual residue t mod R and its baseline bit, R the smallest two-power ≥j; it is a count insertion and does not depend on insertion order. After inserting through u it gives C(u). Check the plateau ends when reached. Stop early with false at the first failed comparison, or with true when C(u)≥B−H and all later comparisons have passed: every earlier demand is at most B−H and earlier suffixes only add nonnegative charges. The unchanged finite tree costs O(log(R+1)) per tick inspected, regardless of how many height layers release. If K suffixes of lengths ℓ_i are reached, a fresh-window implementation inserts Σℓ_i ticks, whereas the single reverse pass inserts at most max ℓ_i, before the additional early stopping. No assumption of simultaneously favorable independent windows is made.

The comparison belongs in the uneven-layer discussion: the [2,866-width candidate](https://github.com/eliottcassidy2000/math/blob/0ad3c92d4f171afec13eb4195fcc62247d499f84/research/littlewood-gilbreath-pascal-quota-sorting-and-actual-counterexample.md#A-reproducible-uneven-candidate) is optimistic, not 2,866 cooled columns. The reverse pass is a direct way to test actual deadline candidates in the stronger overlapping model. It does not certify that width.

## Exhaustive small replay

For every baseline through seven ticks, every j≤min(4,T), every arrangement of predecessor plateaus at heights 4,3,1, and each target 1 through 4, compare the reverse result against enumerating every free word and simulating the forward max recursion. The two tests agree in 147,856 cases. The small reference code uses brute force in place of the large minimum-charge tree.

```js
function parity(x){let a=0;for(;x;x&=x-1)a^=1;return a}
function reverse(E,j,B,A,H){
 const T=E.length;
 const candidate=new Array(1<<j).fill(0);
 let m=0;
 for(let u=T;u>=0;u--){
   const q=u===0?B:A[u-1];
   if(q-m>H)return false;
   if(u===0 || m>=B-H)return true;
   let bitmask=0;
   for(let k=0;k<j;k++)if(((u-1)&k)===k)bitmask|=1<<k;
   m=T;
   for(let w=0;w<candidate.length;w++){
     candidate[w]+=E[u-1]^parity(w&bitmask);
     m=Math.min(m,candidate[w]);
   }
 }
}
function fw(E,j,B,A){
 let max=0;
 for(let w=0;w<1<<j;w++){
   let h=B;
   for(let t=0;t<E.length;t++){
     let b=E[t];
     for(let k=0;k<j;k++)if((w&(1<<k))&&(t&k)===k)b^=1;
     h=Math.max(A[t],h-b);
   }
   max=Math.max(max,h);
 }
 return max;
}
let checks=0;
for(let n=1;n<=7;n++)for(let e=0;e<1<<n;e++)for(let j=0;j<=Math.min(4,n);j++){
 const E=Array.from({length:n},(_,t)=>(e>>t)&1);
 for(let h=0;h<=n;h++)for(let k=h;k<=n;k++){
 const B=4,A=Array.from({length:n},(_,t)=>t<h?4:t<k?3:1);
 const v=fw(E,j,B,A);
 for(let H=1;H<=4;H++){
   if(reverse(E,j,B,A,H)!==(v<=H))throw Error([n,e,j,h,k,v,H]);
   checks++;
 }
 }
}
if (checks!==147856) throw Error(checks); 
console.log(checks);
```

## Three independent archive connections

- [Parity-routed triangular factorization](https://github.com/eliottcassidy2000/math/blob/d8615f8c1b2c58589cba6904688790cf122515ff/04-computation/lrc_functional_decomposition_triangle_opus_20260630.py): separate the odd observer from halving. Here the bit is likewise a charge, not a claim that the magnitude is one; that distinction is required for the upper-cap argument.
- [Rhombic covering angle](https://github.com/eliottcassidy2000/math/blob/1ad66d3662d542cf186220f3eb5be5fdbad944e9/05-knowledge/hypotheses/HYP-3716-tiling-classification-closes-the-2D-covering-side.md): a search for a local optimum is logically separate from the reduction to that model. Likewise an exact minimum-charge tree only prices the selected inequality, not the true minimum absolute differences.
- [Tropical tournament optimization](https://github.com/eliottcassidy2000/math/blob/7f6fdb6bcb57aacc73809845f5290a245382ea7e/04-computation/tropical_info_23.py): max-plus unrolling identifies the critical release. Retaining the plateau-end index alongside the minimum slack produces an explicit failed-constraint witness rather than just a yes/no answer.
