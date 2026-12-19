# Rule 126 Gray-panel condition-number growth, from two exact transfers

The [reciprocal-spectrum card](https://github.com/eliottcassidy2000/abstract-structures/blob/b027e10588208a546e6f6d83e659f25e8a2150a7/abstract-concepts/rule126-gray-panel-reciprocal-spectrum.md) proves that the spectral condition number of the size-(2^k) Gray incidence panel (M_k) is the top eigenvalue of (G_k=M_kM_k^T). The present note determines a convergent characterization of its exponential growth rate and certifies
```
2.541018 < Λ < 2.541053,
Λ = lim_(k→∞) κ₂(M_k)^(1/k).
```
The singular norm itself has per-level growth √Λ. Full integral rank does not imply bounded sensitivity. Unlike the [Rule 180 seam-collision law](https://github.com/eliottcassidy2000/math/blob/43a0b422faf6b75a5cf872c4579a64d8c73d38fc/research/rule180-minimum-seam-collision-poisson.md), the present transfer couples complete cyclic lists of overlapping rows, not two locations in a stochastic ring. None of these are the Rule 30 stationary center.

## 1. Limit and upper certificates from cyclic Gram moments

Split any bit word into high k and low l bits. First apply the high matrix on each low Gray address; then apply a low matrix inside each high offset block, using the last high offset bit as its boundary. Its two boundary choices have the same norm (a Gray column flip). Therefore σ_(k+l)≤σ_kσ_l for σ_k=||M_k||₂. There is a reverse loss bound: choose a high maximizing singular vector, then retain whichever high offset parity holds at least half the squared output norm. Tensor with a low maximizing vector for precisely that boundary. This gives σ_(k+l)≥σ_kσ_l/√2. In particular the limit exists by subadditivity, and
```
κ₂(M_k)/2 ≤ Λ^k ≤ κ₂(M_k).
```

For (q\ge1), expand tr(G_k^q) as the cyclic product of overlaps along q offset rows. At a fixed bit let a be the q higher offset bits and b the q current bits, and R the cyclic rotation of the q replicas. The multiplicative overlap count at that bit is precisely
```
T_q[a,b] = 0                         if (b & Rb) & (a XOR Ra) is nonzero
           2^(q−popcount(b OR Rb))   otherwise.
```
Indeed each neighboring pair of rows contributes two free Gray choices if both current bits are zero, one otherwise, except that two ones with different higher bits contradict each other. Thus tr(G_k^q) is the all-zero boundary row of (T_q^k) summed over final states (the all-one boundary has the same first row). The positive square of (T_q) follows by going through state zero; Perron–Frobenius gives growth ρ(T_q). Since κ₂(M_k)^q≤tr(G_k^q)≤2^kκ₂(M_k)^q,
```
Λ = inf_(q≥1) ρ(T_q)^(1/q),     Λ ≤ ρ(T_q)^(1/q) ≤ 2^(1/q) Λ .
```
This is an exact sequence of upper estimates. The q=10 certificate below uses rotations and reflections of the replica states to reduce 1024 states to 78.

## 2. A lower certificate from two bits of Gray memory

For the Rayleigh quotient of (M_k^TM_k), use a positive vector (v(g)) equal to the product of one transition weight per Gray bit, with a memory state a (the two already-read higher bits) and current Gray bit y. Read high to low, updating a to ((2a+y)\bmod4), and start at 00. Use the following integer weights, in order (2a+y):
```
724, 1000, 879, 959, 764, 994, 878, 1000 .
```
Then ‖v‖² is the row sum of a power of a four-state matrix D with edge weight (w(2a+y)^2). For ‖M_k v‖² retain the upper offset bit r and two Gray memory registers a,b. Choose the current offset bit x and Gray bits y,z. If x=1, require y=z=1−r; if x=0, allow all four pairs. Each transition weighs (w(2a+y)w(2b+z)). This matrix N has 24 possible states because r=1 forces the last Gray bits to agree. Two of the 24 states are unreachable from the given boundary, but the certificate need not assert irreducibility. If a positive vector V satisfies NV≥aV, then every row sum of N^k is bounded below by a^k times the corresponding entry of V divided by max(V). If DW≤bW for a positive W, the denominator row sum is bounded above by b^k times its corresponding entry divided by min(W). The Rayleigh lower growth rate is therefore at least a/b. The integers below verify a/b>2.541018 with these one-sided bounds; they do not assume this trial vector is an eigenvector.

## Exact replay

For the numerical endpoints the only operations used to certify inequalities are integer cross-multiplications of Perron ratio bounds. The search for useful lower weights is not part of the certificate.

```js
function cw(M,steps=30){let v=Array(M.length).fill(1n);const go=v=>M.map(r=>r.reduce((s,x,i)=>s+BigInt(x)*v[i],0n));for(let j=0;j<steps;j++)v=go(v);const w=go(v);let i=0,k=0;for(let j=0;j<v.length;j++){if(w[j]*v[i]<w[i]*v[j])i=j;if(w[j]*v[k]>w[k]*v[j])k=j;}return [[w[i],v[i]],[w[k],v[k]]];}
function mk(w,l){const n=1<<l,M=n-1;let S=[];for(let r=0;r<2;r++)for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(!r||((a^b)&1)===0)S.push([r,a,b]);const id=new Map(S.map((k,i)=>[k.join(","),i])),T=S.map(()=>Array(S.length).fill(0)),D=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<S.length;i++){const [r,a,b]=S[i];for(let x=0;x<2;x++)for(let y=0;y<2;y++)for(let z=0;z<2;z++)if(!x||(y===1-r&&z===1-r)){const j=id.get([x,((a<<1)|y)&M,((b<<1)|z)&M].join(","));T[i][j]+=w[2*a+y]*w[2*b+z];}}for(let a=0;a<n;a++)for(let y=0;y<2;y++)D[a][((a<<1)|y)&M]+=w[2*a+y]**2;return [T,D];}
function trans(q,steps=28){const n=1<<q,m=n-1,rot=x=>(x>>>1)|((x&1)<<(q-1)),rev=x=>{let y=0;for(let i=0;i<q;i++)y=(y<<1)|((x>>i)&1);return y;};const reps=[],id=new Int32Array(n).fill(-1);
for(let x=0;x<n;x++)if(id[x]<0){let z=x;const i=reps.length;reps.push(x);for(let j=0;j<q;j++){id[z]=id[rev(z)]=i;z=rot(z);}}
const N=reps.length,T=Array.from({length:N},()=>new Int32Array(N)),pc=x=>{let h=0;for(;x;x&=x-1)h++;return h;};
for(let x=0;x<N;x++){const a=reps[x],conf=a^rot(a);for(let b=0;b<n;b++)if(!(conf&b&rot(b)))T[x][id[b]]+=2**(q-pc(b|rot(b)));}
let v=Array(N).fill(1n),last;
for(let t=0;t<=steps;t++){const w=T.map(row=>row.reduce((s,y,i)=>s+BigInt(y)*v[i],0n));if(t===steps)last=w;else v=w;}
let i=0,j=0;for(let k=0;k<N;k++){if(last[k]*v[i]<last[i]*v[k])i=k;if(last[k]*v[j]>last[j]*v[k])j=k;}
return [[last[i],v[i]],[last[j],v[j]]];
}
const [N,D]=mk([724,1000,879,959,764,994,878,1000],2);
const [[a,b]]=cw(N,38),[,[c,d]]=cw(D,38);
if(a*d*1000000n<=2541018n*b*c)throw Error("lower certificate");
const [,[u,v]]=trans(10,22);
if(u*1000000n**10n>=v*2541053n**10n)throw Error("upper certificate");
```
