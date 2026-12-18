# Regular triangle defects are bent, with an exact six-star test in rank four

Start from the [triangle code's rank-four 3-versus-5 shell](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0a5ccd301396585b17fab8a07725c9b3027c76bd/sources/split-witt-triangle-code-low-weight-shells-exception-at-four.md) and the atlas's [Fano-line probe distinction](./witt-homometric-triangle-fano-noise-frontier.md). The scalar number of failed lines forgets the geometric distinction, but a point-star retains it. This classifies regular line-defect supports at all ranks without assuming the phase is quadratic.

Let q=2^r, r≥3, and g:F2^r→F2 with g(0)=0. A projective line {x,y,x+y} fails when the phase parity on it is odd. Let b_x be the number of failed lines through point x≠0. Write J for the function 1 away from 0 and 0 at 0. Then all b_x are equal exactly in these four cases:

| Phase | Failed lines through each point |
|---|---:|
| linear | 0 |
| linear + J | q/2−1 |
| bent | q/4 |
| bent + J | q/4−1 |

The last two cases occur only in even rank. Bent is in the sense of [Rothaus](https://doi.org/10.1016/0097-3165(76)90024-8): every unnormalized Walsh coefficient has magnitude sqrt(q). Here normalization at the origin is always retained.

## Elementary proof

Set h(x)=(-1)^g(x). For x nonzero, the two oriented representatives of each failed line through x give
```
h(x) (h*h)(x) = q−4b_x.
```
At zero the convolution is q. Thus regularity means h*h=k h+(q−k)δ_0, k=q−4b_x. If k=q the line test is the additive equation, hence g is linear. For k<q the integer even Walsh coefficients F(a) satisfy F(a)^2=kF(a)+(q−k), whose roots u>0>v both occur (a constant Walsh transform would make h zero off the origin). Put A=u−1, B=1−v. They are positive odd integers and AB=q−1. Also Δ=A+B=u−v divides q: Fourier inversion at any nonzero x expresses q h(x) as Δ times an integer, because the constant part v sums to zero there.

Write Δ=2^d. From AB=q−1 follows A²≡1 mod 2^d. For d≥3 the four possibilities in 1,…,Δ−1 are 1, Δ−1, Δ/2−1, Δ/2+1. This follows because one of A−1,A+1 has valuation 1 and the other has valuation at least d−1. For d≤2 the short possibilities give q≤4. If {A,B}={1,Δ−1}, q=Δ. Then either the already separated linear case applies or F has root pair {2,2−q}; this case has k=4−q and all lines fail, so g+J is linear. (The orientation A=Δ−1 would give roots q,0, impossible under k<q.) Otherwise AB=(Δ/2)²−1 and q=(Δ/2)². The coefficient pair is either ±sqrt(q) or 2±sqrt(q). Replacing g by g+J changes F to 2−F, exchanging the cases. The same convolution identity proves each converse.

## The 28 exceptional classes and six exact reads

At rank four the earlier 15-failure shell has independent triples and five-circuits. The five-circuit classes are precisely the shifted bent branch. One may see their geometry directly: choose any nondegenerate alternating form B on F2^4 and any normalized quadratic refinement Q. Its Walsh transform has constant magnitude 4 since the autocorrelation vanishes off zero. The phase Q+J fails precisely on the isotropic lines B(x,y)=0, so its failed-line support is the symplectic point-line geometry W(3,2). There are 28 forms: GL(4,2) has size 20160, and a symplectic basis can be picked in 15·8·3·2=720 ways. Distinct forms give distinct registers, and the 28 classes in the earlier shell exhaust them.

An independent triple has b_x=5 on its three points, b_x=1 on their three pair sums, and b_x=3 elsewhere. To check: outside the triple, each of its three points contributes one candidate to a failed line through x, except that two points paired by sum x cancel. At a point in the triple its two partners cancel the corresponding two failing lines from the single-point trace. Thus the six witnesses occupy a hyperplane minus its zero and the sum of the triple; every such omitted nonzero point is possible (take a basis of the hyperplane summing to it).

Given the promise that the register is in this 15-failure shell, a star probe is a query for the total b_x, not one triangle read. A bank detects the type iff every projective plane meets the bank in at least two points. The all-3 transcript of the bent case forces the same condition for any deterministic adaptive bank along that branch. Six probes suffice: take two disjoint lines, which meet every projective plane. Five are impossible. If their 15 plane intersection sizes are 2+e_i, then counting points gives Σ e_i=5, and counting pairs gives Σ binom(e_i,2)=5 (each point is on seven planes, each pair on three). No partition of 5 has that binomial sum. The replay finds 385 six-point banks. This is a sharp read budget for star totals only, not for arbitrary physical board queries or arithmetic gluing.

## Replay

```js
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
function census(r){
 const q=1<<r,P=Array.from({length:q},(_,i)=>i),L=[];
 for(let a=1;a<q;a++)for(let b=a+1;b<q;b++)if((a^b)>b)L.push([a,b,a^b]);
 function doOne(m){
  const b=Array(q).fill(0);
  for(const l of L)if(l.reduce((v,t)=>v^(m>>(t-1)&1),0))for(const t of l)b[t]++;
  const regular=b.slice(1).every(v=>v===b[1]);
  const F=P.map(v=>P.reduce((s,t)=>s+(t===0||!(m>>(t-1)&1)?1:-1)*(-1)**(pop(t&v)&1),0));
  const bent=F.every(z=>z*z===q), anti=F.every(z=>(2-z)*(2-z)===q);
  const extremes=b[1]===0||b[1]===q/2-1;
  if(regular!==(bent||anti||(extremes&&b.slice(1).every(x=>x===b[1]))))throw Error('equivalence');
  return {b,regular};
 }
 const R={},h={};
 for(let m=0;m<2**(q-1);m++){
  const {b,regular}=doOne(m);
  if(regular)R[b[1]]=(R[b[1]]??0)+1;
  if(r===4&&b.reduce((u,v)=>u+v,0)===45){
   const k=b.slice(1).sort((a,b)=>a-b).join('');
   h[k]=(h[k]??0)+1;
  }
 }
 return {R,h};
}
const a=census(3),b=census(4);
if(JSON.stringify(a.R)!=='{"0":8,"3":8}'||
 JSON.stringify(b.R)!=='{"0":16,"3":448,"4":448,"7":16}'||
 Object.values(b.h).sort((a,b)=>a-b).join(',')!=='448,6720')throw Error('census');
console.log({a,b});
const good=[];
for(let m=0;m<1<<15;m++)if(pop(m)===6){
 if(Array.from({length:15},(_,a)=>a+1).every(a=>
  Array.from({length:15},(_,x)=>x+1).reduce((n,x)=>n+Number((m>>(x-1)&1)&&!(pop(a&x)&1)),0)>=2))
  good.push(m);
}
if(good.length!==385)throw Error('bank total');
console.log({optimalBanks:good.length});

```
