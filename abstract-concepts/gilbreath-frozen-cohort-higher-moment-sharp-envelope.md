# Seven incoming moments recover the late frozen-cohort crossover

The exact [frozen twelve-mark cohort census](https://github.com/eliottcassidy2000/math/blob/77ef2c59f41c061ef2c7e38329858e7513ff0d1c/research/gilbreath-frozen-cohorts-all-crossovers-final-order.md) has the 0-hit cohort pass the 1-hit cohort at prime 33,331. Their sharp [two-moment intervals](https://github.com/eliottcassidy2000/math/blob/c62d5b6b8cc313538234c4a38e0aa2a5067122fe/research/littlewood-gilbreath-sharp-two-incoming-moment-clearance.md) overlap even through 200,000. Higher moments can be priced without optimizing over a different incoming law at every cutoff. Three moments first certify the 0-vs-1 lead at **184,523**; six certify it at **33,347**; seven recover **33,331** itself. Thus seven is the least number of consecutive incoming moments that certify that crossover on its actual first day, with the incoming masses and supports known.

## Cutoff-independent sharp envelope

The g-hit incoming count J is supported on 0,…,M with M=11−g. For a clean tail let h(j) be the complete-clearance chance for j named sites. For every r with j+r≤M,
```
(-1)^r Δ^r h(j) = Pr(first j clear and next r survive) ≥ 0.
```
This is inclusion-exclusion on the next r named sites. The same sign holds for order-r divided differences on arbitrary integer knots: insert a missing integer between the extreme knots, and use the convex combination of the two new divided differences obtained by dropping either extreme. Both new spans are smaller. Induct to consecutive knots.

Given moments 0 through d, a candidate supported at d+1 distinct integer knots has unique signed masses: take the expectation of the Lagrange fundamental polynomials using the supplied moments. If those masses are nonnegative they give a feasible law. Interpolate h on the same knots. The remainder is the signed divided difference of order d+1 times the nodal product. If that product has constant sign outside the knots on the integer grid, this law attains the bound for **every** clean tail. It is not necessary that the law be realizable by the earlier physical CRT phases.

In these particular cohorts, for every tested d<M, the upper-law knots are {0,M−d+1,…,M}, and the lower-law knots are {M−d,…,M}; the replay verifies nonnegative masses. The signs follow by counting how many factors are negative in the one gap of the upper formula or before the consecutive block in the lower formula. If d≥M the law itself is already fixed. The weights depend only on the cohort moments, not on the tail. The signed coefficient vectors of lower(g) minus upper(h) have all negatives before all positives in count order, so [the clean-tail TP₂ kernel](https://github.com/eliottcassidy2000/math/blob/b187fe17fec43501cc36ad88a006f0f3dc0fff17/research/gilbreath-clean-tail-total-positivity-and-two-cohort-reversals.md) makes each strict certified lead permanent.

## First certified prime cutoff (canonical clean tail starts after 359)

| Pair | Actual crossing | 3 moments | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 0 vs 1 | 33331 | 184523 | 45541 | 33967 | 33347 | 33331 | 33331 | 33331 | 33331 |
| 0 vs 2 | 1231 | 8317 | 3067 | 1709 | 1301 | 1237 | 1231 | 1231 | 1231 |
| 0 vs 3 | 547 | 2087 | 1181 | 811 | 631 | 569 | 547 | 547 | 547 |
| 1 vs 2 | 499 | 7127 | 2417 | 1249 | 821 | 613 | 521 | 499 | 499 |
| 1 vs 3 | 373 | 1759 | 1009 | 677 | 523 | 443 | 401 | 389 | 373 |
| 2 vs 3 | 313 (before clean tail) | 2371 | 1117 | 709 | 521 | 431 | 373 | 359 | 359 |

Known mass is included in comparing completion counts, not normalized away. At a cutoff where the lower and upper bounds overlap, there are genuinely compatible incoming laws with the corresponding uncertainty.

## Three independent archive lenses

- [The AP relation lattice study](https://github.com/eliottcassidy2000/math/blob/a6201249d76360c8b60786de05e51d30032f2dde/07-reflections/the-relation-lattice-LAP-has-maximal-kissing-number-additive-triples-macmini-S25.md): short-vector counts and the full weighted shell are different summaries; retaining more shell signs can change a certified bound. This does not resolve its lonely-runner extremality question.
- [Rational-square Mellin filter knots](https://github.com/eliottcassidy2000/math/blob/ecdf1c7efe8c63e43445bf90dc44a882387f86b1/05-knowledge/results/grh_single_filter_exact_rational_pair_and_width_premium_20261210.md): exact cancellation plus a boundary sign certificate are separate conditions, just as Lagrange weights must be feasible before an interpolation sign can certify a sharp bound.
- [Ferrers Hall–Smith ramp walk](https://github.com/eliottcassidy2000/math/blob/80c67cdd2a50467f59f24d4d5ebb5d4add8ac591/05-knowledge/results/tournament_ferrers_hall_smith_catalan_and_ramp_walk_20261210.md): ordered constraints permit an exact reduced state. Here only specially placed boundary knots suffice, rather than an arbitrary d+1-site compression.

## Exact JavaScript replay
```js
const run=()=> {

const U=[338,344,345,347,348,350,354,357,359,362,363];
const frozen=[[0,48550776],[1,1289040],[32,11634408],[33,225360],[256,2427384],[288,764856],[512,7704984],[513,201840],[544,763032],[768,512136],[800,78504]];
const E=[0,30,62,99,137,167,215,245,275,305,335,365], P=[];
for(let p=2;p<=185000;p++)if(P.every(q=>q*q>p||p%q))P.push(p);
const pc=n=>{let v=0;while(n){n&=n-1;v++;}return v;};
const full=(1<<U.length)-1;
const aOf=p=>p-new Set(E.map(x=>x%p)).size;
const legal=p=>U.reduce((m,u,i)=>m|((E.some(e=>(u-e)%p===0)?0:1)<<i),0);
let A=Array(full+1).fill(1n);
for(let p of P)if(p>223&&p<=359){
 const a=aOf(p),b=legal(p);
 A=A.map((v,s)=>v*BigInt(a-pc(s&b)));
}
const W=Array.from({length:4},()=>Array(U.length+1).fill(0n));
for(const [cleared,wt] of frozen){
 const m=full^cleared,Z=A.slice();
 for(let b=1;b<=full;b<<=1)if(b&m)
   for(let s=m;;s=(s-1)&m){if(!(s&b))Z[s]-=Z[s|b];if(!s)break;}
 for(let s=m;;s=(s-1)&m){W[pc(cleared)][pc(s)]+=BigInt(wt)*Z[s];if(!s)break;}
}



function forms(w,M,d){
 const ms=Array.from({length:d+1},(_,i)=>w.reduce((s,v,j)=>s+v*BigInt(j)**BigInt(i),0n));
 const G=(a,b)=>b?G(b,a%b):a, prod=x=>x.reduce((a,b)=>a*b,1n);let out={};
 const comb=(s,n)=>{
 if(s.length<d+1){for(let i=n;i<=M-d+s.length;i++)comb(s.concat(i),i+1);return;}
 const sign=new Set(Array.from({length:M+1},(_,i)=>Math.sign(s.reduce((p,j)=>p*(i-j),1)*(-1)**(d+1))));const ss=[...sign].filter(Boolean);if(ss.length!==1)return;
 let k=s.map(x=>{let den=prod(s.filter(z=>z!==x).map(z=>BigInt(x-z))),co=[1n];
 for(const z of s.filter(z=>z!==x)){let t=Array(co.length+1).fill(0n);co.forEach((v,j)=>{t[j]-=v*BigInt(z);t[j+1]+=v;});co=t;}
 return [x,co.reduce((a,v,i)=>a+v*ms[i],0n)*(den<0n?-1n:1n),den<0n?-den:den];});
 if(k.some(x=>x[1]<0n))return;let q=k.reduce((a,[,,v])=>a*v/G(a,v),1n),row=k.map(([i,w,v])=>[i,w*(q/v)]).filter(x=>x[1]);
 out[ss[0]>0?"lo":"hi"]={q,row};
 };comb([],0);if(!out.lo||!out.hi)throw Error("no form "+d+" "+M);return out;
}
const Ds=[3,4,5,6,7,8,9,10], B=Ds.map(d=>W.map((w,g)=>d<11-g?forms(w,11-g,d):{lo:{q:1n,row:w.map((x,i)=>[i,x]).filter(x=>x[1])},hi:{q:1n,row:w.map((x,i)=>[i,x]).filter(x=>x[1])}}));
for(const Q of B)for(let g=0;g<4;g++)for(let h=g+1;h<4;h++){
 const u=Q[g].lo,v=Q[h].hi,c=Array(12).fill(0n);
 for(const [i,w] of u.row)c[i]+=w*v.q;
 for(const [i,w] of v.row)c[i]-=w*u.q;
 let plus=false;
 for(const w of c){if(w>0n)plus=true;if(plus&&w<0n)throw Error("coefficient order");}
}
const F=Array(12).fill(0n);F[0]=1n;const ans=Ds.map(()=>({})), supp=B.map(Q=>Q.map(x=>[x.lo.row.map(y=>y[0]),x.hi.row.map(y=>y[0])]));
const val=x=>x.row.reduce((s,[j,w])=>s+w*F[j],0n);
for(const q of [359,...P.filter(x=>x>359)]){
 if(q>359){const a=BigInt(q-12);for(let j=11;j>0;j--)F[j]=F[j]*(a-BigInt(j))+F[j-1]*BigInt(j);F[0]*=a;}
 for(let i=0;i<Ds.length;i++){if(Object.keys(ans[i]).length===6)continue;const Q=B[i];for(let g=0;g<4;g++)for(let h=g+1;h<4;h++){const k=g+","+h;if(ans[i][k])continue;if(val(Q[g].lo)*Q[h].hi.q>val(Q[h].hi)*Q[g].lo.q)ans[i][k]=q;}}
}
return {Ds,ans,supp,W:W.map(z=>z.map(String))};

};
console.log(run().ans);
```
No prime occurrence or conjecture resolution follows from these completion rankings.
