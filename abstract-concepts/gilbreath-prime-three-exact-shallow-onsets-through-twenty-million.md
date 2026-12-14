# On the prime-3 tape, common suffixes by depth 64 end at prime 353 in a 20-million scan

Apply the [palindrome-prefix parity equivalence](https://github.com/eliottcassidy2000/math/blob/c480f2300723278ab396c53605ce8c39bfd49e87/research/gilbreath_shallow_parity_handoff_progression_compression_20261214.md) before inspecting any integer triangle. This complements the [whole-prefix spacing bound](https://github.com/eliottcassidy2000/math/blob/cca090bac9d72dac358256609a7e0a156073e872/research/gilbreath_prime_anchored_border_spacing_and_local_periods.md) with a complete finite exclusion for a particular prime range. The tape starts at the actual prime 3, uses half-gaps between successive primes, and counts width in half-gaps and depth starting at zero. Exclude empty suffixes.

Through the terminal prime 19,999,999 there are 1,270,605 half-gaps. At every fixed depth from zero through 64 the largest parity-eligible widths are small. Their union has exactly 67 widths, all at most 69. Direct integer replay agrees for depth 64 on all 67 candidates (not necessarily on their first parity onset). The largest width with actual common integer edge readings beginning by depth 64 is 69, ending at prime 353, with first common onset depth 64. Among the same range of onsets the longest actual common suffix has 11 readings, uniquely at width 41, ending at prime 191, with onset 30.

| Depth bound | Largest parity-eligible width | Largest exact width | End prime of exact width |
|---:|---:|---:|---:|
| 0 | 9 | 2 | 7 |
| 2 | 9 | 9 | 31 |
| 8 | 14 | 14 | 53 |
| 16 | 20 | 20 | 79 |
| 30 | 41 | 41 | 191 |
| 32 | 41 | 41 | 191 |
| 64 | 69 | 69 | 353 |

A depth-r parity row is the adjacent-XOR iterate. The exact condition on its boundaries is a palindrome because the Pascal transform taking a row to its left boundary is invertible over F2, and right boundary equals left boundary of the reversed row. Thus for each r use the KMP failure array of U plus a separator plus its reversal: borders at the end are exactly the palindromic prefixes of U. Every true integer candidate appears at r=64 if larger than 64, or in the union for its earlier nonempty depth otherwise. Integer replays then find the last mismatch directly. Finite only: this does not rule out deeper useful handoffs, give a bound beyond the terminal prime, or settle Gilbreath.

## Reproduction (plain JS)

```js
const X=20000000,R=64,sieve=new Uint8Array(X+1),p=[];
for(let i=2;i<=X;i++)if(!sieve[i]){
 if(i>=3)p.push(i);
 if(i*i<=X)for(let j=i*i;j<=X;j+=i)sieve[j]=1;
}
const u=Uint8Array.from(p.slice(1),(v,i)=>((v-p[i])/2)&1);
const K=new Int32Array(2*u.length+1), B=[];
for(let r=0;r<=R;r++){
 const n=u.length-r, Q=[];
 const val=i=>i<n?u[i]:i===n?2:u[2*n-i];
 for(let i=1,j=0;i<=2*n;i++){
  while(j&&val(j)!==val(i))j=K[j-1];
  if(val(j)===val(i))j++;
  K[i]=j;
 }
 for(let h=K[2*n];h;h=K[h-1])Q.push(r+h);
 B.push(Q.reverse());
 for(let i=0;i<n-1;i++)u[i]^=u[i+1];
}
const candidates=[...new Set(B.flat())].sort((a,b)=>a-b), exact=[];
for(const k of candidates){
 let x=Array.from({length:k},(_,i)=>(p[i+1]-p[i])/2), onset=0;
 for(let d=0;x.length;d++){
  if(x[0]!==x.at(-1))onset=d+1;
  x=x.slice(1).map((v,i)=>Math.abs(v-x[i]));
 }
 if(onset<=R)exact.push([k,onset,p[k]]);
}
console.log(p.at(-1),p.length-1,candidates.length,exact.at(-1),
 exact.reduce((a,b)=>b[0]-b[1]>a[0]-a[1]?b:a,[0,0]));
```
