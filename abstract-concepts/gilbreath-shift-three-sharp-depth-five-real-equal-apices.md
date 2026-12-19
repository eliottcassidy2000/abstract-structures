# Moving three prime indices: exact first-hit depth five and a real equal-height pair

Start with the [adjacent first-hit wheel](https://github.com/eliottcassidy2000/abstract-structures/blob/9cd89fa592b8df9bcf2288a4c5e35022653ff0fb/abstract-concepts/gilbreath-translated-first-hit-21-and-minimal-interloper-wheel.md), the [two-exception hereditary frontier](https://github.com/eliottcassidy2000/abstract-structures/blob/8adfd61b83dc54e264cd5baee07f0570217391ce/abstract-concepts/gilbreath-two-long-gaps-and-unbounded-separated-gap-cutoffs.md), the [minimum-span depth-3,4,5 witnesses](https://github.com/eliottcassidy2000/math/blob/038e1f86f47d89ae0bca5a42d72862a1fe308ec7/research/gilbreath-shift-three-first-hot-minimum-real-prime-spans.md), and the [local shift-three motif](https://github.com/eliottcassidy2000/math/blob/73350767dfaf12d9236384474153aa44e9f59553/research/riemann-gilbreath-shift-three-first-hot-motif-and-depth-holes.md).

Consider two overlapping half-gap windows whose starts are separated by **three prime indices**. Place the gap cap and the budget of at most two gaps above 8 on their union. A column is hot at height >=2. Two clocks are useful: the first hot **positive** depth, ignoring the initial half-gaps, and the first hot depth **including zero**.

| Ordinary gap cap | Possible simultaneous first positive depths | Possible if heights must also agree | Possible simultaneous first strictly positive depths when row zero is included |
|---|---|---|---|
| 10 | 1,2,3,5 | 1,2,3 | 1 |
| 12 | 1,2,3,5 | 1,2,3 | 1 |
| 14 | 1,2,3,5 | 1,2,3,5 | 1 |

This is an exact **admissible** census at all depths. Direct inspection of starts 3 through 31 adds no exceptions to the upper bounds for actual primes. For the rightmost column of the table, actual consecutive primes 4241,4243,4253,4259,4261,4271 supply the word (1,5,3,1,5): they start at 1 on both tracked columns and both hit 4 at depth 1. For the middle column at caps 10 and 12, the previously certified span-42 depth-3 block has both heights 3. For the first column at every cap, the previously certified span-52 depth-5 block attains depth five.

## Equal height at depth five is attained on actual primes at cap 14

The unique admissible word achieving it is
```
2 3 1 5 4 3 3 2 7
```
The positive-depth histories are `1 1 1 0 2` and `1 0 1 1 2`. Its span of 60 is forced by uniqueness. The start **39,467,229,817** is an actual consecutive-prime realization. Required offsets: 0, 4, 10, 12, 22, 30, 36, 42, 46, 60. Least proper divisors for odd interlopers, as offset:divisor:
```
2:3 6:7 8:3 14:3 16:151 18:5 20:3 24:13 26:3 28:5 32:3 34:7 38:3 40:11 44:3 48:5 50:3 52:17 54:3169 56:3 58:5
```
The same start residue modulo twice the product of the distinct displayed divisors forces compositeness of every interloper for sufficiently large starts, without asserting primality throughout that progression. To replay the actual example, try all odd divisors through the integer square root of each marked value and verify that each displayed interloper divisor is proper. The start is a witness, not a claimed smallest start.

## Completeness replay

Use the linked two-exception frontier on modulus 15015. For each hot width-(d+1) word `[s,e,k,a]` in its frontier `G`, reject unless its left column has been binary at depths 1 through d−1. Then append three half-gaps, staying within the cap, the two-exception budget, and the units of the wheel. Reject an extension whose union exhausts residues at any additional prime p in 17,19,23,29,31. The width bounds give at most 31 sites, so no higher prime can be exhausted. Test the right column (the suffix starting at index 3) by the same difference rule, then optionally compare the two apices and/or test both initial half-gaps. The left word must come from a hot frontier, so an empty frontier excludes all greater depths, even if a condition temporarily has no survivors.

The following insert, called for each nonempty frontier `G` at width n≥2, supplies the whole table. Use `solve(C,2,1)` for C=5,6,7 and let d=n−1. Counts are left-start residues modulo 15015, not counts of actual primes. The depth-five equal bank for C=7 has ten residues and only the word displayed above.
```js
function late(a){
  a=a.slice();
  for(let j=a.length-1;j>0;j--){
    if(j<a.length-1 && a[0]>1)return 0;
    for(let i=0;i<j;i++)a[i]=Math.abs(a[i]-a[i+1]);
  }
  return a[0];
}
for(const [s,e,k,a] of G.values()){
  const L=late(a);
  if(L<2)continue;
  function add(r,k,w,j){
    if(j<3){
      for(let h=1;h<=C;h++){
        const t=(r+2*h)%W,ell=k+ +(h>4);
        if(ell<=2 && unit[t])add(t,ell,[...w,h],j+1);
      }
      return;
    }
    for(const p of large)if(w.length+1>=p){
      let x=0,mask=1n;
      for(const h of w){x=(x+h)%p;mask|=1n<<BigInt(x);}
      if(mask===(1n<<BigInt(p))-1n)return;
    }
    const R=late(w.slice(3));
    if(R>=2)console.log(n-1,s,w,L,R,L===R,w[0]<=1&&w[3]<=1);
  }
  add(e,k,a,0);
}
```
For the small starts, form their consecutive-prime half-gaps until the first cap or budget violation. With cap 14, these starting windows have at most 40 gaps, terminate before 500, and none has a coincident positive first hit. This extension sharpens an interior obstruction only; it does not prove the prime-2 wall.
