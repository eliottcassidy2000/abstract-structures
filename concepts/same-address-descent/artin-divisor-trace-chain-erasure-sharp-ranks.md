# Sharp ranks for erasing Frobenius traces along one prime-power chain

This extends the [single missing divisor calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0ddb61ddcac6814ff04133ca9a2490833ef8ee38/sources/heraclitus_artin_dedekind_missing_divisor_trace_exact_rank_20261216.md) for the release's permutation Euler factors. The starting trace is the trace on inertia invariants, as in [w236791 in M43301](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M43301.lean#L161-L166); the new result is a combinatorial consequence for a permutation, not a Lean reconstruction of a global comparison.

Let the order divide m=p^a M, p prime, p not dividing M, and choose b|M. Erase any nonempty subset of the divisor traces at bp^j (0≤j≤a), always retaining the rank trace T(m). Put r=rad(M/b) and w=ω(M/b). Split the erased indices into maximal consecutive runs [i,j]. The smallest rank allowing two distinct local factors with the same remaining reads is the minimum of these run prices:

```
run ends before top:     b r p^(i+1) · 2^w       (j<a)
run reaches the top:     b r p^i · 2^(w−1)       (j=a)
```

A run reaching the top can occur only when b<M, so w≥1 in that case. Thus adding more erased reads inside a run not reaching the top does not improve its price over erasing the first read alone. Erased exponents reaching the top are different: extending such a run downward by one step divides its price by p. Disjoint runs do not produce a cheaper joint ambiguity.

## Proof

Let Δ_j be the difference of the two traces at bp^j; set Δ_-1=0 and Δ_j=0 at retained positions. Write z_j=Δ_j−Δ_(j−1), 0≤j≤a. Divisor Möbius inversion gives the signed difference of **mass** at cycle length bp^j q as μ(q)z_j for squarefree q|M/b, and zero at every other length. Thus the inversion is integral if and only if brp^j divides z_j for every j. Since the rank is retained, the total signed mass is zero. The smallest required rank for any fixed nonzero difference is half of the total absolute mass, namely 2^(w−1) Σ_j |z_j|, achieved by taking positive and negative parts.

An internal run [i,j] contributes increments only at i through j+1, summing to zero. If it contributes anything, at least one index ≥i+1 carries a nonzero increment of magnitude at least brp^(i+1); cancellation costs at least the same magnitude. Equality is achieved by opposite increments of that size at i and i+1. A terminal run [i,a] does not require a further increment past a; take just z_i=brp^i and the corresponding constant trace difference over the run. This meets the lower bound and has zero total mass because w≥1 supplies both Möbius signs in each slice. Increment supports of different maximal runs are disjoint, so their absolute masses add. Taking one cheapest run proves the result. As in the one-erasure case, common fixed points can be appended to attain every larger rank.

For example, with m=12, erasing T(4) alone first gives ambiguity at rank 12: three 4-cycles versus one 12-cycle. Erasing T(2) as well brings it down to rank 6: three 2-cycles versus one 6-cycle. The difference persists at both erased reads and vanishes at all retained ones. This is realizable by products of unramified local fields; it does not assume either witness has exact order m or that these data by themselves descend globally.

## Finite independent check

Exhaustive collision search over actual cycle inventories verifies all 337 cases with m≤48 whose predicted threshold is at most 24.

```js

const divs=m=>Array.from({length:m},(_,i)=>i+1).filter(d=>m%d===0);
const primes=m=>divs(m).filter(p=>p>1&&divs(p).length===2);
function* its(ds,rank,i=0,A=[]){
 if(i===ds.length){if(rank===0)yield A.slice();return;}
 for(let n=0;n*ds[i]<=rank;n++){A[i]=n;yield* its(ds,rank-n*ds[i],i+1,A);}
}
function test(){
 let checked=0;
 for(let m=2;m<=48;m++){
  const ds=divs(m);
  for(let p of primes(m)){
   let a=0,M=m;while(M%p===0){M/=p;a++;}
   for(let b of divs(M)){
    const f=primes(M/b),L=f.reduce((u,q)=>u*q,b);
    for(let mask=1;mask<2**(a+1);mask++){
     if(b===M&&(mask&(1<<a)))continue;
     let predicted=Infinity;const lost=new Set();
     for(let i=0;i<=a;i++)if(mask&(1<<i)){
       lost.add(b*p**i);
       if(i>0&&(mask&(1<<(i-1))))continue;
       let j=i;while(j<a&&(mask&(1<<(j+1))))j++;
       predicted=Math.min(predicted,j===a?L*p**i*2**(f.length-1):L*p**(i+1)*2**f.length);
     }
     if(predicted>24)continue;
     const known=ds.filter(d=>!lost.has(d));let b0=0;
     for(let R=1;R<=predicted&&!b0;R++){
       const seen=new Set();
       for(let c of its(ds,R)){
        const k=known.map(t=>ds.reduce((u,d,j)=>u+(t%d===0?d*c[j]:0),0)).join(",");
        if(seen.has(k)){b0=R;break;}seen.add(k);
       }
     }
     if(b0!==predicted)throw Error([m,p,b,mask,b0,predicted]);checked++;
    }
   }
  }
 }
 return checked;
}

if(test()!==337)throw Error("case count");
```
