# Gilbreath cap-five sharp templates: a 38-site core and the prime-43 guard threshold

Scope: consecutive odd-prime windows, 40 sites, maximum full gap 10, full named Euler coverage, and half-gap cooling depth 20. This is not an advance on the wall starting at 2. The cooling bound and the original wheel enumeration are [Littlewood's](https://github.com/eliottcassidy2000/math/blob/d008968373ce81a4d590fafae3d7205c0af7b893/research/littlewood-gilbreath-cap-five-prime-euler-sharp-cooling-wheel.md). The new step identifies all sharp templates and exactly prices a small-prime cover of their unmarked sites.

In the linked replay, record `Array.from(A)` whenever the cooling depth is 20. This returns 8 windows out of 3172. Four start at 695969 modulo 9699690 and share the following mandatory offsets:
```
0,2,8,24,30,32,42,50,54,60,68,74,80,84,92,102,110,120,128,138,140,150,152,162,170,180,182,192,200,204,212,218,222,224,228,234,242,252
```
Add one of {14,18} and one of {98,114} independently. The other four start at 9003469 and are reflections, with each offset o sent to 252-o. This accounts for all 8; the reflection changes the start, not the diameter 252. In the first orientation exactly five other candidate offsets survive the wheel: 44,72,108,158,240. Therefore for any one template there are exactly seven unmarked survivor sites to guard. Primes smaller than 23 have already been used, and every unmarked odd offset in the window outside these seven has a fixed wheel divisor (even offsets here are measured from the odd start; offsets of odd parity are even integers).

## Minimum largest prime for a fixed cover

For a desired offset set A and uncovered candidate set X, at a new prime p enumerate start classes r with no element of r+A equal to 0. Each such r kills the subset of X equal to -r modulo p. Combine masks by OR, allowing at most one phase per prime. Distinct primes' choices are independent by CRT. The four forward boards, in selector order (14,98), (14,114), (18,98), (18,114), have maximal coverage through prime 41 equal to 5,5,6,6 of the required seven sites; their least maximal guard primes are respectively 47,47,43,43. Reflection gives the same coverage. This is about covering *all* off-board sites by bounded prime divisors, not about actual consecutivity forcing the same divisors.

For template (18,98), these five start conditions beyond the base wheel suffice:

| Prime | Start residue | Offsets killed |
|---|---:|---|
| 29 | 15 | 14,72 |
| 31 | 18 | 44 |
| 37 | 34 | 114 |
| 41 | 6 | 158,240 |
| 43 | 21 | 108 |

CRT gives start 73584264258779 modulo 568815710072610. The listed forms remain admissible: all fixed primes divide no marked form; at other primes <=40 the verified phase sets are nonempty; primes >40 with invertible step cannot be exhausted by the 40 forms. Under the prime-tuples conjecture this one progression realizes arbitrarily large sharp *consecutive* windows without inserting individual large blockers. It does not show that the first or any tested start works.

### Phase-cover replay, after the source wheel run
```js
const core = [0,2,8,24,30,32,42,50,54,60,68,74,80,84,92,102,110,120,128,138,140,150,152,162,170,180,182,192,200,204,212,218,222,224,228,234,242,252];
for (const x of [14,18]) for (const y of [98,114]) {
  const A = [...core,x,y];
  const X = [44,72,108,158,240,32-x,212-y];
  let bank = new Set([0]);
  for (const p of [23,29,31,37,41,43,47]) {
    const next = new Set(bank);
    for (let r=0;r<p;r++) if (A.every(a=>(r+a)%p)) {
      const mask = X.reduce((m,a,j)=>m|(((r+a)%p===0?1:0)<<j),0);
      for (const b of bank) next.add(b|mask);
    }
    bank=next;
    if (p===41 || p===43 || p===47)
      console.log(x,y,p,Math.max(...Array.from(bank,b=>b.toString(2).replace(/0/g,"").length)));
  }
}
```

Historical lenses, not deductions about primes: [Paley five-cycle triple incidences](https://github.com/eliottcassidy2000/math/blob/f6a17c8a84854159bb95d0abd6f0f9685cbcdc81/05-knowledge/results/five_cycle_3design_s24e.out) show why aggregate coverage may hide two marked local choices. [Frobenius orbit-product bookkeeping](https://github.com/eliottcassidy2000/math/blob/5f9adec5cf98cb6e490bbfedb753c534c7c11a00/04-paper/gmc2-nc2.tex) suggests quotienting by reflection only after retaining the starting phase. [Collatz dense-census calibration](https://github.com/eliottcassidy2000/math/blob/fe0cea0d3cc441dee8caeb34464030d091f3f20b/00-navigation/OPEN-QUESTIONS.md#update-2026-10-16-opus-2026-10-16-s38-both-threads-audited-mistake-622623-collatz-explicit-formula-on-a-dense-census-six-colour-cubic-carrier) distinguishes an exact local certificate from actual occurrence at new heights.
