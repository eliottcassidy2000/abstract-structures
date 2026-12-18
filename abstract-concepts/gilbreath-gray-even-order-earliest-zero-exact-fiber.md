# Exactly 2^(r/2) Gray addresses hit the earliest zero for even r

Take the dyadic balanced collar
```
(2,4,...,H, x, 2H−x, H,...,4,2),  H=2^r,  0<x<2H odd.
```
For positive **even** r, the [Lucas lower bound](https://github.com/eliottcassidy2000/abstract-structures/blob/d78706798f643220deaf8b48069f4ceafb9c053c/abstract-concepts/gilbreath-dyadic-collar-first-zero-lucas-lock.md) forbids a leading zero before depth r+1. Exactly 2^(r/2) of the 2^r addresses attain depth r+1, on both edges. The attaining addresses are x=H±w with w in the set W_r defined by
```
W_2 = {1},
W_r = { 2^(r−2) ± u : u in W_(r−2) }  (even r≥4).
```
This is a wheel-model theorem, invariant under common scaling, and not a consecutive-prime assertion.

## Two-fold proof

Write v_j for the right diagonal after attaching x to the length-r prefix, and z_j after also attaching 2H−x. The leading value at depth r+1 of the complete width-2r+2 tape depends only on these first r+2 entries and is exactly z_(r+1). The unextended prefix supplies powers of two along its right edge because each difference of neighbors 2^i and 2^(i+1) equals 2^i. Thus v_1=w, z_1=2w, v_2=|w−H/2|, z_2=w. At state j≥2 let h=2^(r−j). Until h reaches 1 the update is
```
(v,z,h) -> (|v−h|, |z−v|, h/2).
```
Always v is odd, with 0<v<2h. The terminal test at h=1 is |z−v|=0, and v=1 there.

Call a state good-form if z=2h−v, and bad-form if z=2h+v. At j=2 these alternatives correspond to w<H/2 and w>H/2 respectively. Bad-form is excluded forever for the prescribed terminal test: at h≥2 its next z is 2h, and the sum of all subsequently subtracted v values, including the final 1, is strictly less than 2h. This follows from v_next<h, v_after<h/2, and so on down to a last value below 2. The absolute values cannot avert this lower bound because |s−v|≥s−v. For h=1, bad-form directly gives z=3 rather than 1.

For a good-form state at h≥4 the first update gives v'=|v−h| and z'=2v'. The next update gives v''=|v'−h/2| and z''=v'. This is good-form at scale h/4 iff v'<h/2, and otherwise bad-form; equality is impossible since v' is odd. When the form survives, the reduced instance has w'=v'=|h−w|, with 0<w'<h/2 and r decreased by two. At h=1 good-form gives z=v=1. This proves the base r=2 and recurrence W_r=h±W_(r−2) with h=H/4. A reflected address replaces x by 2H−x and leaves the entire first unsigned row unchanged, so both edges give the same count. The two translations are disjoint, each stage doubles |W_r|, and both raw addresses H±w are distinct.

## Exact replay
```js
function first(r,x){
 const H=2**r, L=Array.from({length:r},(_,j)=>2**(j+1));
 let a=[...L,x,2*H-x,...L.reverse()],d=0;
 while(a[0]){a=a.slice(1).map((v,i)=>Math.abs(v-a[i]));d++;}
 return d;
}
let W=[1];
for(let r=2;r<=14;r+=2){
 const H=2**r, want=new Set(W.flatMap(w=>[H-w,H+w]));let count=0;
 for(let x=1;x<2*H;x+=2){
  const f=first(r,x);
  if(f<r+1||(f===r+1)!==want.has(x))throw Error([r,x,f]);
  if(f===r+1)count++;
 }
 if(count!==2**(r/2))throw Error(r);
 W=W.flatMap(w=>[H-w,H+w]);  // new h equals the previous H
}
```

Historical inputs: [curried tournament extensions](https://github.com/eliottcassidy2000/math/blob/9fef90553e5c648af46adb87480d226adc2f9b4b/05-knowledge/results/toothpick_grammar_creators_20261116/GRAMMAR.md) distinguish operations closed on a compressed state from those that need pair-path statistics; our two-fold map closes only on the surviving form. [Hermite–Biehler first-gap cores](https://github.com/eliottcassidy2000/math/blob/83e1c6493d6239d3057ff313492490d0cfc11258/01-canon/theorems/THM-2994-first-gap-hurwitz-hermite-biehler-prefix.md) split a polynomial into even and odd pieces to test zero location; here even order permits a two-step reduction, and the odd-order problem must be analyzed separately. The [cyclotomic Dedekind recursion](https://github.com/eliottcassidy2000/math/blob/dba7414451e33fb77a9aa922bd63b4148b547964/07-reflections/the-LRC-margin-is-a-finite-reciprocity-computation-O-log-Dedekind-descent-at-infeasible-large-lcm-bases-opus-20260630.md) replaces a residue scan with an exact decreasing recursion for one family, without settling the general extremal problem. Here the same proof discipline separates the exact even-width earliest-hit count from all later hits or prime realizations.
