# Ramified reset clocks: exact preperiod and the binary tail-alias cube

This continues the [unramified reset spectrum](https://github.com/eliottcassidy2000/math/blob/216d094b9220666ef9114941d762167e2e08cc40/research/gilbreath-periodic-reset-exact-skolem-spectrum-and-period.md) and [rational denominator clock](https://github.com/eliottcassidy2000/math/blob/f41bc3e827654e743bf0afd2771a90b969111005/research/gilbreath-periodic-reset-minimal-clock-rational-denominator.md). This is a calculation for a prescribed periodic top-two control, *not* a prime-wall theorem.

Let the modulus be an odd prime ℓ, the control length L=P·L₀, where P=ℓ^a and ℓ∤L₀. Let b_r be the control word extended periodically to all integers, let m be the number of initial half-drivers, and put c_k=b_(k−m−1). With n=m+t the binomial transform formula gives the endpoint, for t≥1, as the seed-and-truncation polynomial plus 2 times the full binomial transform Σ_k binom(n,k)c_k. The truncation removes the terms k=0,…,m, with coefficients c_k. In a splitting field write uniquely

    c_k = sum_(λ^L₀=1) λ^k sum_(j=0)^(P−1) A_(λ,j) binom(k,j).

Indeed the periodic coordinates are k mod L₀ and k mod P; Fourier characters form a basis in the first, and the binomial evaluations form a triangular basis in the second. For each λ the full transform replaces its summand at j by

    A_(λ,j) λ^j binom(n,j) (1+λ)^(n−j),   n≥j,

and by zero at n<j. This follows by selecting the j marked objects first. In particular λ=−1 becomes a finite sequence: its j-th coefficient contributes only at n=j and multiplies by (−1)^j there. Other modes keep their highest occupied j, since the rescaling by (λ/(1+λ))^j is invertible.

### Exact clock

Write d_λ for the last occupied j in the λ-mode (−1 if absent) and d_seed for the last occupied binomial index of the seed-and-truncation polynomial, with the constant endpoint absorbed at index zero. Take Q₀ as the lcm of ord(1+λ) over the occupied λ≠−1. Let ℓ^u be the least power that is **strictly larger** than all d_λ for λ≠−1 and d_seed. The least eventual period is ℓ^u Q₀. On the sequence indexed by t=1,2,… the exact number of initial entries before the periodic tail is max(0,d_(−1)−m). A missing λ=−1 contributes zero preperiod.

For the period, characters 1+λ are distinct and different from 1 and 0, and the binomial polynomial is the 1-character block. A binomial factor with largest index d has exact factor ℓ^v, where ℓ^v>d is minimal: its values are functions of the first v base-ℓ digits by Lucas, and omitting the top digit would force all indices ≥ℓ^(v−1) to vanish by the triangular basis. The translation annihilators of the different character blocks are coprime, so cancellation across blocks cannot lower the common clock. A finite impulse cannot be part of a periodic tail starting at or before its last nonzero term, since subtracting the bi-infinite periodic part would make an eventually zero sequence periodic there.

### Exact loss of information in the periodic tail

Fix the same seed for all controls. If two tails agree eventually modulo ℓ, their control difference must lie entirely in the λ=−1 block. Also the removed polynomial must vanish, which by triangular independence means c_0,…,c_m agree. In particular if L₀ is odd, no two distinct controls collide. If L₀ is even, the difference is exactly
(−1)^k f(k mod P), where f vanishes on the first s=min(m+1,P) residue classes k=0,…,s−1. Conversely these conditions suffice, so the linear kernel has dimension P−s. All comparisons here are at identical step indices and equal seed, not up to arbitrary phase shift.

For *binary* control words, classify separately at each of the P residues. At a constrained residue all 2^L₀ local binary patterns remain distinct. At a free residue exactly one pair is merged: the two alternating parity indicators. Every other pattern stays a singleton. Indeed a nonzero scalar times (−1)^k must be a legitimate difference of bits at both parities, forcing scalar ±1 and exactly those two patterns. Thus the tail has exactly

    2^(L₀ s) (2^L₀−1)^(P−s) classes;

there are 2^(L₀ s) binom(P−s,j) (2^L₀−2)^(P−s−j) classes of size 2^j. Word length L means words whose period divides L; no exact primitive-period restriction is imposed. At ℓ=3, L=6, m=0 there are 36 classes and the maximum size is 4, although the entire time series still distinguishes the schedules.

A single pulse per control period 2P, with empty driver seed, attains preperiod P−1 and least eventual period P·ord_ℓ(2). Its two Fourier modes are the parity split of a delta function on Z/P; the top binomial coefficient of that delta at residue r is (−1)^(P−1−r)binom(P−1,r)=1 mod ℓ by Lucas. Both blocks are therefore of degree P−1. The constant seed term does not change these claims. This gives exact examples (ℓ,period,preperiod) = (3,6,2), (5,20,4), (7,21,6).

### Replay

```js
const mod=(x,p)=>(x%p+p)%p;
function seq(B,x,p,n){
 let y=x.slice(),s=3,R=[];
 for(let t=0;t<n;t++){
  const b=B[t%B.length];s=mod(s+2*(b+y.reduce((a,b)=>a+b,0)),p);
  R.push(s);let u=b;y=[b,...y.map(v=>u=mod(u+v,p))];
 }
 return R;
}
for(const p of [3,5])for(let m=0;m<=p;m++){
 const L=2*p,x=Array.from({length:m},(_,j)=>j*j+j),R=new Map();
 for(let w=0;w<2**L;w++){
  const B=Array.from({length:L},(_,i)=>(w>>i)&1),a=seq(B,x,p,5*L);
  const key=a.slice(3*L).join();const b=R.get(key)??[];b.push(B);R.set(key,b);
 }
 const s=Math.min(m+1,p);
 if(R.size!==4**s*3**(p-s)||Math.max(...Array.from(R.values(),a=>a.length))!==2**(p-s))
  throw Error("classes");
 for(const Bs of R.values())for(const B of Bs){
  const C=Bs[0],diff=i=>mod(B[mod(i,L)]-C[mod(i,L)],p);
  if(Array.from({length:p},(_,i)=>mod(diff(i)+diff(i+p),p)).some(Boolean)||
     Array.from({length:m+1},(_,i)=>diff(-1-i)).some(Boolean))throw Error("alias");
 }
}
for(const p of [3,5,7]){
 const B=Array(2*p).fill(0);B[0]=1;
 const a=seq(B,[],p,20*p);
 const ord=Array.from({length:p-1},(_,i)=>i+1).find(k=>2**k%p===1),Q=p*ord;
 const h=Math.max(...a.map((v,i)=>i+Q<a.length&&v!==a[i+Q]?i+1:0));
 if(h!==p-1)throw Error("preperiod");
 if(Array.from({length:Q-1},(_,i)=>i+1).some(d=>Q%d===0&&
   a.slice(h,h+Q).every((v,i)=>v===a[h+i+d])))throw Error("least period");
}
```

### Three archive routes

- [Anisotropic honeycomb Smith factors](https://github.com/eliottcassidy2000/math/blob/8dda9c4459a18777ad9e6c487c7ba9c1602c8660/05-knowledge/results/lagrange_honeycomb_ramified_anisotropic_smith_20261211.md): retain multiplicity at the ±1 collision rather than separating repeated roots as if the reduction were étale.
- [Tournament triangle rails modulo 19 powers](https://github.com/eliottcassidy2000/math/blob/8dda9c4459a18777ad9e6c487c7ba9c1602c8660/05-knowledge/results/tournament_triangle_rail_19_power_periods_and_preperiods_20261210.md): a zero-mode transient and a nonzero-mode clock are different measurements. Here the transient is a finite list of individual impulses.
- [Period-three global index](https://github.com/eliottcassidy2000/math/blob/8dda9c4459a18777ad9e6c487c7ba9c1602c8660/05-knowledge/results/period_three_global_index_20261019/period_three_global_index.md): multiplicity of a root of a return operator is different from the number of observed orbit points. The characteristic-p control rebase gives an elementary instance with exact information loss.
