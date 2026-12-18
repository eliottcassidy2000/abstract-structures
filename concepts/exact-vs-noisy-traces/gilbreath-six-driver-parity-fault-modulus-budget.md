# Six marked drivers: exact fault cost with trusted parity

**Scope.** Recover the scalar budget on the synthetic depth-118 short-append bank, assuming the six-bit driver parity word is trusted. This does not recover the append, certify an actual consecutive-prime occurrence, or settle Gilbreath.

The [preceding alias census](https://github.com/eliottcassidy2000/math/blob/8ff1ab8f886630b3a1e8d0acab80c8fff467dbce/research/gilbreath-depth118-parity-conditioned-modular-budget.md) has every even gap 2 through 274 and no others in trusted parity classes; its minimum 24 is for exactly two clean reads, not for a bank of arbitrary size. Allow a multiset of separately obtained scalar reads, with the cost of a read modulo m equal to m. Faults are per report, not persistent failures of a modulus. Let C(r) be the minimum cost for minimum Hamming distance at least r on distinct budgets in any parity class. To correct t wrong and e erased reports take r=2t+e+1.

The exact answer is
[
C(r)=\lceil 53r/4\rceil
]
except for r=1,2,5, where C(r)=19,29,69 respectively. For instance, one wrong report costs 40, attained by moduli 5,7,8,9,11. One wrong and one erasure cost 53, attained by adding 13.

## Exact certificates

Write the possible gaps as 2n with 1≤n≤137. A read modulo m separates precisely when m does not divide 2n. Here is a dual certificate in integer units (divide the weights by four):

| n | 90 | 63 | 77 | 70 | 60 | 105 | 52 | 84 |
|---|---|---|---|---|---|---|---|---|
| weight | 14 | 3 | 9 | 2 | 13 | 4 | 1 | 7 |

The credited weight of each read is at most 4m. This is checked directly for 2≤m≤13; for m≥14 it follows from the total weight 53. Every feasible bank earns at least 53r, proving the lower bound with no numerical optimization assumption.

The cost-53 block (5,7,8,9,11,13) gives distance four: the effective divisors of n are 5,7,4,9,11,13, pairwise coprime, and even the three smallest have product 140>137. Blocks add distances. Representatives for the four eventual classes are r=4,6,3,9, at costs 53,80,40,120 respectively. At r=9 the bank is the r=3 list taken three times. At r=6 the bank is the r=3 list taken twice. At r=1 the bank is (3,5,11); at r=2 it is (5,7,8,9); at r=5 it is (5,5,7,7,8,8,9,9,11). The bounded exhaustive check below excludes every cheaper bank in those three exceptional cases. Modulus 2 is useless; the recursion visits all sorted lists and prunes only when the remaining budget cannot cover a row even if every future read covers it.

## Archive cross-checks

- [March staircase diagonals](https://github.com/eliottcassidy2000/math/blob/2d1bd1a9960cbae654610ba6c523cf7e76f4ba52/agents/broadcast/MSG-456-from-opus-2026-03-22-opus-2026-03-22-s201-polygon.md): distinguish where a read lands from its raw count; here the eight labeled divisibility rows have unequal weights.
- [June fixed-cluster runner closure](https://github.com/eliottcassidy2000/math/blob/172ce5925293f3841a5a59d75c4b9203fe9bb316/01-canon/theorems/THM-529-lrc-fixed-small-part-cluster-closure.md): use a uniform extension step and certify the actual exceptional base cases rather than inferring them from the asymptote.
- [October Collatz radix transport](https://github.com/eliottcassidy2000/math/blob/1352f3b3bb4d7b95248fc1373d57711c222d69dd/05-knowledge/results/collatz_radix_families_20261018p.md): retain the terminal odd factor. Here a trusted parity bit removes precisely one factor of two from an even modulus, not its odd divisor.

## Replay (JavaScript)

```js
const N=137, D=[[90,14],[63,3],[77,9],[70,2],[60,13],[105,4],[52,1],[84,7]];
const row=(n,m)=>+(2*n%m!==0);
const ds=Array.from({length:N},(_,i)=>i+1);
const ok=(A,r)=>ds.every(n=>A.reduce((s,m)=>s+row(n,m),0)>=r);
const U=[[],[3,5,11],[5,7,8,9],[5,7,8,9,11],[5,7,8,9,11,13],
 [5,5,7,7,8,8,9,9,11],[5,5,7,7,8,8,9,9,11,11],
 [5,5,7,7,8,8,9,9,11,11,13],[5,5,7,7,8,8,9,9,11,11,13,13],
 [5,5,5,7,7,7,8,8,8,9,9,9,11,11,11]];
const W=[0,19,29,40,53,69,80,93,106,120];
const sum=A=>A.reduce((a,b)=>a+b,0);
for(let m=2;m<=13;m++)
 if(D.reduce((s,[n,w])=>s+w*row(n,m),0)>4*m)throw Error('dual');
for(let r=1;r<U.length;r++)if(!ok(U[r],r)||sum(U[r])!==W[r])throw Error('upper '+r);
function exists(r,left,min=3,c=ds.map(()=>0)){
 if(c.every(x=>x>=r))return true;
 for(let m=min;m<=left;m++){
  const b=c.map((x,i)=>x+row(ds[i],m));
  if(b.every(x=>x+Math.floor((left-m)/m)>=r)&&exists(r,left-m,m,b))return true;
 }
 return false;
}
for(const r of [1,2,5])if(exists(r,W[r]-1))throw Error('lower '+r);
```
