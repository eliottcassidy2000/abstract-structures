# The exact cost of fault-tolerant modular reads of the giant's loss

The [parity-conditioned alias census](https://github.com/eliottcassidy2000/math/blob/8ff1ab8f886630b3a1e8d0acab80c8fff467dbce/research/gilbreath-depth118-parity-conditioned-modular-budget.md) gave all even differences through 200 (four marks) or 274 (six marks) and a sharp LCM condition for a fixed bank. Here we price that condition, including one lie plus one erasure. The trusted parity word stays fixed. Each read returns the whole residue modulo a named modulus, and cost is the sum of the moduli, not the physical bit count.

Write T=100 or 137 and r=2t+e for t wrong reports and e flagged erasures. Divide every candidate difference by 2. A bank is valid iff every subbank remaining after removing r read instances has LCM of the effective moduli m/gcd(m,2) strictly greater than T. No smaller subset test is substituted. The complete difference spectrum makes both sides of this criterion exact, not just a sufficient bound.

| r | Four marks, distinct | Six marks, distinct | Four marks, repeats allowed | Six marks, repeats allowed |
|---:|---:|---:|---:|---:|
| 1 | 26 | 29 | 26 | 29 |
| 2 | 39 | 40 | 39 | 40 |
| 3 | 53 | 53 | 52 | 53 |
| 4 | 70 | 70 | 65 | 69 |

For one lie the unique minimum-sum distinct banks are (3,5,7,11,13) and (5,7,8,9,11) respectively. For one lie plus one erasure the common distinct optimum is (5,7,8,9,11,13); in the four-mark case two separately faulted reads at each of 3,5,7,11 save one unit of modulus sum. At r=4 the shared distinct optimum is (5,7,8,9,11,13,17). Repeating a modulus is not assumed to repeat the fault itself; repeated columns here are separate read instances with a total fault budget. No adaptive lower bound or reconstruction of the actual sites is claimed.

The finite proof is an exact exhaustive search over sorted modulus lists. Modulus two is redundant (its value follows from the trusted parity), hence it cannot occur in a minimum. A known robust bank of cost 70 bounds every optimum above by 70. Iterate every sorted list of sum at most that, stopping extensions of any already valid bank since the costs are positive. For a fixed list, explicitly test whether any retained sublist of the required size has LCM at most T; once a running LCM is above T, extending it cannot produce a small one. Thus this verifies both the constructions and the lower bounds without an unbounded modulus search.

```js
function gcd(a,b){return b?gcd(b,a%b):a}
function solve(T,r,cap,repeat=false){
 let best=cap,out=[],seen=0;
 // r is twice the number of lies plus the erasures.
 function valid(B){
  const m=B.length;if(m<=r)return false;
  const L=B.map(q=>q/gcd(q,2));
  function small(i,k,x){if(x>T)return false;if(!k)return true;
   for(let j=i;j+k<=m;j++)if(small(j+1,k-1,x/gcd(x,L[j])*L[j]))return true;
   return false;
  }
  return !small(0,m-r,1);
 }
 function walk(B,lo,sum){
  if(B.length>r){seen++;if(valid(B)){if(sum<best){best=sum;out=[]}out.push(B.slice());return}}
  for(let q=lo;sum+q<=best;q++){B.push(q);walk(B,repeat?q:q+1,sum+q);B.pop();}
 }
 walk([],3,0);return {T,r,best,out,seen};
}
for(const T of [100,137])for(const r of [1,2,3,4])
 console.log(T,r,solve(T,r,70),solve(T,r,70,true));
```
