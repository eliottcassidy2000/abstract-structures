# Exactly when the nondivisor Gilbreath pulse bound is sharp

Extend [the bounded-zero-run crossing theorem](https://github.com/eliottcassidy2000/math/blob/d9b5b55c677308f5377dcf5d185eabb1a720b780/research/weil-gilbreath-zero-run-drive-sharp-crossing.md), separately from [the fixed-period drive optimization](https://github.com/eliottcassidy2000/math/blob/99ea30d8f740490eeeaa54c45e1dfe795de2f2b3/research/gilbreath-periodic-drive-cuts-and-locked-first-crossings.md).

**Theorem.** Let the binary read be r and its boundary w(t)=r(t) XOR r(t+m). Require a 1 in every L consecutive slots of w, with L not dividing m. Write T=2m+1. The minimum asymptotic read density is (m+1)/(LT) **if and only if L divides m+1**. In that case the periodic minimizer is unique up to translation, with read pulses at 0,L,...,m+1−L modulo T. These identities cover every dyadic stride m and apply to the synthetic two-tap model for any positive m.

**Excess and equality.** Put a(t)=r(t)+r(t+m) over the integers and e(t)=sum of the L successive a's starting at t, minus 1. Then e≥0. There cannot be T consecutive zero e's: in their union all a are binary and each window contains exactly one pulse, with a single phase modulo L. The union has T+L−1 slots, leaving L central slots where both shifts ±m stay in the union. An active central j forces the two inactive addresses j±m (since L does not divide m); those force r(j)=r(j+m)=0, a contradiction.

On any periodic read of period N and density rho, let d_i be the cyclic gaps between positive e's. Each is at most T, so
```
2 L T N (rho - (m+1)/(LT))
  = T sum_(e_i>0)(e_i-1) + sum_i(T-d_i).
```
Equality forces exactly one unit excess per T slots. Choose its phase once and for all.

**No hidden larger period.** From the sliding windows we have a(t+L)−a(t)=e(t+1)−e(t). If gcd(L,T)>1, the positive and negative jumps of the right side lie in different classes modulo gcd(L,T); summing along one such L-orbit gives unbounded a. Thus gcd(L,T)=1. First, a is binary: each address lies in at least one zero-excess window since L≥2 and positive excesses are T apart. On every progression with step L, a therefore takes both values, since the right side has nonzero jumps along that progression. The difference a(t+T)−a(t) is constant along each progression and must be zero. So a is T-periodic.

Now r(t+T)−r(t) changes sign under shift m and is 2m-periodic. There is a zero of a in a T-cycle (its mean is (T+1)/(LT)<1). Since gcd(2m,T)=1, every residue modulo 2m visits a zero of a and therefore a zero of r. The difference cannot be −1 anywhere, and by antisymmetry cannot be +1 either. Thus r is T-periodic. Summing a over one T-cycle gives 2(m+1)/L, which is twice the number of read pulses, so L divides m+1.

Conversely, if L divides m+1, place read pulses at the advertised progression. Their translated copies in w start at m+1 modulo T, and the circular gaps of w are L except for one gap L−1. This gives the required density. For a fixed excess phase, two solutions have a-difference both L- and T-periodic, hence constant, and the common sum makes it zero. Their r-difference is both 2m- and T-periodic and antisymmetric, hence zero. The displayed minimizer has least period T because its excess does.

**Aperiodic drives.** The last m read bits and the trailing number (less than L) of boundary zeros form a graph of at most L·2^m states. The minimum long-run average cost equals the minimum directed cycle average: remove cycles from a finite walk, with only a bounded-length simple path left, and repeat a minimizing cycle for attainment. Therefore if L does not divide m+1, the density is strictly greater, even for the infimum over aperiodic drives. An explicit lower bound on the gap is 1/(2LT·L·2^m) from the positive integer on the right of the budget at a minimum cycle. At m=8,L=3 the previously computed 3/17 is now analytic and its 17-slot pulse orbit is forced at equality. At m=4,L=3 the generic 5/27 is strictly too low.

**Three archive transfers.** The [toothpick contact code](https://github.com/eliottcassidy2000/math/blob/d50c30b188c5c04c12248022fdb305deccbb2bd4/research/tournament-two-arc-selector-toothpick-contact-code.md) explains why a named XOR alone generally leaves a complement per component. Here the *integer* excess and fixed zero addresses remove that freedom. [Paired Smith/MC3 returns](https://github.com/eliottcassidy2000/math/blob/d50c30b188c5c04c12248022fdb305deccbb2bd4/research/tournament-simplex-frieze-mc3-paired-smith-returns.md) retain separate cycle components: the gcd obstruction uses the same distinction, since the two signed jumps cannot cancel after splitting into different step orbits. The [blocker-word handoff hypergraph](https://github.com/eliottcassidy2000/math/blob/85a30e68a5fa7f5f91990ac1d2e05de1492ff5bf/01-canon/theorems/THM-2305-canonical-blocker-word-handoff-hypergraph.md) distinguishes a quotient cycle from its lift: the unit-excess clock alone is not assumed to lift; binary support and the second recurrence force or obstruct it. No bound on a drive from actual consecutive primes is claimed.

## Periodic-word replay
```js
let checks=0,hits=0;
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(let m=1;m<=8;m++)for(let N=1;N<=17;N++){
  const T=2*m+1;
  for(let mask=0;mask<2**N;mask++){
    const r=t=>mask>>(t%N)&1;
    const w=Array.from({length:N},(_,t)=>r(t)^r(t+m));
    if(!w.includes(1))continue;
    let L=1,z=0;
    for(let t=0;t<2*N;t++){z=w[t%N]?0:z+1;L=Math.max(L,z+1);}
    for(let l=L;l<=m+1;l++){
      if(m%l===0)continue;
      let c=0;for(let t=0;t<N;t++)c+=r(t);
      const E=2*l*T*c-(T+1)*N;
      if(E<0)throw Error("density");
      let shape=false;
      if((m+1)%l===0&&N%T===0){
        const R=c0=>((c0%T+T)%T<m+1)&&(((c0%T+T)%T)%l===0);
        for(let s=0;s<T;s++) if(Array.from({length:N},(_,t)=>r(t)===+R(t-s)).every(Boolean)){shape=true;break;}
      }
      if((E===0)!==shape)throw Error("equality");
      checks++;hits+=shape;
    }
  }
}
console.log({checks,hits});
```
