# Composite padding moment ranks: an exact census and a separation criterion

In the [single repeated padding model](https://github.com/eliottcassidy2000/math/blob/b8c3cdbd73bb113556f34fe6cb66d55d4127aca1/05-knowledge/results/heraclitus_equal_moment_heat_camouflage_odd_padding_rank_20261212.md), let D(G) be the dimension of the unrestricted signed residual space that agrees on the G-lattice. For **every odd 3≤G≤4095**, the first D(G) consecutive ordinary moments are independent on that space. Thus in this entire range the space matching moments 0,…,R has dimension max(0,D(G)−R−1). This extends the finite table considerably, but does not claim a general composite rank theorem or improve the asymptotic constant in the [weighted divisor bound](https://github.com/eliottcassidy2000/math/blob/e6589e21b98e5322c127f8dd2417afa15cc715a4/05-knowledge/results/littlewood_composite_padding_divisor_collision_weighted_bound_20261212.md).

Let I be the nontrivial divisors of G, representing invisible sizes. The other usable sizes group into classes C_(k,p) with k>1 odd and signed phase p, with at least two different members. A class contributes |C_(k,p)|−1 free differences, so
    D(G)=|I|+Σ_(k,p)(|C_(k,p)|−1).
Every size belongs to at most one group because its reduced conductor is uniquely d/gcd(d,G). The basis implemented below uses invisible coordinates and the weight-zero trade a e_b − b e_a for each fixed class base a and each other member b in that class.

## An elementary full-rank criterion

For each visible class put edges between its **consecutive sizes within that class**, using these differences as an equivalent basis of the weight-zero subspace. Also put edges between consecutive invisible sizes within I. If the open numerical intervals of all these edges are mutually disjoint, the first D(G) moment rows are independent over Q.

To see this, suppose P, of degree at most D(G)−1, gives a linear relation of the moment rows. Then H(x)=P(x)/x vanishes on I and is constant within each visible class. Rolle's theorem produces a positive zero of H' inside each of the disjoint intervals, altogether D(G)−1 distinct positive zeros. But x²H'(x)=−P(0)+Σ_(j≥2)(j−1)[X^j]P·x^j has at most D(G)−1 nonzero terms (the linear coefficient is absent), and therefore at most D(G)−2 positive zeros unless it is identically zero, by Descartes' rule. Hence H is constant and the nonempty I forces H=0. The case D(G)=1 is immediate. This is only a sufficient ordered-interval criterion.

In fact the usual Vandermonde argument on positive nodes **cannot** be applied directly to trade columns. Already at G=21, the actual two visible classes at conductor 5 contain the pairs (5,105) and (15,35); both have product 525. Together with just the invisible size 3 their moment columns in degrees 0,1,2 are dependent. Indeed H(x)=x+525/x−178 satisfies H(3)=0 and H(a)=H(b) for both product-525 pairs, so P=xH annihilates these three columns. The full G=21 matrix is nonsingular: this is a warning against replacing collision groups by unconstrained nodes, not a counterexample to the observed maximal rank.

## Exact census

For every ordered pair of distinct positive divisors g<g' put u=G/g and v=G/g'. A shared visible class must have k>1 odd dividing u+v or |u−v| and gcd(k,u)=gcd(k,v)=1; conversely each such k gives exactly the class key (k,±u mod k). Enumerating these divisors discovers every multiply occupied class without scanning unused conductors. The modular row elimination below certifies nonzero leading determinants using prime 65521; nonzero modulo that prime implies nonzero over Q. No numerical or symbolic rank estimate is required.

As a consequence, the exact least padding sizes for every 1≤R≤231 are determined by this verified range: take the first G with D(G)≥R+2. For example, R=7,8,9,10,11,12 give 33,39,45,45,45,63. The final two record paddings are 3465, which supports through R=220, and 4095, through R=231. The record statement concerns a single repeated odd padding size, not arbitrary padding menus.

## Replay

```js
const text=console.log;

const gcd=(a,b)=>b?gcd(b,a%b):a;
function slots(G){
 const D=[];for(let a=1;a*a<=G;a++)if(G%a===0) {D.push(a);if(a*a!==G)D.push(G/a);}
 D.sort((a,b)=>a-b);const map=new Map();for(let i=0;i<D.length;i++)for(let j=i+1;j<D.length;j++){
  let u=G/D[i],v=G/D[j], cand=new Set;
  for(const n of [u+v,u-v])for(let k=1;k*k<=n;k++)if(n%k===0){cand.add(k);cand.add(n/k);}
  for(const k of cand)if(k>=3&&k%2&&gcd(k,u)===1&&gcd(k,v)===1){
   const b=u%k, key=k+","+Math.min(b,k-b);if(!map.has(key))map.set(key,new Set());const s=map.get(key);s.add(D[i]*k);s.add(D[j]*k);
  }
 }const groups=[...map.values()].map(g=>[...g].sort((a,b)=>a-b));return [D.slice(1),groups];
}
const modP=65521, mod=x=>(x%modP+modP)%modP, pw=(x,n)=>{let a=1;for(;n;n>>=1,x=x*x%modP)if(n&1)a=a*x%modP;return a;};
function rank(A){const n=A[0].length;let r=0;for(let j=0;j<n&&r<A.length;j++){
 const i=A.findIndex((a,t)=>t>=r&&a[j]);if(i<0)continue;[A[r],A[i]]=[A[i],A[r]];const b=pw(A[r][j],modP-2);for(let t=r+1;t<A.length;t++)if(A[t][j]){const f=A[t][j]*b%modP;for(let h=j;h<n;h++)A[t][h]=mod(A[t][h]-f*A[r][h]);}r++;
}return r;}

for(let j=2;j*j<=modP;j++)if(modP%j===0)throw Error("not prime");
let min=[],records=[],checked=0;
for(let G=3;G<=4095;G+=2){
 const [D,g]=slots(G);
 const pairs=g.flatMap(a=>a.slice(1).map(v=>[a[0],v]));
 const dim=D.length+pairs.length;
 const A=Array.from({length:dim},(_,j)=>D.map(a=>pw(a,j)).concat(pairs.map(([a,b])=>mod(a*pw(b,j)-b*pw(a,j)))));
 if(rank(A)!==dim)throw Error("uncertified rank "+G);
 checked++;
 if(dim-2>min.length){
   for(let R=min.length+1;R<=dim-2;R++)min.push(G);
   records.push([G,dim,dim-2]);
 }
}
if(checked!==2047||min.length!==231||min[230]!==4095)throw Error("record");
text({checked,records,min});
```
