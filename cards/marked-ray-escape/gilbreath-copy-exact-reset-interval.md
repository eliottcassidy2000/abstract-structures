# For the joint edit chain, reset on a fixed packet is an exact interval test

The [log-free fair-copy coupling](https://github.com/eliottcassidy2000/math/blob/45c090b725e566bb45439409db99fbca96207199/research/gilbreath_fair_copy_log_free_gaussian_coupling_20261214.md) uses a sufficient three-column reset. For arbitrary observed columns (including actual prime signs) one can test reset of the boundary *without* assuming that event or any sampling law.

Write the message map as (T_i(d)=f_i+epsilon_ioperatorname{clip}(d,-c_i,c_i)), where (f_i=aH_{m next}), (c_i=b|J_i|), and (epsilon_i) is the coupling sign (choose either sign when (c_i=0)). Start (A_0=0,sigma_0=1), and set (A_i=f_i+epsilon_i A_{i-1}), (sigma_i=epsilon_isigma_{i-1}). In the transported frame (z_i=sigma_i(d_i-A_i)), step (i) is exactly projection onto
[
 I_i = [-sigma_{i-1}A_{i-1}-c_i, -sigma_{i-1}A_{i-1}+c_i].
]
This follows by translating the center and allowing the signed coordinate to reflect the symmetric clipping interval. The transported incoming variable starts at (z_0=d_0).

Projections to real intervals compose as the projection to their intersection whenever their intersection is nonempty. If the next interval is disjoint from the running intersection, the composite is constant (the endpoint of the next interval closest to that intersection), and subsequent steps cannot restore dependence. Touching at exactly one point also makes the composite constant. Thus erasure of an arbitrary real incoming message by the packet is **equivalent** to (max_iinf I_ige min_isup I_i). If the bounds have not crossed, the exact surviving width for an arbitrary incoming message is their difference. For a known bounded incoming interval, include it in the intersection test for erasure on that interval. For a reset location and output value, update the two endpoints by projection in chronological order and stop as soon as they coincide.

There is a marked two-edge version: a reset occurs iff two transported intervals (or one interval of zero width) witness crossed bounds. Put (alpha_i=-sigma_{i-1}A_{i-1}). For a pair i<j the condition is (|alpha_j-alpha_i|ge c_i+c_j). The difference (alpha_j-alpha_i) is the sum of intervening fields with the *same ordered coupling signs* (alpha_{k+1}-alpha_k=-sigma_k f_k). The earlier three-column event is just the nearest-neighbor case of this exact condition. Several moderate fields can erase the state when no single triple passes that sufficient test.

This concerns only the two-state joint parity-edit optimizer, not an erasure of orange heights in the original Gilbreath array. It gives a deterministic marker one can actually search for on an aligned prime tape, without presuming the fair-bit innovations or their Gaussian limit.

## An exact finite prime-tape reset census

Take the first 2^20 odd-prime signs at equal edit prices. For each dyadic block cutoff, partition its observation chain greedily by restarting with arbitrary incoming message immediately after every certified reset. The table records completed resets (counting zero couplings), zero couplings, and maximum length of any packet including the uncompleted suffix. Data originate at prime 3 with the alternating correction twist undone before forming fields.

| copies | twist | completed resets | zero couplings | max duration |
|---:|---:|---:|---:|---:|
| 2 | 0 | 277546 | 258101 | 19 |
| 2 | 1 | 277518 | 258101 | 20 |
| 4 | 0 | 112415 | 95269 | 13 |
| 4 | 1 | 112296 | 95269 | 14 |
| 8 | 0 | 48491 | 33682 | 15 |
| 8 | 1 | 48467 | 33682 | 18 |
| 16 | 0 | 21018 | 11337 | 20 |
| 16 | 1 | 21088 | 11337 | 14 |

Thus in these actual aligned tapes resets occur much more often than exact zero couplings alone. The longest greedy packet is 20 across all eight scans; this is not a statement about a sliding window starting at an arbitrary site or about a larger prime tape. Nor does it show that the optimizer's reset is a Gilbreath fold reset.

```js
function cert(B){let N=1<<20,L=17000000,z=new Uint8Array(L>>1),c=new Uint8Array(N),j=0;for(let p=3;p*p<L;p+=2)if(!z[p>>1])for(let i=p*p;i<L;i+=2*p)z[i>>1]=1;for(let p=3;p<L&&j<N;p+=2)if(!z[p>>1])c[j++]=(p>>1)&1;if(j!==N)throw Error(j);const m=N/B;
return [0,1].map(t=>{let S=1,A=0,lo=-Infinity,hi=Infinity,start=1,max=0,num=0,zeros=0,maxNonzero=0,nz=0;for(let i=1;i<B;i++){let f=0,J=m;for(let r=0;r<m;r++){let j=r*B+i;f+=1-2*(c[j]^((r&1)*t));J-=2*(c[j]^c[j-1]);}const x=-S*A,w=Math.abs(J);lo=Math.max(lo,x-w);hi=Math.min(hi,x+w);if(w===0)zeros++;if(lo>=hi){num++;max=Math.max(max,i-start+1);if(w>0){nz++;maxNonzero=Math.max(maxNonzero,i-start+1)}start=i+1;A=0;S=1;lo=-Infinity;hi=Infinity;continue;}let s=J<0?-1:1;A=f+s*A;S*=s;}return [t,num,zeros,max,nz,maxNonzero,B-start]})}
for(const B of [1<<19,1<<18,1<<17,1<<16])console.log(B,cert(B));
```
