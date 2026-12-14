# Exact zero-augmentation recognition on the Klein four-clock

On the cyclic four-clock there are long zero-augmentation false lifts that survive modulo 4. The same stopping digit holds on the Klein four-clock, but by a different mechanism: its three marked Walsh views directly give an all-output-digit budget.

Let G=C2^t, R=Z2[G], sigma(g)=g², and fix zero-augmentation residue. Suppose sigma(U)=U² mod 2^r. Then sigma(U)=aug(U)·1 and aug(U)≡0 mod 2^r. Hence for every real character χ of G, U(χ) is divisible by 2^ceil(r/2). Fourier inversion divides by 2^t, proving that r≥2(e+t−1)+1 suffices for divisibility by 2^e in general. The following sharper results apply at t=2 and t=3:

**On G=C2² the exact stopping exponent is 2e+1.** The seed case e=1 uses four group elements, the same address square as the marked four-vertex tournament's two independent duad choices. These are four comparison states, not four interchangeable XOR outputs.

*Proof.* At r=2e+1, inversion already gives U divisible by 2^(e−1). Divide by that factor, calling the quotient V. Then V²≡0 mod 8 and aug(V)≡0 mod 8. Evaluating at every character, V(χ) is divisible by 4. For every nontrivial χ the two coset sums across its kernel are therefore even, by taking half the sum/difference of aug(V) and V(χ). Thus the binary coefficient vector of V is constant: each pair of group elements forms one of those cosets. If it is all ones, the identity coefficient of V², a sum of four odd squares, is 4 mod 8. Contradiction. Hence V is even. Sharpness: writing S=sum_g g, take U=2^(e−1)(S−4·1). Its augmentation is exactly zero and U²=2^(2e)(4·1−S), but it is not divisible by 2^e.

The point of keeping all three Klein views is that a single coarsening cannot identify the residue as constant. Keeping the identity diagonal then distinguishes the all-ones state from zero. This is the noncyclic counterpart to the [cyclic seam precision](https://github.com/eliottcassidy2000/math/blob/75d5e442923e9cb8bee3cff3fe97f1fec8a13d88/research/rule90_binary_clock_zero_branch_three_halves_upper_bound_20261214.md), not a prime-wall or global descent theorem. The same four-rail chart is the first [rational common-clock denominator](https://github.com/eliottcassidy2000/math/blob/9620011f09cc2597912709d09fa9ab8b4c086c8a/research/rule90_common_rational_abelian_frobenius_phase_forest_denominators_20261214.md) case; the present result concerns finite integral recognition instead.

## The eight-slot cube

**On G=C2³ the exact stopping exponent is 2e+2.** It suffices to do e=1: induction using precision 2(e−1)+2 gives divisibility by 2^(e−1); after dividing, the square vanishes mod 16 and the augmentation still vanishes mod 16. The sharp example U=2^(e−1)(S−8·1) passes 2e+1 digits.

At e=1, quotient by each order-two subgroup. Each four-clock quotient is even by the preceding theorem, so the two coefficients in each coset have the same parity. Either all eight coefficients are even or all are odd. In the second case write U=S+2V. Since aug(V)≡4 mod 8, the equation U²≡0 mod 16 becomes V²≡2S mod 4. The identity coefficient says the odd support of V has size 2 or 6. But in either case the vector of nonidentity pair parities is supported on just one translation: a 2-set has one unordered pair, and replacing a set by its complement changes the pair count at any nonidentity translation by 4−|support|, which is even. The equation V²≡2S mod 4 would make all seven pair parities odd. Contradiction.

This is the same named pair-convolution read as [the first lifting digit](https://github.com/eliottcassidy2000/abstract-structures/blob/3235724a496a7484938e7fb405fa421f038d39f5/cards/marked-ray-escape/rule90-general-binary-seed-first-two-lifts.md), but now it is forced by gluing all Klein quotients; a single eight-slot cyclic quotient has a substantially later stopping digit. The quotient structure of the clock (which quotient views exist), not just the number of states, determines this budget.

```js
for(const t of [2,3]){
 const n=1<<t; let valid=0;
 for(let m=0;m<1<<n;m++){
  const a=Array.from({length:n},(_,i)=>m>>i&1);
  if(a.reduce((s,x)=>s+x,0)%4!==2)continue;
  const counts=a.slice(1).map((_,j)=>a.reduce((s,x,i)=>s+x*a[i^(j+1)],0)/2);
  if(t===3 && counts.filter(x=>x%2).length!==1)throw Error("pair direction");
  valid++;
 }
 console.log({t, valid});
}
```
