# An eight-row ternary certificate for the 49-step Collatz cutoff

This compresses [Fermat's step-five missed-cylinder proof](https://github.com/eliottcassidy2000/math/blob/084b909fa280c9a04777ee3faa002c04f0209dcd/research/fermat-collatz-step-five-missed-ternary-cylinder-sharp-49.md). Work on x=507+512u, u=1 mod 3^14, with x≥27584393904123, and step-five landing Y=2582+1296·3^14 t=(81x+85)/32. Freshness forces the first reverse shortcut even. Write E(z)=2z and O(z)=(2z−1)/3 where legal. Group the inverse into runs E^s O. The length-49 witness and square-root lift are in the linked proof; this note explains why its early inverse blocks are forced.

1. With e even and o odd inverses the output is at least (2^(e+o)/3^o)[Y−((3/2)^o−1)]: divide each negative odd correction by the cumulative multiplier and bound that multiplier below by (2/3)^j at odd step j. For length ≤49 the bracket is greater than 0.9999·81x/32. At length ≤48, e≥17 gives a slope relative to x of at least (81/32)·2^48/3^31>1.15. At length ≤49, e≥18 gives more than 2.30. Thus the respective even budgets are 16 and 17.
2. Under the larger budget, the minimum even counts to reach odd number j=1 through 14 are 2,5,6,7,8,8,9,9,11,12,13,13,14,16. For j≤13 substituting each minimum in the same slope bound gives a factor larger than one. Zero odd inverses cannot help. Thus we must reach the 14th odd inverse.
3. Through that inverse, legality is independent of t, because the coefficient begins with 3^18. A run E^s O is legal iff 2^s z≡2 mod 3 on the intercept z. A multiple of 3 can never reach another odd inverse, and otherwise exactly one parity of s is allowed. Iterating this one rule in the run coordinates produces precisely these eight rows:

| Even used | Run lengths (comma separated) | Intercept after 14 odd moves | Consecutive legal O thereafter, before the lift can intervene |
|---|---|---|---|
| 17 | 4,1,1,1,1,0,1,2,1,1,0,0,3,1 | 1159217 | 3 |
| 16 | 4,1,1,1,1,0,1,2,1,1,0,2,0,1 | 579609 | 0 |
| 17 | 4,1,1,1,1,0,1,2,1,1,0,2,2,0 | 1159219 | 0 |
| 17 | 4,1,1,1,1,2,0,0,1,3,1,1,0,1 | 1159225 | 0 |
| 17 | 4,1,1,1,1,2,0,0,3,0,3,0,1,0 | 1159227 | 0 |
| 17 | 4,1,1,3,0,2,3,0,0,0,2,0,0,1 | 1159241 | 1 |
| 17 | 6,2,1,0,2,1,3,1,0,0,0,1,0,0 | 1159271 | 4 |
| 17 | 12,0,2,0,1,0,0,0,1,0,1,0,0,0 | 1159279 | 0 |

The only 16-even row lands at a multiple of 3, so extra E steps cannot unlock it. Of the seven 17-even rows, only the row beginning 6,2,1,0 reaches odd 18. The other rows cannot add an E and their ratio is still greater than 1 when they stop. Thus the proof fixes the early word before needing any search in the higher ternary digits. The surviving row can only take O thereafter. Once its coefficient first becomes a unit modulo 3, each additional O fixes one new ternary digit. The relative slope with 17 evens and length 48 exceeds 1.15, while at 49 it is about 0.769. Ten extra O after odd 18 therefore select a unique subphase modulo 3^28, precisely the published witness. This excludes one landing in the indicated cylinder, not all Collatz descents.

## Exact run replay

```js
const M=3n**14n;
const seen=Array.from({length:15},()=>Array(18).fill(0)),rows=[];
function walk(z,j,e,r){
 seen[j][e]++;
 if(j===14){rows.push([z,e,r]);return;}
 for(let s=0;e+s<=17;s++,z*=2n){
  if(!j&&!s)continue;
  if(z%3n===2n)walk((2n*z-1n)/3n,j+1,e+s,[...r,s]);
 }
}
walk(2582n,0,0,[]);
if(seen.slice(1).map(x=>x.findIndex(n=>n)).join()!=="2,5,6,7,8,8,9,9,11,12,13,13,14,16"||rows.length!==8)throw Error("runs");
let winners=[];
for(const [z0,e,r] of rows){
 let z=z0,c=1296n*2n**BigInt(e+14),j=14,u=1n,m=M;
 if(e===16){if(z%3n||c%3n)throw Error("16-even branch");continue;}
 while(j<32){
  if(c%3n===0n){if(z%3n!==2n)break;}
  else {
   let d=0n;while((z+c*d)%3n!==2n)d++;
   u+=m*d;m*=3n;z+=c*d;c*=3n;
  }
  z=(2n*z-1n)/3n;c=2n*c/3n;j++;
 }
 if(j===32)winners.push([u,m,z,c,r]);
}
if(winners.length!==1||winners[0].slice(0,4).map(String).join()!=="22181095265005,22876792454961,8733284840243199,9007199254740992")throw Error("terminal");
```
