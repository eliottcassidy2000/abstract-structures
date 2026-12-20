# An interior Gilbreath edit: fixed gaps versus fixed diagonal

The [fixed-sum edit radius](https://github.com/eliottcassidy2000/abstract-structures/blob/86e8b89188974c51e0286941a6697042ec7536ac/concepts/local-update-global-read/gilbreath-fixed-sum-parity-hole-edit-radius.md) is a statement about allowable driver vectors. [The short fixed-gap wheel veto](https://github.com/eliottcassidy2000/abstract-structures/blob/d81e16593daa7b77c232bc6356afded75c1b5198/abstract-concepts/gilbreath-right-driver-last-gap-fixed-wheel-veto.md) instead asks whether the edit lifts to primes. Here is an exact separation of two possible marks.

Take the consecutive prime prefix starting at 3 and ending at 1181 and its right diagonal d in half-gap units (d_0 is the most recent gap). Move two units from d_16=2 to d_190=1, with indices starting at zero. The full edited vector preserves its first 16 entries, last entry, sum and every parity bit, but the true next half-gap x=3 ends at folded height 2 instead of 1. It would give leading apex 3 instead of 1 in a hypothetical edited fold. No claim that the full edited direction is realizable by a prime prefix is made.

To realize just its first 17 entries, the literal last 16 gaps and the last 16 labeled diagonal entries are different constraints:

* Keep the literal last 16 gaps ending at 1181. Their earliest endpoint is 1061. Reversing the absolute differences from the edited depth-16 output 0 gives precisely three positive possible old half-gaps: 17,25,27. The resulting earlier labels are 1027=13·79, 1011=3·337 and 1007=19·53. No prime-only extension is possible, even with arbitrarily many skips.
* Instead keep the first 16 labeled diagonal entries, and impose the edited depth-16 value 0. Prime-only histories exist. The minimum number of skipped primes is exactly two, with five descending histories at this budget, all ending at 1039. One is 1181, 1171, 1163, 1153, 1151, 1129, 1123, 1117, 1109, 1103, 1097, 1093, 1091, 1087, 1069, 1063, 1049, 1039. This realizes the marked short prefix of the edited driver only, not the relocated mass near depth 190.

For the first test, the old reversed word has right diagonal (1,2,4,3,2,1,4,4,1,1,3,0,1,0,0,0). Pull any target y backward through a driver a by retaining a+y and, if nonnegative, a-y. For the second test, index the actual primes ending at 1181 by decreasing rank, and extend a chosen suffix one prime at a time. Absolute differences commute with word reversal, so the newest apex is exactly the next target driver. A suffix of k+1 gaps and at most K skipped primes can end at rank at most k+1+K behind 1181. These tests do not confuse a finite prime adjacency requirement with a synthetic Ferrers seam.

```js
const P=[];
for(let n=3;n<=1187;n+=2){
  let ok=true;
  for(let j=3;j*j<=n;j+=2)if(n%j===0){ok=false;break;}
  if(ok)P.push(n);
}
function put(d,g){const r=[g];for(const x of d)r.push(g=Math.abs(g-x));return r;}
const q=P.indexOf(1181);
let D=[];for(let i=1;i<=q;i++)D=put(D,(P[i]-P[i-1])/2);
const E=D.slice(); E[16]-=2;E[190]+=2;
const fold=(d,x)=>d.reduce((x,y)=>Math.abs(x-y),x);
if(fold(D,3)!==1||fold(E,3)!==2)throw Error("heights");
let R=[];for(let i=q;i>q-16;i--)R=put(R,(P[i]-P[i-1])/2);
let B=[0];for(const a of R.slice().reverse()){
  B=[...new Set(B.flatMap(y=>a>=y?[a+y,a-y]:[a+y]))];
}
if(B.filter(x=>x>0).sort((a,b)=>a-b).join()!=="17,25,27")throw Error("inversion");
function count(K){
  let leaves=[];
  function dfs(k,i,d,path){
    if(k===17){leaves.push(path);return;}
    for(let j=i-1;j>=Math.max(0,q-k-1-K);j--){
      const r=put(d,(P[i]-P[j])/2);
      if(r.at(-1)===E[k])dfs(k+1,j,r,[...path,P[j]]);
    }
  }
  dfs(0,q,[],[1181]);return leaves;
}
if(count(1).length||count(2).length!==5||count(2).some(x=>x.at(-1)!==1039))throw Error("rank budget");
```
