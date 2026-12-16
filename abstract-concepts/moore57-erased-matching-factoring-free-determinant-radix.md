# An exact factoring-free decoder for the two-row Moore matching

**Conditional as a Moore statement; unconditional for the permutation determinant itself.** The [two-row characteristic polynomial](https://github.com/eliottcassidy2000/math/blob/84ecec1596886e9581da1d5454320298ef635c70/research/moore57-two-deleted-rows-marked-resolvent-cycle-type.md) already determines the erased matching's cycle type. [Heraclitus's read at 2](https://github.com/eliottcassidy2000/math/blob/427f0eebf5cc90e4268f0239173227ab7c4ce174/research/heraclitus_moore57_one_integer_recovers_two_row_matching_cycle_type_20261216.md) extracts it from one integer using primitive Fibonacci divisors. This note gives a different read with an elementary greedy decoder, using no factoring, primitive-divisor theorem, or floating-point decisions. It recovers cycle lengths, not the labeled matching.

## A separated digit at each length

For A>2 an integer let ρ be the larger root of X²−AX+1=0, and put q=1/ρ. An m-cycle contributes
`d_m = ρ^m+ρ^(−m)−2(−1)^m = ρ^m (1−(−q)^m)^2`
to det(AI+P+P⁻¹). The identity follows by multiplying (ρ+u)(ρ+u⁻¹)/ρ over the m-th roots u.

Strip the known factors for lengths below m. Let N be the remaining number of slots and D the remaining determinant product. If c_m is the length-m multiplicity, then
```
log(D/ρ^N) / [2 log(1−(−q)^m)] = c_m + E,
|E| ≤ [N/(m+1)] q (1+q^m)/(1−q^(m+1)).
```
Indeed there are at most N/(m+1) longer cycles, and each log for a longer cycle is bounded in magnitude by q^(m+1)/(1−q^(m+1)). The denominator log has magnitude at least q^m/(1+q^m) by integrating 1/(1+t). At A=52, ρ>51. For a 56-slot derangement, m≥2 and N≤56, giving |E|<0.37 uniformly. Thus rounding recovers c_m, after which divide D by d_m^c_m and reduce N by m c_m.

No approximation is necessary. The boundary between counts k and k+1 is ρ^N(1−(−q)^m)^(2k+1). Compare D to this quadratic integer, reversing the comparison for even m because the base then lies below 1. Use binary search in 0,…,floor(N/m). Represent every threshold by u+vρ; comparison against an integer reduces to the signs and squared magnitudes of 2(u−D)+Av and v√(A²−4). This gives an exact finite decoder using integer arithmetic alone. The displayed error bound also gives a sufficient rule for general n and minimum cycle length.

## One Moore integer at 3

Let H be the adjacency of the 54 surviving rows. In the marked resolvent t=z+1, so z=3 gives t³−3t=52. Normalize det(3I−H) by dividing by `(3−53)·4^53·(3−7)^1507·(3+8)^1298` and then multiply by 54 for the omitted constant line. The result is the full determinant used above.

The next obstruction is to couple such reads across erased pairs while preserving slot labels. A single recovered type is not a gluing certificate. The [current existence status and matching formulation](https://arxiv.org/abs/2610.04815) remain unchanged.

## Three fresh historical draws

- [Changing-generator Pell growth](https://github.com/eliottcassidy2000/math/blob/df0a3a277b5082ba1d3c5a67f5f0f3065c2ed507/05-knowledge/results/quadratic_cycle_phase_20261015b.md): quadratic-algebraic observables distinguish a projective period from a signed linear lift. Here q is the small conjugate; retaining the sign (−q)^m, not just its magnitude, determines the direction of each comparison.
- [Tournament Hadamard flatness and bivariate packing](https://github.com/eliottcassidy2000/math/blob/2515fa06919caec2e7bf1d2bdc38fc532af15568/05-knowledge/results/packing_hadamard_flatness_20261117/replay.py): the code constructs a diagonal-specialization collision with difference x(x−2y)y. It is a concrete hostile example to the idea that one scalar automatically separates a multivariate invariant. The determinant works because the admissible tail fits inside half a digit.
- [Tangent-sweep Keller fibres](https://github.com/eliottcassidy2000/math/blob/bbc8b997fbc62f315ab622c50701b765f0f4fd5b/01-canon/theorems/THM-4625-tangent-sweep-keller-maps-fibrewise-punctured-lines-hyperelliptic-fibres-and-symmetric-monodromy.md): factorization disc=p² times a residual hyperelliptic discriminant separates a repeated factor from the data needed to read a fibre. Here the quotient removes known multiplicities before restoring one constant slot; neither operation recovers labels.

## Exact replay

```js
const A=52n, n=56, delta=A*A-4n, one=[1n,0n], rho=[0n,1n];
const mul=([u,v],[x,y])=>[u*x-v*y,u*y+v*x+A*v*y];
const sign=x=>x<0n?-1:x>0n?1:0;
function cmpInt([u,v],k){
  const a=2n*(u-k)+A*v, s=sign(a), t=sign(v);
  if(!s||!t||s===t)return s||t;
  return s*sign(a*a-v*v*delta);
}
const powers=(r,n)=>{const p=[one];for(let i=1;i<=n;i++)p.push(mul(p[i-1],r));return p;};
const P=powers(rho,n), Q=powers([A,-1n],n), d=[], bank=[];
for(let m=2;m<=n;m++){
  const eps=m%2?-1n:1n;
  d[m]=P[m][0]+Q[m][0]-2n*eps;
  const b=[1n-eps*Q[m][0],-eps*Q[m][1]], B=powers(b,2*Math.floor(n/m)+1);
  bank[m]=[];
  for(let N=m;N<=n;N++)
    bank[m][N]=Array.from({length:Math.floor(N/m)},(_,k)=>mul(P[N],B[2*k+1]));
}
function decode(x,N){
  const out=[];
  for(let m=2;m<=N;m++){
    const T=bank[m][N];let low=0,hi=T.length;
    while(low<hi){
      const k=(low+hi)>>1,c=cmpInt(T[k],x);
      if(m%2?c<0:c>0)low=k+1;else hi=k;
    }
    const r=d[m]**BigInt(low);
    if(x%r)throw Error("nonintegral strip");
    x/=r;N-=m*low;for(let k=0;k<low;k++)out.push(m);
  }
  if(N||x!==1n)throw Error("residual");
  return out.join();
}
let count=0;
function visit(N,min,product,parts){
  if(!N){if(decode(product,n)!==parts.join())throw Error(parts);count++;return;}
  for(let m=min;m<=N;m++)if(m===N||N-m>=m)visit(N-m,m,product*d[m],[...parts,m]);
}
visit(n,2,1n,[]);
if(count!==75547)throw Error(count);
```
