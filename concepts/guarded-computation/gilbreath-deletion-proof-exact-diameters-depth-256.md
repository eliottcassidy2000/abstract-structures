# Exact deletion-proof catalogue diameters through depth 256

The [exact result through depth five](https://github.com/eliottcassidy2000/abstract-structures/blob/6f8b048a3f6ad5cce852f0c2cd81d79da1223f77/concepts/guarded-computation/gilbreath-deletion-proof-exact-diameters-through-depth-five.md) extends to every depth d≤256, with no bound on the number K of labels at any of those depths. The proof uses a finite signed-coefficient certificate per depth, not enumeration of all catalogues. It does not prove the extension to every depth.

For K=d+1 the minimum is 2^d−1 by the initial Newton coefficients. For K≥d+2 form the prefix z_0=0,z_1=1 and continue by the following integer rule. Write
```
E_r(z) = sum_{i=0}^{r−2} (-1)^(r−i) binom(r,i) z_i − 1.
```
Set z_j=r z_(j−1)−E_r(z), where r=j for j≤3, and r=j−1 for j≥4. The prefix is
```
0,1,3,7,19,63,271,1443,9255,68967,585487,5567247,…
```
For depth d≥3, use this prefix through z_d, then iterate x↦d x−E_d(z). At depth six, for example, the minimum is 63 for seven labels, 1,443 for eight, and 8,475 for nine. For K≥8 it is (183+1172·6^(K−7))/5. Depth two is the ordinary doubling recipe.

## Lower certificate: eliminate the marked prefix

Use the exact same prefix constraints for an arbitrary qualifying row t. The j=1 inequality is the positive initial gap. For j=2,3 use the first j+1 labels; for j≥4 use indices 0,…,j−3,j−1,j and order j−1. These shorter tuples can all be padded on their right as needed for the tests, since j≤d and K≥d+2. Therefore
```
t_j = r t_(j−1)−E_r(t)+u_j,  u_j≥0;
t_1 = 1+u_1.
```
These are definitions of the integer slacks. They express every prefix coordinate as an affine integral form in u. The verifier checks coefficientwise that both E_d(t) and (d−1)t_d−E_d(t) are minimized at u=0. For later indices the full depth-d test using 0,…,d−2,i,i+1 gives t_(i+1)≥d t_i−E_d(t). After iterating n=K−1−d times, the bound is
```
t_(K−1) ≥ [E_d(t)+d^n((d−1)t_d−E_d(t))]/(d−1).
```
The two slack certificates give exactly the proposed extent. This argument uses neither coordinatewise dominance of arbitrary feasible rows nor a guessed greedy rule at untested depths.

## Upper certificate: compress every deletion to the earliest pairs

In any order-r test, group the early alternating coefficients into consecutive negative-positive pairs, with a single leading positive coefficient when r is even. The last two coefficients, −r and 1, are not in this group. For a negative-positive pair at positions ℓ,ℓ+1 in the test, choosing the successor of the negative label minimizes the positive term. Shifting the pair right along the catalogue is nondecreasing if
```
gap_(j+2) / gap_(j+1) ≥ binom(r,ℓ)/binom(r,ℓ+1)
                         = (ℓ+1)/(r−ℓ).
```
Here j≥ℓ and ℓ≤r−3; the verifier uses the common sufficient bound (min(j,d−3)+1)/3. The leading positive singleton, if present, is minimized at label zero. Each pair independently attains its lower bound at its earliest positions, and these positions are jointly feasible in their original order. Therefore the minimum early contribution is simply E_r(z)+1. Testing consecutive last two labels now suffices. The verifier checks all thresholds through the first affine continuation. After that, gaps scale by d, and the depth-d affine threshold dominates the lower ones by its larger slope. This proves all deletions at all K once the finite checks for d pass.

The resulting exact numbers concern prespecified integer catalogues, not the diameter of the prime subsequence selected by a sieve, and not Gilbreath's distinguished edge.

## BigInt verifier
```js
const N=258;
const C=[[1n]];
for(let n=1;n<N;n++)C.push(Array.from({length:n+1},(_,k)=>(C[n-1][k-1]||0n)+(C[n-1][k]||0n)));
const X=[Array(N).fill(0n),Array(N).fill(0n)],E=[];
X[1][0]=X[1][1]=1n;
function early(d){
 if(E[d])return E[d];
 const a=Array(N).fill(0n);a[0]=-1n;
 for(let i=1;i<=d-2;i++)for(let k=0;k<=i;k++)a[k]+=(i%2===d%2?C[d][i]:-C[d][i])*X[i][k];
 return E[d]=a;
}
for(let j=2;j<N;j++){
 const r=j<=3?j:j-1,e=early(r);
 X[j]=X[j-1].map((x,i)=>BigInt(r)*x-e[i]);X[j][j]+=1n;
}
const fail=[],small=[];
for(let d=3;d<=256;d++){
 const e=early(d),r=X[d].map((x,i)=>BigInt(d-1)*x-e[i]);
 if(!e.every(x=>x>=0n)||!r.every(x=>x>=0n))fail.push([d,'lower']);
 const y=X.slice(0,d+1).map(x=>x[0]);y.push(BigInt(d)*y[d]-e[0]);
 for(let k=2;k<=d;k++)for(let i=k-1;i<=d;i++)
  if(y[i+1]<BigInt(k)*y[i]-early(k)[0])fail.push([d,'threshold',k,i]);
 for(let j=0;j+2<=d+1;j++)if(3n*(y[j+2]-y[j+1])<BigInt(Math.min(j,d-3)+1)*(y[j+1]-y[j]))fail.push([d,'ratio',j]);
 if(d<=10)small.push([d,y[d].toString(),y[d+1].toString(),e[0].toString(),r[0].toString()]);
}
if(fail.length)throw Error(JSON.stringify(fail.slice(0,30)));console.log(small);
```
