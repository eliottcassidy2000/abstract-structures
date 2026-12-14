# Exactly where five phases can hide a projective difference

The [five-phase classification](https://github.com/eliottcassidy2000/math/blob/52b50d83ba163c3f7c6ac8aa76b6b85b732e7cd4/research/grassmann_five_phase_semilinear_rigidity_and_exact_six_phase_threshold_20261214.md) reduces the projective-only exception to the fourth-power Frobenius on the projective line over F₁₆. Here is its full orbit census. For any other characteristic, or any other effective exponent on the slope field under that classification, there is no additional projective-only exception.

| Bank size | PGL₂ orbits | Fixed under fourth power | Exchanged pairs |
|---:|---:|---:|---:|
| 0–3 (each) | 1 | 1 | 0 |
| 4 | 3 | 3 | 0 |
| 5 | 4 | 4 | 0 |
| 6 | 8 | 4 | 2 |
| 7 | 10 | 6 | 2 |
| 8 | 11 | 7 | 2 |

Complement gives size s ↔ 17−s. Thus exactly sizes 6 through 11 can move, and every such size has exactly two exchanged pairs of projective classes. For banks contained in this line, extension to a larger field cannot restore projectivity: any projectivity carrying three distinct F₁₆ points to three F₁₆ points is already defined over F₁₆.

## Count by cycle types, not by testing configurations

For permutations g in G=PGL₂(F₁₆), count fixed s-subsets as the coefficient of t^s in the product of (1+t^ℓ) over cycle lengths ℓ. Averaging over G counts projective orbits. Averaging instead over the coset Gφ, where φ is fourth power, counts the G-orbits fixed by φ: on a stable orbit there are |G| pairs (bank,g) with gφ(bank)=bank, by orbit–stabilizer. On a nonstable orbit there are none.

The exact coset cycle census is:
- (2,5,10): 1632 elements.
- (1,1,3,6,6): 1360 elements.
- (1,4,4,4,4): 1020 elements.
- (1,1,1,1,1,2,2,2,2,2,2): 68 elements.

These contribute fixed counts (1,1,1,1,3,4,4,6,7) for sizes 0 through 8. The projective totals are (1,1,1,1,3,4,8,10,11). A direct census of subset orbits independently gives exactly 8160 moved *labeled subsets* at each of sizes 6 through 11, which equals two copies of the PGL₂ group order.

## Replay

```js
function cycleCensus() {
const I=16,Q=17,U=(1<<17)-1;
function mul(a,b){let r=0;while(b){if(b&1)r^=a;a<<=1;if(a&16)a^=19;b>>=1;}return r;}
function pow(a,k){let r=1;for(;k;k>>=1,a=mul(a,a))if(k&1)r=mul(r,a);return r;}
const D=(a,b)=>a===b?0:a===I||b===I?1:a^b;
const V=Array.from({length:Q},(_,i)=>i), T=[];
for(const a of V)for(const b of V)if(a!==b)for(const c of V)if(c!==a&&c!==b){
 T.push(V.map(x=>x===a?I:mul(mul(D(x,b),D(c,a)),pow(mul(D(x,a),D(c,b)),14))));}
const f=V.map(x=>x===I?I:pow(x,4));
function act(m,t){let r=0;while(m){const b=m&-m;m^=b;r|=1<<t[31-Math.clz32(b)];}return r;}
const typ=t=>{let used=new Set(),C=[]; for(const a of V)if(!used.has(a)){let n=0,x=a;do{used.add(x);x=t[x];n++;}while(x!==a);C.push(n);}return C.sort((a,b)=>a-b).join(",")};
const H={};for(let e=0;e<4;e++){H[e]={};for(const t of T){const k=typ(V.map(x=>t[x===I?I:pow(x,2**e)]));H[e][k]=(H[e][k]||0)+1;}}return H;
}
const H=cycleCensus();
function sums(types){
 const values=Array(18).fill(0);
 for(const [str,count] of Object.entries(types)){
   const a=Array(18).fill(0);a[0]=1;
   for(const j of str.split(",").map(Number))
     for(let i=17;i>=j;i--)a[i]+=a[i-j];
   a.forEach((x,i)=>values[i]+=count*x);
 }
 if(values.some(x=>x%4080!==0))throw Error("nonintegral");
 return values.map(x=>x/4080);
}
if(sums(H[0]).slice(0,9).join()!=="1,1,1,1,3,4,8,10,11")throw Error("ordinary");
if(sums(H[2]).slice(0,9).join()!=="1,1,1,1,3,4,4,6,7")throw Error("twisted");
```

## All extension degrees

The [subfield Shintani read](https://github.com/eliottcassidy2000/math/blob/53aeaf1e3e86dd351a49df7badd1a1c0f775fb3a/research/pgl2_frobenius_coset_all_extension_degrees_cycle_read_20261214.md) replaces the coset scan by a return order and a rational-eigenline count over the smaller field. It gives every fixed-power count by a gcd rule, then recovers cycle lengths by Möbius inversion. For fixed extension degree n, pure Frobenius dominates, with a middle-size factor 1/√n. The count concerns stable projective classes; it does not certify a fixed representative or remove a descent obstruction.

**Stable chart extension profile.** For a stable bank with at least three points, retain the norm orders of all stabilizing semilinear lifts. The repair multipliers are precisely the union of multiples of those orders, and the exact chart count is the rational projective group order times the fraction of eligible lifts. The rational chart classes are the stabilizer-conjugacy classes of eligible lifts. [Proof and F₁₆ counts](https://github.com/eliottcassidy2000/math/blob/b3b8853775a092df6d92b3750a7bbfcc06fb3a8f/research/pgl2_frobenius_all_extension_fixed_powers_cross_ratio_20261214.md#stable-classes-versus-descended-charts-exact-counts-in-every-extension).

## Stable projective class versus actual descent

[The nonsplit F₁₆ orbit](https://github.com/eliottcassidy2000/math/blob/3a86186ce559f56d6a2323c78681e3b318c048d0/research/grassmann_F16_frobenius_stable_orbit_nonsplit_descent_20261214.md) has an explicit norm involution and needs F₂₅₆ to acquire an invariant chart; there is one such size-eight class and one complement. [Uniform even-field saturation](https://github.com/eliottcassidy2000/math/blob/f3d93a2a482cad4593faba86db74460cc14e7a45/research/pgl2_even_field_frobenius_descent_obstruction_uniform_and_asymptotic_20261214.md) compares the translated Frobenius count with the actual obstructed classes. The equality graph on site-cycle bits makes extra stabilizers rare, uniformly when at least seven four-cycles are chosen and seven are omitted. Keep these counts separate from the pure-class-leading asymptotic for all stable classes.

## The first sparse charts

[Even two-cycle threshold](https://github.com/eliottcassidy2000/math/blob/07d796a4626b8d7e4647f0676626c9fc030b703c/research/pgl2_even_descent_obstruction_at_two_cycles_and_exact_minimum_size_20261214.md): normalizing the first cycle gives constant quartet cross-ratios, forcing every generic symmetry to preserve the fixed core. Exactly one four-cycle always descends; size-eight witnesses exist in every even field parameter at least four. [Odd two-cycle threshold](https://github.com/eliottcassidy2000/math/blob/77adbdacb73f0df8a201e6efcbc42177123491a8/research/pgl2_odd_quadratic_descent_two_cycle_threshold_and_six_set_gap_20261214.md): use nonharmonic quartets, since a moving opposite pair and both eigenpoints already give a harmonic quartet. The same observer closes the odd sparse coefficients, and the size-six symmetry x↦b/x supplies exact descent.
