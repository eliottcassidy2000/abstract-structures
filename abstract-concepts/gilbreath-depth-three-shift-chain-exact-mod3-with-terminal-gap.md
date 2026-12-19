# The exact mod-3 cap on depth-three shift-three first-hit chains

For positive half-gaps and integer cold threshold B>=1, consider marks three columns apart, each cold at rows zero, one and two and first hot at row three. Impose only the necessary prime condition that a single translation of the entire tape, **including the last mark's following prime**, avoids 0 mod 3. The exact maximum number of marks is **floor((2B+1)/3)**. This is an upper bound on actual consecutive-prime windows above 3. Sharpness here is only for the mod-3 wheel, not for the full set of prime obstructions.

## Why the terminal gap strengthens the wheel

The [integer first-hit seam](https://github.com/eliottcassidy2000/math/blob/edd6dd4d49640dea23268bc85de8de4fb875a095/research/gilbreath-shift-three-threshold-chain-sharp.md) shows successive marked heights a>d; a unit decrease forces (a,a+B,a+2B,a-1). A unit decrease is called tight. Work in half-gap coordinates since 2 is invertible mod 3. The sum of the first three gaps of a tight seam is 0 mod 3. Hence two consecutive tight seams have the same starting residue. The first half-gaps at their starts and at the following mark are a,a-1,a-2. Measured from the repeated starting residue, the primes just after these three gaps therefore exhaust mod 3. In other words **no two tight seams can be consecutive, for any B**. The last following prime is already part of the original gap row, even if no further seam is recorded. This extends the [earlier internal-prime wheel argument](https://github.com/eliottcassidy2000/math/blob/0a3bcd120ea2f187332071e15aec7312462c785f/research/gilbreath-shift-three-prime-wheel-improves-chain-bound.md).

For k seams the total drop is consequently at least k+floor(k/2), and it is at most B-1 because gaps are positive. This gives k+1<=floor((2B+1)/3) except possibly B=3m+2, k=2m+1. That case requires starting at a=B and alternating tight and double drops, beginning and ending tight. But the first tight seam then gives residues 0, a, and a-1 relative to its start: the last is visible immediately after the following marked gap, since the tight seam returns to its starting residue. For a=B=2 mod 3 these exhaust the wheel. This rules out the exception.

## Construction attaining the bound on the 3-wheel

For B divisible by 3, start at a=B and use starting half-gap residue 2. Alternate tight drops at a=0 mod 3 and double drops at a=2 mod 3, stopping at a=2. Otherwise start at the largest a=1 mod 3 not exceeding B and use starting half-gap residue 1. Alternate tight drops at a=1 mod 3 and double drops at a=0 mod 3, stopping at a=1. A tight drop uses triple (a,a+B,a+2B); a double drop uses (a,a+B-1,a+2B-2). With p=B or B-1 respectively, the row-one entries are (p,p,2p+j), where j=1 or 2 is the drop. Row two at the mark is 0, and row three is p+j=B+1. Each triple returns to its starting residue, and the two internal prefixes avoid 0 at the stated start phase, directly modulo 3. Finish at the terminal anchor a by appending (a,3,3,E) for a sufficiently large positive multiple E of 3. This gives an admissible tail and a cold-cold-cold-hot trace at that mark. For B=1 use the single mark on (1,2,3,6) with half-gap start residue 1.

```js
function tape(B){
  let a=B===1?1:B-(B%3===2?1:0);
  const r=B%3?1:2, w=[];
  const stop=B%3?1:2;
  while(a>stop){
    const tight=B%3?a%3===1:a%3===0;
    const p=B- +!tight;
    w.push(a,a+p,a+2*p);a-=tight?1:2;
  }
  w.push(...(B===1?[1,2,3,6]:[a,3,3,3*(B+3)]));
  return [r,w];
}
for(let B=1;B<=1024;B++){
  const [r,w]=tape(B);let x=r;
  for(const h of w){x=(x+h)%3;if(!x||h<1)throw Error('wheel');}
  const D=a=>a.slice(1).map((v,i)=>Math.abs(v-a[i]));
  const u=D(w),v=D(u),z=D(v);
  if(z.length!==3*Math.floor((2*B+1)/3)-2)throw Error('count');
  for(let i=0;i<z.length;i+=3)
    if(w[i]>B||u[i]>B||v[i]>B||z[i]<=B)throw Error('first hit');
}
```

Three archive lenses: the [Sturmian partial-sum walk](https://github.com/eliottcassidy2000/math/blob/401154815921b93818c2e886b81b1b333502f3ee/01-canon/theorems/THM-536-lrc-seven-sector-sturmian-partial-sum-reframe.md) suggests testing the initial and final prefixes of a residue cover, not only the step multiset; the [marked Ferrers split-line cube](https://github.com/eliottcassidy2000/math/blob/7760b5b795ff60d6657f6b7aaf068307ef8d6c2e/research/eight-plane-zeckendorf-ferrers-marked-split-line-cube.md) separates the scalar observation from a named mark, here the last anchor's following prime; the [half-shifted grid](https://github.com/eliottcassidy2000/math/blob/a29feb4ac6e6337f7ad87ccbd93c892b10630fef/01-canon/theorems/THM-4825-the-half-shifted-second-grid-is-a-ring-or-the-order-two-class-over-two-the-two-grids-are-the-class-group-iff-d-is-5-13-or-37.md) motivates keeping the two start phases separate rather than forgetting which residue can persist. None are implications about actual prime realizations or the prime-2 wall.
