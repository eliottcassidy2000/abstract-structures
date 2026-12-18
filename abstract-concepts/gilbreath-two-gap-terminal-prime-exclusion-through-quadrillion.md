# The deepest two-long-gap cones are excluded from actual prime blocks through 10^15

The [admissible-wheel proof](https://github.com/eliottcassidy2000/abstract-structures/blob/8adfd61b83dc54e264cd5baee07f0570217391ce/abstract-concepts/gilbreath-two-long-gaps-and-unbounded-separated-gap-cutoffs.md) allows at most two ordinary gaps exceeding 8 and gives sharp admissible binary depths 24,26,27 at caps 10,12,14. Imposing actual primality, I get **19,23,23** as upper bounds for blocks whose primes are ≤10^15. These are verified upper bounds, not claimed sharp. The arithmetic filters are applied only to hot words from the proved exhaustive cone enumerator, not to every integer or every prime to that height.

| Ordinary cap | Excluded hot width | Hot word/start classes mod 15015 | Translations through the 37 wheel | Through the 127 wheel |
|---:|---:|---:|---:|---:|
| 10 | 20 | 18 | 301613077 | 389780 |
| 12 | 24 | 20 | 42923117 | 13809 |
| 14 | 24 | 60 | 113280632 | 35327 |

For each remaining translation at least one required prime has a base-two strong compositeness witness. This last test is used only to **disprove** primality. No assertion about the sufficiency of base two for proving primality is used. For starts ≤127 the short range is checked by trial division because equality to a wheel prime must not veto a required site. Those starts have no hot width above nine in the class under consideration. Once a width is excluded, all greater widths within the prime interval are excluded by the hot-parent implication.

## The extremal admissible words fail an even simpler terminal test

For the *last* potentially hot admissible widths 24,26,27, the largest least prime divisor needed to dispatch any translated word above the 127 wheel is respectively 659,421,433. For starts larger than those prime cutoffs, this is literally a sieve-only exclusion. The smaller starts can be checked directly. Thus the longest admissible tapes fail by a small, specific missing arithmetic condition, rather than by an unobserved violation of a spacing hypothesis. For the three terminal banks the counts through the 37 wheel are 2,474,145 / 10,086,028 / 11,168,975, and through 127 they are 607 / 1,587 / 1,064.

## Replay

Use the linked hot-word generator, making it return the row `[...G.values()]` immediately after constructing the specified width `n` (before replacing `F`). Its rows are `[starting residue mod 15015, ending residue, exception tally, half-gap array]`. Feed that row to the code below. To check the terminal sieve-only table, use terminal widths 24,26,27 and replace the compositeness witness call with trial divisibility through 659, retaining the least proper divisor per word. All offsets are physical offsets; the even step is restored before reducing modulo primes.

```js
function exclusion(rows,X=10**15){
  const lift=[17,19,23,29,31,37];
  const check=[41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127];
  let count1=0,count2=0,count3=0;
  function survives2(x){
    const N=BigInt(x);
    let d=N-1n,k=0;while(!(d&1n)){d>>=1n;k++;}
    let a=2n,y=1n;
    for(;d;d>>=1n,a=(a*a)%N)if(d&1n)y=y*a%N;
    if(y===1n||y===N-1n)return true;
    for(let j=1;j<k;j++){y=y*y%N;if(y===N-1n)return true;}
    return false;
  }
  for(const [s,end,e,word] of rows){
    const O=[0];for(const h of word)O.push(O.at(-1)+2*h);
    const R=p=>{
      const a=new Uint8Array(p).fill(1);
      for(const v of O)a[(p-v%p)%p]=0;
      return a;
    };
    let B=30030,V=[s%2?s:s+15015];
    for(const p of lift){
      const W=[],good=R(p);
      for(const r of V)for(let k=0;k<p;k++){
        const v=r+k*B;if(good[v%p])W.push(v);
      }
      V=W;B*=p;
    }
    const masks=check.map(R);
    for(const v of V)for(let x=v;x<=X;x+=B){
      if(x<=127)continue;
      count1++;
      if(masks.some((g,i)=>!g[x%check[i]]))continue;
      count2++;
      if(O.every(y=>survives2(x+y)))count3++;
    }
  }
  return [count1,count2,count3];
}
```

The modulus after lifting is 7,420,738,134,810. All translated integers and offsets are below 2^53 at this horizon; modular exponentiation uses exact integers. The small-start exception can be checked by listing the consecutive primes through 600 and replaying windows of 20 or 24 half-gaps whose starts are at most 127. This excludes the marked bounded-gap case only and does not prove the unrestricted Gilbreath conjecture.

## Why a fixed wheel cannot remove the last templates globally

Conditionally on the prime k-tuples conjecture in its linear-forms version, every admissible template in the last hot bank is realized by infinitely many blocks of **consecutive** primes. For each unmarked odd offset between its endpoints choose a distinct guard prime larger than the span, and impose via CRT that the omitted number is divisible by that guard. At a guard prime no required offset vanishes, since all differences of offsets are smaller than the guard. At a prime not dividing the common progression modulus, the tail parameter still ranges over all residues, so the original admissibility is unchanged. Add the starting parity to the progression. The required linear forms are admissible, and sufficiently large simultaneous prime values leave all guarded positions composite. Thus, conditional on prime k-tuples, the all-height admissible cutoffs 24,26,27 are sharp for genuine primes despite the smaller verified depths at this finite height. This is a conditional transfer and does not claim the templates have occurred.
