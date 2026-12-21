# One reversed apex edge gives an exact strong two-apex family

This is an exact strongly connected counterpart to [Euler's ordered two-apex product](https://github.com/eliottcassidy2000/math/blob/70e644a2c4fe7dcaa0c0706007c44c3575c05085/research/euler-chan-pak-two-apex-product-gap-hits.md). It is different from the terminal-triangle and short-chain-reversal constructions: the changed edge joins the two apexes.

Let A and B be transitive chains, each with an apex, a and b respectively. First put all cross arcs from A's tournament to B's tournament. Then reverse only a→b to b→a. Deleting a and b still leaves a transitive tournament. If both component tournaments are strong, the joined tournament is strong: b→a allows travel back across the join, and any chain-to-chain cross edge gives travel forward.

Use binary words u and v for the apex orientations against the two chains, with 1 meaning the apex points to the chain vertex, in increasing chain order, indexed from zero. Let m=|u| and n=|v|. The exact count after the reversal is
```
H_new = H(u)H(v) + L(u)R(v) - (1-u[m-1])v[0],
L(u) = 1 + sum_i u[i] 2^(m-1-i),
R(v) = 1 + sum_j (1-v[j]) 2^j.
```

**Proof.** Without the reversed arc, a path runs entirely through the left tournament and then the right. The paths lost by deleting a→b must end the first component at a and start the second at b. In each case the chain order is forced, so the product of the two indicated endpoint bits counts the losses. A new path using b→a has the form
```
A_before, B_before, b, a, A_after, B_after.
```
Each displayed run is an increasing subsequence; within each chain, the before and after subsets are complementary. The condition on the minimum of A_after when it is nonempty gives L and the condition on the maximum of B_before gives R. Empty runs impose no test at their corresponding endpoint. All other transitions in this description are automatic. The two subset choices are independent.

Choose u=10^r and v=1^r0, both on r+1 chain vertices. Both contain a directed Hamilton cycle (apex, chain in increasing order, apex). With N=2^r, one has H(u)=H(v)=L(u)=R(v)=N+1. For instance in u the apex either occurs last, or is followed by a subset containing the first chain vertex; the latter accounts for N paths. The v case follows by converse. Both endpoint bits in the subtraction are 1. This proves
```
H_new = 2(N+1)^2-1 = 2N²+4N+1
```
on 2r+4 vertices, strictly in the endpoint gap. More generally unequal widths give 2(2^s+1)(2^t+1)-1.

The [complete all-width one-apex chart](https://github.com/eliottcassidy2000/math/blob/521894a110ccb23a0da515ef348b7c907b387a1b/research/chan-pak-all-one-apex-width-gap-complete-census.md) requires f_z(x,y)=2N for this target. The scan below proves nonmembership at r = **6, 8, 12, 16, 17, 20, 21, 22, 24** among r=5…26. The first separation in that range is 8,449 paths at r=6, independently checked by subset DP. No infinite separation or prime-value theorem is implied. In fact 7 divides the displayed count when r is 0 or 2 modulo 3.

```js
function query(r){const N=2**r,M=N/2,R=new Int32Array(M),J=new Int32Array(M);for(let x=1;x<M;x++){let u=x>>1;R[x]=R[u]/2+(x&1)*M/2;J[x]=J[u]+(x&1)*Math.ceil(u/2)}let ans=[];for(let z=0;z<2;z++){let x=0; for(let y=0;y<M;y++){const f=x=>N*(x-y)-R[x]+R[y]-x*y-J[x]-J[y]-z*(Math.ceil(x/2)+Math.ceil(y/2));while(x<M&&f(x)<2*N)x++;if(x===M)break;if(f(x)===2*N)ans.push([x,y,z])}}return ans}
const miss=[];
for(let r=5;r<=26;r++) if(!query(r).length)miss.push(r);
if(miss.join()!=="6,8,12,16,17,20,21,22,24")throw Error(miss);
const dp=r=>{const m=r+1,n=2*m+2,a=m,b=n-1;const edge=(i,j)=>{if(i>j)return !edge(j,i);if(i===a&&j===b)return false;if(j===a)return i!==0;if(j===b&&i>a)return i===b-1;return true};const d=new Uint32Array((1<<n)*n);for(let i=0;i<n;i++)d[(1<<i)*n+i]=1;for(let m=1;m<1<<n;m++)for(let i=0;i<n;i++){let u=d[m*n+i];if(u)for(let j=0;j<n;j++)if(!(m>>j&1)&&edge(i,j))d[(m|1<<j)*n+j]+=u}return Array.from(d.slice(((1<<n)-1)*n)).reduce((s,x)=>s+x,0)};
for(let r=1;r<=6;r++)if(dp(r)!==2*(2**r+1)**2-1)throw Error(r);
```

## Archive extensions

- [May: disjoint triangle coefficients grouped by overlap index](https://github.com/eliottcassidy2000/math/blob/d9e9dd45db72df7816b07b4b7162d78878afbff6/01-canon/theorems/THM-321-staircase-coefficient-formula.md)
- [August: four ODE cases for the sparse Darboux collision obstruction](https://github.com/eliottcassidy2000/math/blob/819577f987d7492c534c8948c8a4da167eac7980/01-canon/theorems/THM-3693-y0-collision-ring-two-by-three-weight-darboux-no-go.md)
- [November: Mandelbrot component counts transferred to tournament counts](https://github.com/eliottcassidy2000/math/blob/77d464248ea024e0587863d8d0c29ad535e6653a/05-knowledge/results/crossover_rounding_mandelbrot_20261116/README.md)

The seam count keeps a directed two-endpoint observable rather than only the two scalar path counts. This is analogous to the marked Gilbreath experiments, where naming endpoints does not in itself retain the interior data, but here the extra observable has an exact product formula.
