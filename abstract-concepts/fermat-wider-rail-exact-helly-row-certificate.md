# Exact rail Helly numbers at three, four, and five minority steps

The [width-two proof](https://github.com/eliottcassidy2000/math/blob/2753bd2dde7412df2860ae54d2484df68ea64fa0/research/fermat-width-two-rail-exact-helly-number.md) and [Hardy's stretched four-step witness](https://github.com/eliottcassidy2000/math/blob/74db3ce50d9b9e138e43d2d8ea8a6df9abb5030a/research/fermat-four-step-rail-stretched-minimal-order-cuts.md) lead to exact all-height answers. A rail order is a north/east path across the a-by-b grid of sites (0,…,a)×(0,…,b). The Helly number for arbitrary site guards equals the maximum size of an inclusion-minimal site cut. Indeed any collection of blockers with no common route contains a minimal cut, and one guard per site of a largest cut attains the bound. The endpoint singletons are allowed and do not affect these maxima.

| Minority steps a | Exact maximum for all b in range | Small b=0,1,… before that range |
|---:|---|---|
| 3 | b+1 for b≥3 | 1,2,4 |
| 4 | b+3 for b≥5 | 1,2,5,5,6 |
| 5 | 2b for b≥4 | 1,2,6,6 |

In particular Hardy's b+3 is sharp for **every** b≥5, not just the small census, and at five minority steps the slope doubles. By the [fixed-grid prime-mask realization](https://github.com/eliottcassidy2000/math/blob/73d791e1ed84fbf1cee3e19be4fb7bf7e59f7d8f/research/fermat-rail-width-two-unbounded-order-obstruction.md), whenever its good-prime hypotheses hold, assigning one prime chart per cut site realizes the lower bounds as genuine simultaneous local-order obstructions. No integer-square rail is inferred.

## Row transfer and why the certificates extend to infinity

In each row store three disjoint bit masks B,R,T: blocked sites, open sites reachable from the start, and open sites from which the terminal site can be reached. The left-to-right closure of the previous row's R through the unblocked sites determines the next R. Symmetrically the right-to-left closure of the next row's T determines the present T. The bottom row seeds R with the start; the top row seeds T with the terminal site. Require R and T to be disjoint, which is exactly absence of a common path.

Every blocked site must have a private witness route. This is equivalent to a predecessor in R (left or below) and a successor in T (right or above). Indeed both open paths concatenate through that site, with no other blocked site. The predecessor requirements for the upper row and successor requirements for the lower row are therefore checked on their adjacent pair. At the top and bottom the missing neighbors are zero. This gives a finite directed state graph for each width. Each accepted row sequence of masks labels *exactly one* minimal cut, because R and T are uniquely determined by B and the two boundary seeds. Endpoint cuts are counted separately.

Give a transition weight equal to the upper row's blocker count. Let d_b(v) be the maximum blocker total after row b ending at state v. The finite certificate below finds a potential H with d_b0(v)≤s b0+H(v) and H(v')≥H(v)+weight(v,v')−s for **every** relevant transition. If max over terminal H is c, induction gives d_b≤sb+c for all b≥b0. For the lower bound the certificate finds an optimal accepted row sequence at b0 that visits a state with a repeatable transition to itself of weight s. Repeating that row makes every later optimum, without losing any private order. For example the a=5 base pattern from bottom to top has rows `....#., ..#.#., .#..#., .#.#.., #.....`; the middle row can be repeated. The certificates have 55,144,377 live states at the three widths, respectively. They check finitely many local inequalities, not finitely many candidate heights.

Ordinary addition with the same transfer counts **all** minimal cuts. Including endpoint singletons, the a=3 counts at b=0,1,… start 4,8,22,65,159,344,693; a=4 starts 5,12,39,159,521,1500,4079. The code also certifies their exact rational generating functions: arrays P and Q list coefficients in increasing order and define P(z)/Q(z). After verifying initial coefficients, checking D+1 consecutive zero residuals proves the identity forever: the residual is a fixed linear functional of the D-dimensional integer transfer, plus one constant coordinate for endpoint cuts, so Cayley–Hamilton gives a recurrence of order at most D+1. At a=4 the total number of cuts grows rapidly even though the largest one grows by only one per added row.

### Three archive tools
- [Gilbreath's cap-four max-plus transfer](https://github.com/eliottcassidy2000/math/blob/6543f22409f33e8c543114dab6fde5da47985155/research/gilbreath_cap_four_joint_seven_wheel_exact_affine_length_20261214.md): the fixed local state distinguishes exact affine length from sampled improvement. Here the inductive potential is the corresponding all-height certificate.
- [Staircase erasures and the Vitali relation](https://github.com/eliottcassidy2000/math/blob/5e1a139b5e234f57a07fa7c85466f226e01c9ca4/05-knowledge/results/micro_macro_descent_atlas_20261205/SECOND-DIFFERENCES-STAIRCASE-ERASURES-AND-VITALI-ORBITS.md): keep the address of what an erasure changes. A blocked site's private witness, not just its position count, certifies minimality.
- [The lonely-runner Farey rung](https://github.com/eliottcassidy2000/math/blob/23ebc1432efbd07ca315efcd8d195f43ce72254f/05-knowledge/hypotheses/HYP-3732-covering-min-farey-rung-geometry-invariant.md): stretching a height can be exactly linear on a named rung without making every chart equivalent. The repeatable row is a marked witness, not a claim about all optimal cuts.

## Standalone replay

```js
function graph(w){
 const lim=1<<w,F=lim-1, pop=x=>{let c=0;for(;x;x&=x-1)c++;return c;};
 const A=[];for(let c=0;c<lim;c++)for(let r=0;r<lim;r++)for(let t=0;t<lim;t++)if(!(c&r||c&t||r&t))A.push([c,r,t,pop(c)]);
 const f=(q,c,rev=false)=>{let x=q&~c;for(let j=0;j<w;j++)x|=(rev?x>>>1:x<<1)&~c&F;return x;};
 const S=[],Z=[],E=A.map(()=>[]),rev=A.map(()=>[]);
 for(let i=0;i<A.length;i++){const [c,r,t]=A[i];if(!(c&1)&&r===f(1,c)&&!(c&~(r<<1)))S.push(i);
 if(!(c&(lim>>1))&&t===f(lim>>1,c,true)&&!(c&~(t>>>1)))Z.push(i);
 for(let j=0;j<A.length;j++){const [d,s,u]=A[j];if(s===f(r,d)&&t===f(u,c,true)&&!(d&~(r|(s<<1)))&&!(c&~(u|(t>>>1)))){E[i].push(j);rev[j].push(i);}}}
 const go=(root,E)=>{let q=root.slice(),R=new Set(q);for(let i=0;i<q.length;i++)for(let j of E[q[i]])if(!R.has(j)){R.add(j);q.push(j);}return R;};
 const R=go(S,E),Q=go(Z,rev),valid=A.map((_,i)=>R.has(i)&&Q.has(i));
 return {A,S,Z,E:E.map((l,i)=>valid[i]?l.filter(j=>valid[j]):[]),valid};
}

const cases=[
 {w:4,L:1,b0:3,C:1,early:[1,2,4],Q:[1,-7,20,-30,25,-11,2],P:[4,-20,46,-49,4,27,-15,2]},
 {w:5,L:1,b0:5,C:3,early:[1,2,5,5,6],Q:[1,-13,74,-243,510,-715,678,-429,173,-40,4],P:[5,-53,253,-675,974,-439,-804,1454,-1004,335,-50,3]},
 {w:6,L:2,b0:4,C:0,early:[1,2,6,6]}
];
for(const {w,L,b0,C,early,Q,P} of cases){
 const {A,S,Z,E,valid}=graph(w);
 let dp=A.map(()=>-Infinity), pump=A.map(()=>-Infinity), counts=A.map(()=>0n);
 const loop=E.map((row,i)=>row.includes(i)&&A[i][3]===L);
 for(const i of S)if(valid[i]){dp[i]=A[i][3];counts[i]=1n;if(loop[i])pump[i]=dp[i];}
 const vec=[],tot=[],pmax=[];
 const D=valid.filter(Boolean).length;
 for(let b=0;b<Math.max(19,D+2+(P?.length??0));b++){
  vec.push(dp);pmax.push(Math.max(...Z.map(i=>pump[i])));tot.push(Z.reduce((s,i)=>s+counts[i],2n));
  const x=A.map(()=>-Infinity),y=x.slice(),z=A.map(()=>0n);
  for(let i=0;i<E.length;i++)for(const j of E[i]){
   x[j]=Math.max(x[j],dp[i]+A[j][3]);y[j]=Math.max(y[j],pump[i]+A[j][3]);z[j]+=counts[i];
  }
  for(let i=0;i<A.length;i++)if(loop[i])y[i]=Math.max(y[i],x[i]);
  dp=x;pump=y;counts=z;
 }
 const H=A.map((_,i)=>Math.max(...vec.slice(b0,19).map((v,j)=>v[i]-L*(b0+j))));
 if(E.some((l,i)=>l.some(j=>H[j]<H[i]+A[j][3]-L)))throw [w,'invalid potential'];
 if(Math.max(...Z.map(i=>H[i]))!==C||pmax[b0]!==L*b0+C)throw [w,'bound or pumping witness'];
 if(!early.every((e,b)=>e===Math.max(...Z.map(i=>vec[b][i]))))throw [w,'early'];
 if(Q)for(let i=0;i<P.length+D+1;i++){
  const x=Q.reduce((s,q,j)=>s+BigInt(q)*(tot[i-j]??0n),0n);
  if(x!==BigInt(P[i]??0))throw [w,'count recurrence',i];
 }
 console.log({w,D,transitions:E.reduce((s,a)=>s+a.length,0),L,C,b0,counts:tot.slice(0,7).map(String)});
}

```
