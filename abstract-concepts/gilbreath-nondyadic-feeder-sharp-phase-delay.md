# Sharp phase-dependent delay for the nondyadic Gilbreath feeder

This sharpens [the half-density feeder theorem](https://github.com/eliottcassidy2000/math/blob/bb311a51b83668a7672c8658bb075c8b976e7bef/research/heraclitus-gilbreath-nondyadic-matched-clock-binary-feeder-period.md) and [its exact aligned prefix profile](https://github.com/eliottcassidy2000/math/blob/75beb374859ab1002b748a40b9b7da7b75c32176/research/gilbreath-nondyadic-matched-clock-exact-prefix-pulse-profile.md). As before, this is a synthetic input, not a claim about the prime-2 edge or the supply of prime gaps.

Let s=2^r with r≥1, q=s+1, and launch a width-q moving absolute-difference strip with the first s cells binary and the final cell at H≥2. The moving boundary pulses at t≡a (mod q), 1≤a≤q. Let T_a(k) be the latest k-th feeder one across all binary launches; T_a(H−1) is exactly the worst time to lower the final cell to 1. The sharp uniform additive delay over the half-density estimate is

    max_{k≥1} (T_a(k)−2k) = s(s+1)/2 + min(a,q−a) − 1.

In particular the aligned clock a=q has maximum delay s(s+1)/2−1. Allowing all shifts gives s(s+2)/2−1, attained when a=s/2 or a=s/2+1. Width 17 reaches 143 extra steps, and its maximum *doubled count deficit*, 144, equals the exact binary period at width 9: in general s(s+2)/2 = 2(s/2)(s/2+1) for s≥4. This is an identity within the same family, not a transfer to another appearance of 144.

## Proof

The binary feeder obeys x(t)+x(t−s)=1[t≡a mod q] over F2, since (1+shift)^s=1+shift^s. Its s initial lane bits are freely selectable: for example, the first s feeder outputs are a triangular Pascal readout of the s input bits, with invertible matrix (equivalently take the last coordinate and its first s−1 backward differences). Each lane is complemented independently. For each t, if m_a(t) is the minimum number of ones through t, then F_a(t)=t−2m_a(t) is the sum of absolute signed balances of the lanes. All signed sums reset at L=2sq, so F_a is periodic. The quantity T_a(k) is the first t at which m_a(t)≥k; m_a is nondecreasing with increments zero or one. At any such increment t, t−2m_a(t)=F_a(t−1)−1. At a global maximum of F_a the next tick must decrease it (one signed balance changes by one), and so is just such an increment. It suffices to maximize F_a.

**Aligned clock.** For lane r=1,…,s the sample positions are r+s(j−1). Choose sign + for j=r+1,…,r+q and − elsewhere in a full period (the first toggle is at rq); this realizes the reference sign assignment. Time reversal on the complete period maps lane r to s+1−r, preserving that positive block in the reflected lane. Because every lane has zero total balance, F_q(t)=F_q(L−t).

For 0≤t≤sq write t=sw+v, 0≤v<s. At a complete layer t=sw the minimum number of ones is Σ_{r=1}^{w−1} min(r,w−r)=floor(w²/4). During the next layer, the contribution to F increases by 1 at each lane r except ceil((w+1)/2)≤r≤w, where it drops by 1. The layer maximum is the larger of its end value and sw−2 floor(w²/4)+floor(w/2). The latter values strictly increase for w=0,…,s (successive increments alternate s−2j and s−2j−1). The last full-layer endpoint F_q(sq)=s²/2 is smaller. Hence the maximum is D=s(s+1)/2 at t₀=s²+s/2 and, by reversal, at t₁=s²+3s/2.

**Shifted clock.** Read the aligned signs from 1−a to t−a, or equivalently from b+1 to b+t with b=q−a. The two windows give the shifted input; a translation permutes lane labels and any initial sign choices are already minimized out. Comparing with an aligned prefix by adding a ticks or dropping b ticks changes the L1 balance by at most min(a,b), giving the upper bound D+min(a,b) (when t<a, simply use F≤t for the backward comparison). For a≤s/2, prepend the a ticks ending at time 0 to the prefix ending at t₀. These signs are negative in the last a lanes; at t₀ all those lane balances are already negative, so the increases add exactly. For b≤s/2, drop the first b ticks from the prefix ending at t₁. Those ticks have negative signs but the first b lanes have positive balance at t₁, so the increases again add exactly. One of the two cases always applies.

## Replay and archive transfers

The exact replay checks the formula at all phases through width 129. It separately enumerates 2,396 binary launches through width 9 and compares 1,549 phase/deadline minima with the ordinary forward strip update.

```js
function check(){
 let compared=0, phases=0;
 for(const s of [2,4,8,16,32,64,128]){
  const q=s+1,L=2*s*q,D=s*q/2;
  for(let a=1;a<=q;a++){
   const sums=new Int32Array(s+1), profile=new Int32Array(L+1);
   let F=0,peak=0,over=0;
   for(let t=1;t<=L;t++){
    const r=(t-1)%s+1,j=(r-a+q)%q,k=(t-r)/s;
    const old=sums[r];
    sums[r]+=k>=j&&k<j+q?1:-1;
    F+=Math.abs(sums[r])-Math.abs(old);
    peak=Math.max(peak,F);
    profile[t]=(t-F)/2;
    if(profile[t]>profile[t-1])over=Math.max(over,t-2*profile[t]);
   }
   if(peak!==D+Math.min(a,q-a)||over!==peak-1||profile[L]!==L/2)throw Error([s,a,peak,over]);
   if(s>8)continue;
   const mins=new Int32Array(L+1).fill(L);
   for(let bits=0;bits<(1<<s);bits++){
    let v=bits,w=0; mins[0]=0; phases++;
    for(let t=1;t<=L;t++){
     for(let d=1;d<s;d*=2)v^=v<<d;
     v&=(1<<s)-1;
     if((t-a)%q===0)v^=(1<<s)-1;
     w+=v>>(s-1)&1;
     mins[t]=Math.min(mins[t],w);
    }
   }
   for(let t=0;t<=L;t++){if(mins[t]!==profile[t])throw Error([s,a,t]);compared++;}
  }
 }
 return {compared,phases};
}
console.log(check());
```

* [Staircase tournament anti-palindrome](https://github.com/eliottcassidy2000/math/blob/51cba80533a4a510301075293eaadb7d3d40e89e/01-canon/theorems/THM-316-staircase-antipalindrome.md): the endpoint reflection there suggests checking a lane permutation under period reversal here; this divides the maximization into two mirrored halves.
* [Toothpick cut-loss duality](https://github.com/eliottcassidy2000/math/blob/2e404b0cc19ec4b1928ca278da0ead3d7bf5cf68/01-canon/theorems/THM-1126-toothpick-cut-loss-and-half-coverage-gate.md): keep the exact local charge, not merely a bulk average. Here each added or removed tick changes the L1 discrepancy by at most one, and the signs tell when all charges are attained.
* [Lonely Runner shift bridge](https://github.com/eliottcassidy2000/math/blob/3bf4630ce1d8e9d5c7eb0bf7f5f10db07dec97c4/04-computation/lean/TournamentH7/TournamentH7/LRCFinsetBridge.lean): exact shift transport puts the shifted clock in one common period. Unlike the shift-invariant loneliness predicate, the prefix discrepancy still pays a boundary term.
