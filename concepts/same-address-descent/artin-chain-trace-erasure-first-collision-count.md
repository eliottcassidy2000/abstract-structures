# Counting the earliest collisions in a Frobenius trace chain

The [prime-chain threshold formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f3e5c6bcb67789d3708feec3650568d5d477e288/sources/artin-dedekind-prime-chain-trace-erasure-sharp-rank.md) gives the first rank at which a permutation Euler factor is ambiguous. At that rank we can also count the collisions, including the sole two-collision exception. Write m=p^aM, p not dividing M, b|M, and erase only at bp^j while preserving the rank read. Use maximal runs [i,j] of erased indices; putting r=rad(M/b) and w=ω(M/b), the run prices are brp^(i+1)·2^w for j<a and brp^i·2^(w−1) for j=a.

With Δ the trace difference supported on erasures, the cycle-mass differences are μ(q)z_j at bp^j q, where z_j=Δ_j−Δ_(j−1), q squarefree dividing M/b, and brp^j divides z_j. The rank cost is 2^(w−1)Σ|z_j|. Distinct runs have disjoint increment support.

## How many first collisions?

There is exactly one unordered pair of ambiguous factors at the first ambiguity rank, except in a single tie pattern. Each internal minimizing run has only one signed difference up to its overall sign: using an increment at an index beyond i+1 would already cost at least p times the smallest cancellation mass, and equality forces just the opposite increments at i and i+1. A terminal minimizing run likewise uses only its first increment. At the first ambiguity rank there is no room for common cycles beyond the positive and negative parts.

The least internal price uses the earliest run. If its start is i and the terminal start is t, their price ratio (terminal over internal) is p^(t−i−1)/2. Distinct runs have t−i≥2, so the only tie is p=2 and t=i+2: the first run is a singleton, the next exponent is retained, and every remaining exponent is erased. There are then exactly two collision pairs, with disjoint factor lists, since their occupied p-exponents are disjoint. Their reports are different: at the retained index i+1 the terminal pair gives zero, whereas the internal pair gives a positive trace from cycles of lengths bp^i or bp^(i+1). No mixture of the two differences can be a third minimal collision.

For m=24 and erasures at 1,4,8, the two collisions at rank 12 are:
* six fixed points plus one 6-cycle versus three 2-cycles plus two 3-cycles;
* three 4-cycles versus one 12-cycle.

At retained read 2 the reports are 6 and 0 respectively. Thus the ambiguity at threshold is exactly one binary collision (or two separate binary collisions in the tie case), never a three-way collision.

This concerns cycle factors with order dividing m, not arbitrary Artin representations or global descent. See [the exact enumerator for the threshold](https://github.com/eliottcassidy2000/abstract-structures/blob/c78d865aa2e2e83e2481280fca5d48dafbc899ac/concepts/same-address-descent/artin-divisor-trace-chain-erasure-sharp-ranks.md).

An exhaustive replay checked 337 erasure patterns with m≤48 and first rank ≤24, including 8 tie patterns.

```js

const divs=m=>Array.from({length:m},(_,i)=>i+1).filter(d=>m%d===0);
const primes=m=>divs(m).filter(p=>p>1&&divs(p).length===2);
function* its(ds,rank,i=0,A=[]){
 if(i===ds.length){if(rank===0)yield A.slice();return;}
 for(let n=0;n*ds[i]<=rank;n++){A[i]=n;yield* its(ds,rank-n*ds[i],i+1,A);}
}
function test(){
 let checked=0,ties=0;
 for(let m=2;m<=48;m++){
  const ds=divs(m);
  for(let p of primes(m)){
   let a=0,M=m;while(M%p===0){M/=p;a++;}
   for(let b of divs(M)){
    const f=primes(M/b),L=f.reduce((u,q)=>u*q,b);
    for(let mask=1;mask<2**(a+1);mask++){
     if(b===M&&(mask&(1<<a)))continue;
     let predicted=Infinity,winners=0;const lost=new Set();
     for(let i=0;i<=a;i++)if(mask&(1<<i)){
       lost.add(b*p**i);
       if(i>0&&(mask&(1<<(i-1))))continue;
       let j=i;while(j<a&&(mask&(1<<(j+1))))j++;
       const V=j===a?L*p**i*2**(f.length-1):L*p**(i+1)*2**f.length;
       if(V<predicted){predicted=V;winners=1;}else if(V===predicted)winners++;
     }
     if(predicted>24)continue;
     const known=ds.filter(d=>!lost.has(d));let b0=0;
     for(let R=1;R<=predicted&&!b0;R++){
       const seen=new Map();
       for(let c of its(ds,R)){
        const k=known.map(t=>ds.reduce((u,d,j)=>u+(t%d===0?d*c[j]:0),0)).join(",");
        seen.set(k,(seen.get(k)??0)+1);
       }
       const multi=[...seen.values()].filter(x=>x>1);
       if(multi.length){b0=R;if(multi.length!==winners||multi.some(x=>x!==2))throw Error("collision pattern");if(winners===2)ties++;}
     }
     if(b0!==predicted)throw Error([m,p,b,mask,b0,predicted]);checked++;
    }
   }
  }
 }
 return [checked,ties];
}

if(test().join()!=="337,8")throw Error("case count");
```
