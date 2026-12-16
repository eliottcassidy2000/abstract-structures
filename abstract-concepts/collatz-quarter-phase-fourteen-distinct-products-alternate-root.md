# Fourteen distinct quarter-phase products on both rails after changing the root sequence

**Sharp for the quarter-phase geometry with the same ten order coefficients and the same rail congruences, permitting a different root sequence.** The [original square](https://github.com/eliottcassidy2000/math/blob/b9cd08d7f8eb0035949191e5927f56954004bbe1/research/collatz-petersen-quarter-phase-144-wrap-sixteen-raw.md) uses N=(6144·2124T+j)(6144T+1). We do **not** assert that the new roots belong to that particular progression or settle its unrestricted 14–15 question. Instead, the same quarter-phase ten-order construction has actual fourteen-cell banks with **fourteen distinct products** on each rail, infinitely often, in a square of side at most √(2124N). This permits a single wrong report charged to its product owner. All coordinates and table orders are positive integers.

## One exceptional product, not four shifted repeats

The [full-square quota](https://github.com/eliottcassidy2000/math/blob/ee80271fd780b89f1e8ca40100c80c09b9003b7d/research/collatz-quarter-phase-forced-product-strip-quota.md) identifies y=5546 as a price-four strip, an alternative to repeating the price-three strips at site zero. Use thirteen distinct center products (y/4)N at
```
  2624,7544,7708,5704,5828,7316,3612,6192,7224,8064,7488,6136,7176
```
and one product (5546N−2g)/4. The listed fourteen words have minimum distance three among the twenty orders. Both rails use the same list y; g=7 on plus and g=17 on minus.

The [physical charge-two cut](https://github.com/eliottcassidy2000/math/blob/e2fd037384c155dcf75d57ecb62c72c52a481fa8/research/collatz-quarter-phase-optimal-fourteen-physical-cell-joint-decode.md) is unchanged: at sufficiently large N, a cell that flips a scale lies within O(1) of yN/4 with that scale's coefficient dividing y. In a square with R²≤2124N only y≤8555 need be considered. Charging the nine scales other than scale 5 gives at most two units per product and at least 27 overall, so fewer than fourteen cannot work.

## Choose the root to split precisely that strip

Write 5546=2·2773. Choose N=2773g z². For z≡239 mod 6144 on plus and z≡445 mod 6144 on minus, N≡4915 or 1229 respectively. This preserves the defining integer orders m_i=(a_iN−d_i)/4 and m_i+12 with exactly the old d-profiles and progression residues 297 or 1227 mod 1536. The square is inside each table and under the 145-minimum-order cap for all sufficiently large z.

The exceptional product factors as g(2773z−1)(2773z+1)/2. Use coordinates
```
   ((2773z−1)/(2q))p,    ((2773z+1)/p)gq
```
with the two fixed primes p,q from the replay. Impose z≡2773^(-1) mod q and z≡−2773^(-1) mod p. Both coordinates grow with slopes strictly below √(2124·2773g), since p/q is close to √(2g). For each center product use coordinates b_y z and (y/4)(2773g)z/b_y, imposing b_y|z; the replay picks those constants strictly inside the same slope cap. All b_y are coprime to 6144, p and q exceed every b_y, and the divisibility conditions on the b_y combine into one lcm condition. CRT therefore gives one infinite z progression per rail.

For the decoder, at y not divisible by a_i both quotients eventually equal floor(y/a_i). If y=k a_i, compare the product with k m_i and k(m_i+12). In normalized numerator 4P−yN the two offsets are −k d_i and k(48−d_i). The shipped offsets, zero or −2g, preserve the checked comparisons; the next competing wrap differs by order N. This gives the same finite distance test on every sufficiently large admissible z, not just the displayed samples.

This construction differs from asking for rational affine factors in the *old* T. It replaces the arithmetic source of N and factors only the single price-four strip rather than the four possible virtual shifts in the repeated-product certificate. Intersecting the new square class with the old T family is a separate Pell-type problem with congruence conditions.

## BigInt replay

```js
const a=[164n,184n,84n,124n,94n,144n,104n,129n,59n,64n];
const Y=[2624n,7544n,7708n,5704n,5828n,7316n,3612n,6192n,7224n,8064n,7488n,6136n,7176n];
const mod=(x,p)=>(x%p+p)%p;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const lcm=(a,b)=>a/gcd(a,b)*b;
function eg(a,b){
 if(!b)return [a,1n,0n];
 const [g,u,v]=eg(b,a%b);
 return [g,v,u-a/b*v];
}
function join(x,M,y,p){
 const [g,u]=eg(M,p);
 if(g!==1n)throw Error("CRT not coprime");
 return [x+M*mod((y-x)*u,p),M*p];
}
function sq(x){return x*x;}
for(const row of [
 [297n,4915n,7n,239n,26203n,7001n,[1985n,5705n,5827n,4313n,4405n,5531n,2731n,4681n,5461n,6095n,5663n,4639n,5425n]],
 [1227n,1229n,17n,445n,70019n,12007n,[3091n,8887n,9079n,6719n,6865n,8617n,4255n,7295n,8509n,9499n,8821n,7229n,8453n]]
]){
 const [r,j,g,z0,p,q,B]=row, D=2773n*g, K=2124n*D;
 const H=B.reduce(lcm,1n);
 let J=join(z0,6144n,0n,H);
 J=join(...J,eg(2773n,q)[1],q);
 J=join(...J,-eg(2773n,p)[1],p);
 if(mod(D*z0*z0,6144n)!==j)throw Error("phase");
 if(sq(2773n*p)>=4n*sq(q)*K||sq(2773n*g*q)>=sq(p)*K)throw Error("off-center slopes");
 if(Y.some((y,i)=>sq(B[i])>=K || sq(y*D/4n)>=sq(B[i])*K))throw Error("center slopes");
 for(const t of [1n,2n,100n]){
  const z=J[0]+J[1]*t,N=D*z*z;
  const M=a.map(v=>(v*N-mod(v*j-4n*r,6144n))/4n);
  if(M.some(m=>m%1536n!==r))throw Error("rail");
  if((2773n*z-1n)%(2n*q)||(2773n*z+1n)%p||B.some(b=>z%b))throw Error("factor divisibility");
  const X=[[(2773n*z-1n)/(2n*q)*p,g*(2773n*z+1n)/p*q],
           ...Y.map((y,i)=>[B[i]*z,y*D/4n*(z/B[i])])];
  const P=X.map(([u,v])=>u*v);
  if(P[0]!==g*(sq(2773n*z)-1n)/2n||P[0]*4n!==5546n*N-2n*g||
     P.slice(1).some((x,i)=>x*4n!==Y[i]*N))throw Error("products");
  if(new Set(P).size!==14||X.some(C=>C.some(u=>u<1n||sq(u)>2124n*N))||
     2124n*N>=145n*M[8]||2124n*N>=sq(M[8]))throw Error("square");
  const code=[...M,...M.map(v=>v+12n)].map(v=>P.map(u=>Number((u/v)&1n)));
  for(let i=0;i<20;i++)for(let j=0;j<i;j++)
    if(code[i].reduce((s,x,k)=>s+(x^code[j][k]),0)<3)throw Error("distance");
 }
}
```
