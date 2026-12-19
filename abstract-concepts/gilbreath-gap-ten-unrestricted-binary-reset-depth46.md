# Raw prime gaps at most ten force a binary row at depth 46

The [gap-eight reset](https://github.com/eliottcassidy2000/math/blob/c9891ccb036e47492f7d8337191ec8f3fbc4fa2c/research/hardy-gilbreath-cap-eight-four-fold-binary-reset.md) gives depth four. For gaps at most ten, the [isolated-ten reset](https://github.com/eliottcassidy2000/abstract-structures/blob/4024c366c630f8f9cd3add0dc72006ed387947ba/abstract-concepts/gilbreath-single-gap-ten-eighteen-fold-binary-reset.md) and [two-ten reset](https://github.com/eliottcassidy2000/math/blob/526f41b68f09fa01a4e28b995b00b871318295f3/research/weil-gilbreath-two-gap-tens-binary-reset-depth-24.md) still impose a sparsity hypothesis.

**Unrestricted cap ten.** In every consecutive prime window starting above 23 with raw prime gaps at most 10, row 31 of the half-gap triangle has heights at most 2, and row 46 is binary. After row 46 the integer update is exactly XOR. No bound is imposed on how many tens occur. The same assertion about rows 31 and 46 also holds, vacuously, for windows starting at an odd prime at most 23: the gap from 113 to 127 is 14, and there are only 29 odd primes through 113, hence at most 28 gaps before it. Modulo 3 already prevents two *adjacent* gaps ten. The cutoff is an upper bound on a bounded prime window; it says nothing about the unrestricted prime-2 wall.

## A small exhaustion of surviving cones, not all top words

A top half-gap word of length m gives one value at depth m−1. It can have value at least 2 only if one of its two length-(m−1) subwords does too: the two child values otherwise both belong to {0,1}. Wheel admissibility is inherited by every subword; the same is true of a minimum gap-ten spacing, when used. Therefore enumerate the 3,125 length-five words once. At each extension take a surviving nonbinary word, prepend or append one half-gap in 1..5, keep a single copy of each resulting word, apply the wheel, and compute the absolute difference of the two certified child apices, replaying an unstored child if necessary. There is no assumption on a sign sheet or on prime randomness.

Use odd primes through 23. For any actual prime starting above 23 none of the marked offsets can hit zero modulo a wheel prime. Because two steps of length ten share the same nonzero step mod 3, their three endpoints would fill all residues. Thus the spacing-two input to the enumeration is *not* an extra restriction. The hot bank peaks at 6,198 words (length 22), has 344 height-two words but no higher at length 32, and empties at length 47. All deeper rows inherit the binary range. This differs from the [raw length wheel](https://github.com/eliottcassidy2000/math/blob/4574b9b240e54853202f9d4c60375d576291fa76/research/cauchy-gilbreath-gap-ten-sharp-wheel-spacing.md), which bounds how long the cap can last without inspecting its difference values.

One of the four last height-two words is
```
5123432151545151545154545433243533432123151215
```
It has 46 half-gaps and passes every prime modulus (only primes up to 47 need checking). So the depth-46 reset is sharp *conditional on Dickson*: give each interloper a distinct composite-forcing prime larger than the total span. These constraints do not kill marked slots, and an admissible set of linear forms remains after CRT. No actual depth-45 consecutive-prime witness is asserted.

## Optional spacing ladder

For d below, assume consecutive occurrences of gap ten have indices differing by at least S. The listed depth d resets to binary above the displayed start bound. Every stated cutoff is sharp in the word model with all prime-modulus admissibility (and hence conditionally sharp for actual consecutive windows by the same isolation argument).

| S | last sieve prime | binary reset depth d |
|--:|--:|--:|
| 15 | 7 | 18 |
| 9 | 7 | 19 |
| 8 | 13 | 22 |
| 4 | 11 | 23 |
| 3 | 17 | 28 |
| 2 (automatic) | 23 | 46 |

The spacing-15 bound independently strengthens the [larger-wheel proof of that spacing cutoff](https://github.com/eliottcassidy2000/math/blob/62ff42c0101b8fd88c0d9dac4d8165c4ef3f1a5b/research/littlewood-gilbreath-gap-ten-binary-reset-sharp-spacing.md) to wheel 210. It does not improve the separate [empirical depth-17 result on isolated tens](https://github.com/eliottcassidy2000/math/blob/3cd9a778cac035074f497cf91aab1db35348fb77/research/gilbreath-isolated-gap-ten-depth-seventeen-through-ten-trillion.md).

## Exact replay

```js
function hot(S,max=45,pmax=47,limit=150000){
 const P=[3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71].filter(x=>x<=pmax);
 function ok(t){let j=-S;for(let i=0;i<t.length;i++)if(t[i]==="5"){if(i-j<S)return false;j=i;}const o=[0];for(const x of t)o.push(o.at(-1)+Number(x));for(const p of P)if(p<=o.length&&new Set(o.map(x=>x%p)).size===p)return false;return true;}
 function val(t){let a=[...t].map(Number);for(let n=a.length-1;n;n--)for(let i=0;i<n;i++)a[i]=Math.abs(a[i+1]-a[i]);return a[0];}
 let A=new Map;for(let v=0;v<5**5;v++){let x=v,t="";for(let i=0;i<5;i++){t+=1+x%5;x=Math.floor(x/5);}if(ok(t)){const z=val(t);if(z>=2)A.set(t,z);}}
 const out=[];for(let m=5;m<=max;m++){out.push([m,A.size,[...A].filter(([t,v])=>v>=3).length,A.size<=12?[...A]:null]);if(A.size>limit||!A.size)break;const B=new Map,seen=new Set;for(const s of A.keys())for(const c of "12345")for(const t of [s+c,c+s]){if(seen.has(t))continue;seen.add(t);if(!ok(t))continue;const l=t.slice(0,-1),r=t.slice(1),v=Math.abs((A.get(l)??val(l))-(A.get(r)??val(r)));if(v>=2)B.set(t,v);}A=B;}return out;
}
function testAdmissible(s){
 let a=[0];for(const c of s)a.push(a.at(-1)+Number(c));
 for(let p=3;p<=a.length;p+=2){
  let prime=true;for(let j=2;j*j<=p;j++)if(p%j===0){prime=false;break;}
  if(prime&&new Set(a.map(x=>x%p)).size===p)return false;
 }
 return true;
}
for(const [S,p,d] of [[15,7,18],[9,7,19],[8,13,22],[4,11,23],[3,17,28],[2,23,46]]){
 const a=hot(S,d+1,p,10000), last=a.at(-1),older=a.at(-2);
 if(last[0]!==d+1||last[1]!==0)throw Error("did not reset");
 // The large final bank, if any, is not needed here: repeat with all wheel primes.
 const b=hot(S,d,53,10000).at(-1);
 if(!b[3]?.some(([w,v])=>v>=2&&testAdmissible(w)))throw Error("sharpness");
 if(S===2&&(Math.max(...a.map(x=>x[1]))!==6198||
   a.find(x=>x[0]===32)[2]!==0||a.find(x=>x[0]===31)[2]!==2||
   older[1]!==4))throw Error("cap ten counts");
}
```
