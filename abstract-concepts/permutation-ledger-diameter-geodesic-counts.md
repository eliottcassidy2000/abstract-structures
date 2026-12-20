# Diameter witnesses need not have similar geodesic intervals

The [edge-disjoint opposite flags](https://github.com/eliottcassidy2000/abstract-structures/blob/a3882a36e7464751adb2b104259a44eb79fdc45a/abstract-concepts/permutation-fence-ledger-exact-diameter.md) and the [oppositely ordered stars](https://github.com/eliottcassidy2000/math/blob/05ad3da500debd6afc1a8a9e16cdd1b5a36b4b8e/research/gauss-permutation-ledger-sharp-diameter-all-orders.md) both attain diameter. Their exact shortest-path counts differ sharply:
 
| names | distance | edge-disjoint flags | opposite stars |
|---:|---:|---:|---:|
| 4 | 6 | 13 | 2 |
| 5 | 10 | 831 | 12 |
| 6 | 15 | 532346 | 286 |

At six names their shortest-path layer sizes respectively are
```
1,4,9,16,25,36,46,52,53,49,41,30,19,10,4,1
1,1,1,2,2,3,3,3,3,3,3,2,2,1,1,1
```
so the difference is already visible in the available first and last steps, not only in multiplicities in the middle.

## A uniform family of shortest routes for the disjoint witness

Keep the source partition flag and replace its one nonconsecutive bridge by (n−2)(n−1). This gives the consecutive path in increasing edge order. Reverse the edge order by any reduced word for the reversal in S_(n−1); every adjacent priority swap is valid on a fixed tree. Then replace the n−2 mismatched bridges in any order, keeping the target partition flag. The bridge choices are independent at a fixed flag, because the two blocks to join depend only on the flag. This gives at least (n−2)! times the number of reduced words for the reversal. Each route has the exact diameter length. More generally, every shortest route for this witness uses n−1 swaps of bridge names and binom(n−1,2) swaps of adjacent priorities. The disjointness bound is tight, so no bridge absent from both endpoints can occur there.

The numbers above are for those two labeled witness families, not extrema of path count over all diametral pairs and not a conjectured all-size formula. The replay uses exact integer accumulation on the breadth-first layers, then marks only vertices with a forward path to the target.

```js
function geo(n,mode){
const E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
const ei=(a,b)=>E.findIndex(([c,d])=>a===c&&b===d);
const r=[...Array(n).keys()];const encode=t=>t.reduce((a,b)=>a*E.length+b,0);
let T=[], id=new Map;
function root(p,i){while(i!==p[i])i=p[i];return i;}
function dfs(p,t){if(t.length===n-1){id.set(encode(t),T.length);T.push(t);return;}for(let i=0;i<E.length;i++){const [a,b]=E[i],u=root(p,a),v=root(p,b);if(u!==v){let q=p.slice();q[u]=v;dfs(q,[...t,i]);}}}dfs(r,[]);
let S=mode?r.slice(1).map(i=>ei(0,i)):[...r.slice(0,n-2).map(i=>ei(i,i+1)),ei(0,n-1)];
let R=mode?r.slice(0,-1).reverse().map(i=>ei(i,n-1)):[...r.slice(1,n-1).reverse().map(i=>ei(i,n-1)),ei(0,n-2)];
let s=id.get(encode(S)),t=id.get(encode(R)),D=new Int8Array(T.length).fill(-1),C=Array(T.length).fill(0n),Q=[s];D[s]=0;C[s]=1n;
function get(x){const li=T[x],p=r.slice(),out=[];for(let i=0;i<li.length;i++){const [a,b]=E[li[i]],u=root(p,a),v=root(p,b);for(let j=0;j<E.length;j++)if(j!==li[i]){const[c,d]=E[j],s=root(p,c),w=root(p,d);if((s===u&&w===v)||(s===v&&w===u)){const z=li.slice();z[i]=j;out.push(id.get(encode(z)));}}p[u]=v;if(i+1<li.length){const z=li.slice();[z[i],z[i+1]]=[z[i+1],z[i]];out.push(id.get(encode(z)));}}return out;}
for(let h=0;h<Q.length;h++){let x=Q[h];if(D[t]!==-1&&D[x]>=D[t])break;for(let y of get(x)){if(D[y]<0){D[y]=1+D[x];Q.push(y);}if(D[y]===1+D[x])C[y]+=C[x];}}
let B=new Set([t]);for(let i=Q.length-1;i>=0;i--){let x=Q[i];if(D[x]<D[t]&&get(x).some(y=>D[y]===D[x]+1&&B.has(y)))B.add(x);}
let layer=Array(D[t]+1).fill(0);for(let x of B)layer[D[x]]++;
return [n,mode,D[t],String(C[t]),layer];}
for(let n=4;n<=6;n++)for(let mode=0;mode<=1;mode++)console.log(geo(n,mode));
```
