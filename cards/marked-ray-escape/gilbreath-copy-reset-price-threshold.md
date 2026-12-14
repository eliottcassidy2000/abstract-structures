# Exact price threshold for uniform sliding resets

Use the [transported interval test](gilbreath-copy-exact-reset-interval.md) and the [sliding-window prime replay](https://github.com/eliottcassidy2000/math/blob/79d8e2c4854b82b795bdf071d09c1bbcd3bdd12c/research/gilbreath_two_copy_exact_reset_and_sliding_windows_20261214.md). For a fixed input tape and a fixed window length, whether *every* window resets has an exact critical ratio of gap to sign price.

Let C_i be a transported center computed at sign price 1; its center at price a is aC_i, since the coupling signs do not depend on the positive prices. Let W_i be the absolute observed coupling at gap price 1. A zero W_i erases a window at every price. Otherwise a window erases exactly when
```
 b/a ≤ max_(i<j in window) |C_i−C_j|/(W_i+W_j).
```
This is just the marked two-edge witness in the interval intersection test. Equality is erasure, not retention. Take the minimum of those window thresholds over windows without a zero coupling to get the sharp price ratio for the entire tape. If there are no such windows, the threshold is infinite. A single minimizing window certifies failure of uniformity beyond the threshold.

## Actual million-sign thresholds for every length-20 window

| copies | twist 0 | twist 1 |
|---:|---:|---:|
| 2 | infinity | infinity |
| 4 | 3/2 | 3/2 |
| 8 | 1 | 1 |
| 16 | 3/2 | 4/3 |

The unit-price statement is therefore sharp for the eight-copy cuts but has slack for the four- and sixteen-copy cuts. For the two-copy cuts every contained 20-update window already contains a zero coupling, so the reset certificate does not depend on prices. At eight copies the tight twist-zero interval is updates 114443 through 114462 inclusive; the tight twist-one interval is 103425 through 103444. Both achieve threshold 4/4 before reduction. All computations compare ratios by integer cross multiplication. Index i is the edge from physical column i−1 to i.

```js
function cert(B){let N=1<<20,L=17000000,z=new Uint8Array(L>>1),c=new Uint8Array(N),j=0;for(let p=3;p*p<L;p+=2)if(!z[p>>1])for(let i=p*p;i<L;i+=2*p)z[i>>1]=1;for(let p=3;p<L&&j<N;p+=2)if(!z[p>>1])c[j++]=(p>>1)&1;if(j!==N)throw Error(j);const m=N/B,W=20;return [0,1].map(t=>{let S=1,A=0,I=[],Jj=[],low=Infinity,wit=null;for(let i=1;i<B;i++){let f=0,J=m;for(let r=0;r<m;r++){let j=r*B+i;f+=1-2*(c[j]^((r&1)*t));J-=2*(c[j]^c[j-1]);}I[i]=-S*A;Jj[i]=Math.abs(J);let s=J<0?-1:1;A=f+s*A;S*=s;if(i<W)continue;let any=false;for(let x=i-W+1;x<=i;x++)if(!Jj[x]){any=true;break;}if(any)continue;let n=0,d=1;for(let x=i-W+1;x<=i;x++)for(let y=x+1;y<=i;y++){let nn=Math.abs(I[x]-I[y]),dd=Jj[x]+Jj[y];if(nn*d>n*dd){n=nn;d=dd}}if(n/d<low){low=n/d;wit=[i-W+1,i,n,d]}}return [m,t,low,wit]})}
for(const B of [1<<19,1<<18,1<<17,1<<16])console.log(B,cert(B));
```

This is a sharp robustness result for the deterministic parity-edit optimizer on the measured tape, not a statistical model for prime residues and not a reset proof for the integer Gilbreath triangle.
