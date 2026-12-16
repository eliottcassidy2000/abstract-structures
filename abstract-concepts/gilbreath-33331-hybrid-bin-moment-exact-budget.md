# Hybrid histogram-bin and moment reads at the 33,331 crossover

The [consecutive moment envelope](https://github.com/eliottcassidy2000/abstract-structures/blob/6a4d60079825d0c0e5cf120345cfcc8d929f2b55/abstract-concepts/gilbreath-frozen-cohorts-all-order-sharp-moment-envelopes.md) needs six moments from the 0-hit winner and seven from the 1-hit runner-up. [The named-bin experiment](https://app.slack.com/archives/C0CR5PHT4LR/p1797417117661059) needs sixteen reads at this crossover. This combines the instruments.

**Result.** A read can fix either one named histogram bin or one of the first \(d\) moment values, where moments must form an initial segment. Cohort totals are already known. Certification at cutoff 33,331 requires at least **six reads on the winner and seven on the runner-up**, even when the other histogram is fully known. This is sharp among competing *integer histograms*. The thirteen-read optimum also has a genuinely mixed implementation: read bin **11** plus moments **1–5** from the winner, and bin **10** plus moments **1–6** from the runner-up. This does not restrict the alternative histograms to be physically realizable CRT prefixes, and does not test menus that skip a low moment but keep a higher one.

## Upper and lower certificates

Once the named bins are read, subtract their mass and moment contributions. The remaining moments are on the finite *sparse* grid \(H\) of unread bins. The same signed moment-curve facets apply on this grid: the node polynomial need only have constant sign on \(H\), not on removed nodes. For each read count compute the best lower envelope for cohort 0 and best upper envelope for cohort 1. The read budgets decouple until the final exact comparison. On these data both best envelopes at budgets six and seven are uniquely attained by the pure moment menus, but replacing each highest moment with the indicated terminal bin still certifies the crossover.

To rule out cheaper menus even for integer histograms, take a real extremizer \(W^*\) with pivot support \(A\subseteq H\) of size \(d+1\), and blend it with the true integer histogram \(W\) at weight \(10^{-20}\) on \(W\). Round every nonpivot unread component downward to the nearest integer in its original congruence class modulo the Vandermonde determinant \(D=\prod_{i<j,\ i,j\in A}(j-i)\). Restore the pivot entries via the moment equations, starting from \(W\). Specifically, if \(L_i\) is the cardinal polynomial at pivot \(i\), then the restored entry is
\[
 W_i+\sum_{j\in H\setminus A}(W_j-W'_j)L_i(j).
\]
The denominator of \(L_i(j)\) divides \(D\), so these restored entries are integers and all moments through \(d\) agree exactly. Read bins are never changed. Nonnegativity and the direction of the counterexample are checked for every menu below the stated componentwise minimum. There are 2,772 such menus on cohort 0 and 3,384 on cohort 1 (degenerate menus carrying redundant moments are omitted, since fewer queries give the same summary). All fail even against the other cohort's exact law. No floating-point arithmetic enters the comparison.

### Replay

Construct \(W,P\) using the initial block of the [two-moment replay](https://github.com/eliottcassidy2000/math/blob/04f6187e3abd1a8532b25c8a7f7214589cd26e69/research/ramanujan-gilbreath-frozen-cohorts-sharp-two-moment-completion-envelopes.md#replay), stopping at the definition of function lowhigh. Continue with the following.

```js

const cap=33331, f=Array(12).fill(0n);f[0]=1n;
for(const p of P)if(p>359&&p<=cap)
 for(let j=11;j>=0;j--)f[j]=BigInt(p-12-j)*f[j]+(j?BigInt(j)*f[j-1]:0n);
const cmp=(a,b)=>a.num*b.den>b.num*a.den?1:(a.num*b.den<b.num*a.den?-1:0);
const best=[];
for(let g=0;g<2;g++){
 const M=11-g, n=M+1, max=(1<<n)-1, rcv=Array.from({length:max+1},(_,m)=>Array.from({length:n},(_,i)=>i).filter(i=>m>>i&1));
 const t=Array.from({length:max+1},()=>0n);
 for(let h=1;h<=max;h++){const i=rcv[h][0];t[h]=t[h^(1<<i)]+W[g][i]*f[i];}
 const cache=new Map();
 function get(R){
  if(cache.has(R))return cache.get(R);
  const A=rcv[R], pn=[],pp=[];
  for(let i=0;i<n;i++){
   const p=A.reduce((s,j)=>s*(i-j),1);
   if(p<0)pn.push(i);if(p>0)pp.push(i);
  }
  const nb=pn.reduce((s,j)=>s|(1<<j),0),pb=pp.reduce((s,j)=>s|(1<<j),0);
  let den=1n, parts=[];
  for(const i of A){
   let delta=A.filter(j=>j!==i).reduce((p,j)=>p*BigInt(i-j),1n),sgn=delta<0n?-1n:1n;
   delta*=sgn;den*=delta;
   const V=Array.from({length:n},(_,k)=>sgn*A.filter(j=>j!==i).reduce((p,j)=>p*BigInt(k-j),1n));
   parts.push({i,delta,V});
  }
  const result={den,nb,pb,parts};
  cache.set(R,result);return result;
 }
 function envelope(H,d,lower){
  if(d>=rcv[H].length-1)return {num:t[max],den:1n,A:rcv[H]};
  const needNonnegative=lower===(d%2===1);
  for(let R=H;R;R=(R-1)&H)if(rcv[R].length===d+1){
   const {den,nb,pb,parts}=get(R);
   if(H&(needNonnegative?nb:pb))continue;
   const nums=[];
   for(const {i,delta,V} of parts){
     const b=rcv[H].reduce((a,j)=>a+W[g][j]*V[j],0n);
     if(b<0n)break;nums.push([i,b*(den/delta)]);
   }
   if(nums.length!==d+1)continue;
   return {num:den*t[max^H]+nums.reduce((a,[i,b])=>a+b*f[i],0n),den,A:rcv[R]};
  }
  throw Error('no facet');
 }

 function rounded(H,d,lower){
   const en=envelope(H,d,lower);
   if(d>=rcv[H].length-1)return {num:t[max],den:1n};
   const A=en.A,R=A.reduce((s,j)=>s|(1<<j),0),P=get(R).parts;
   const det=A.reduce((s,i,k)=>s*A.slice(0,k).reduce((u,j)=>u*BigInt(i-j),1n),1n);
   const floor=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b);
   const V=W[g].slice(0,n), unp=rcv[H^R], s=10n**20n;
   for(const j of unp)V[j]=W[g][j]+det*floor((1n-s)*W[g][j],s*det);
   for(const {i,delta,V:L} of P){
    const drift=unp.reduce((a,j)=>a+(W[g][j]-V[j])*L[j],0n);
    if(drift%delta!==0n)throw Error("divisibility");
    V[i]=W[g][i]+drift/delta;
   }
   if(V.some(x=>x<0n))throw Error("rounding positivity");
   for(let r=0;r<=d;r++)if(V.reduce((s,v,j)=>s+(v-W[g][j])*BigInt(j)**BigInt(r),0n)!==0n)throw Error("moment rounding");
   return {num:V.reduce((s,v,j)=>s+v*f[j],0n),den:1n};
 }
 const cur=Array(n).fill(null),ties=Array(n).fill(0),mix=Array(n).fill(null);let failures=0;
 const goal=W[1-g].reduce((s,x,j)=>s+x*f[j],0n);

 for(let H=1;H<=max;H++){
   const h=rcv[H].length;
   for(let d=0;d<h;d++){
    const k=n-h+d, v={...envelope(H,d,g===0),d,bins:rcv[max^H]};

    if(k<=(g===0?5:6)){const y=rounded(H,d,g===0).num;if(g===0?y>goal:y<goal)throw Error("integer witness failed at "+[g,k]);failures++;}
    if(v.bins.length&&(!mix[k]||cmp(v,mix[k])===(g===0?1:-1)))mix[k]=v;
    const s=cur[k]?cmp(v,cur[k]):(g===0?1:-1);

    if(s===(g===0?1:-1)){cur[k]=v;ties[k]=1;}
    else if(!s)ties[k]++;
   }
 }
 best.push({cur,ties,mix,failures});
}
const feasible=[];
for(let i=0;i<best[0].cur.length;i++)for(let j=0;j<best[1].cur.length;j++)
 if(cmp(best[0].cur[i],best[1].cur[j])>0)feasible.push([i,j]);
const pareto=feasible.filter(([i,j])=>!feasible.some(([u,v])=>u<=i&&v<=j&&(u<i||v<j)));
const w=pareto.map(([i,j])=>[best[0].cur[i],best[1].cur[j]].map(({d,bins,A})=>({d,bins,A})));
const res={pareto,w,failures:best.map(b=>b.failures),mixedAtOpt:[cmp(best[0].mix[6],best[1].cur[7])>0,cmp(best[0].cur[6],best[1].mix[7])>0],ties:pareto.map(([i,j])=>[best[0].ties[i],best[1].ties[j]])};

const desc=({d,bins,A})=>({d,bins,A});
res.bestMixed=[desc(best[0].mix[6]),desc(best[1].mix[7])];
res.bothMixed=cmp(best[0].mix[6],best[1].mix[7])>0;

if(JSON.stringify(res.pareto)!=="[[6,7]]"||
   JSON.stringify(res.failures)!=="[2772,3384]"||!res.bothMixed||
   JSON.stringify(res.bestMixed.map(x=>[x.d,x.bins]))!=="[[5,[11]],[6,[10]]]")throw Error(JSON.stringify(res));
console.log(res);
```


## All six first timings visible from cap 359

The same hybrid instrument needs **35 reads total** to certify all six timings simultaneously. There are now **two** optimal read-count allocations across the four cohorts: \((8,10,9,8)\) and \((9,10,9,7)\). Thus mixing instruments changes the possible allocation, but not the total relative to either the pure-prefix-moment or pure-bin optimum. A genuinely mixed menu at the first allocation reads moments 1–6 and bins 10,11 for cohort 0, and uses pure moment menus for the other cohorts. At the second allocation there is a witness using only bins 3–11 on cohort 0 and bins 0–6 on cohort 3, with pure moments on cohorts 1 and 2.

The proof is a compatibility census that uses **one common summary per cohort**. The six cutoffs are 33331, 1231, 547, 499, 373 and 359 in pair order. For each candidate menu compute its lower and upper objective on the three relevant cutoffs. Discard it if it fails even against one other true histogram. Then test retained menus pairwise with their correct cutoff-specific objectives, trying allocations in increasing total cost. For the integer lower bound use rounded feasible histograms instead of fractional extrema. This can only allow additional menus in the necessary comparison: a certified order still requires the two competing integer witnesses to be in that order. The count and the two minimal allocations agree for the fractional and integer runs. The explicit winning menus satisfy the original rational envelopes, so they work even against arbitrary real histograms of the same moments and named bins.

Replay using the same \(W,P\) preamble as above, followed by the following code. Run the block with integer=false for sufficiency and integer=true for the integer necessary test.

```js
function run(integer){

const trials=[[[0,1],33331],[[0,2],1231],[[0,3],547],[[1,2],499],[[1,3],373],[[2,3],359]];
const F=[], f=Array(12).fill(0n);f[0]=1n;
for(const p of [359,...P.filter(p=>p>359&&p<=33331)]){
 if(p>359)for(let j=11;j>=0;j--)f[j]=BigInt(p-12-j)*f[j]+(j?BigInt(j)*f[j-1]:0n);
 const k=trials.findIndex(r=>r[1]===p);if(k>=0)F[k]=f.slice();
}
const val=(H,den,p)=>[H.reduce((s,[j,z])=>s+z*p[j],0n),den];
const gt=([a,b],[c,d])=>a*d>b*c;
const all=[];
for(let g=0;g<4;g++){
 const M=11-g,n=M+1,max=(1<<n)-1;
 const rs=Array.from({length:max+1},(_,m)=>Array.from({length:n},(_,i)=>i).filter(i=>m>>i&1));
 const by=Array.from({length:n},()=>[]), trialsG=trials.map(([p],k)=>p.includes(g)?[k,p[0]===g,p[0]===g?p[1]:p[0]]:null).filter(Boolean);
 const actual=trialsG.map(([k,l,h])=>val(W[h].map((x,j)=>[j,x]),1n,F[k]));
 const cache=new Map();
 function get(R){
  if(cache.has(R))return cache.get(R);
  const A=rs[R];
  let nb=0,pb=0;
  for(let i=0;i<n;i++){
   const p=A.reduce((s,j)=>s*(i-j),1);
   if(p<0)nb|=1<<i;if(p>0)pb|=1<<i;
  }
  let den=1n,parts=[];
  for(const i of A){
   const b=A.filter(j=>j!==i);
   let delta=b.reduce((p,j)=>p*BigInt(i-j),1n),sgn=delta<0n?-1n:1n;
   delta*=sgn;den*=delta;
   parts.push([i,delta,Array.from({length:n},(_,k)=>sgn*b.reduce((p,j)=>p*BigInt(k-j),1n))]);
  }
  const v={den,nb,pb,parts};cache.set(R,v);return v;
 }
 function env(H,d,lower){
  const nonneg=lower===(d%2===1), h=rs[H].length;
  if(d>=h-1)return [W[g].map((v,j)=>[j,v]),1n,0];
  for(let R=H;R;R=(R-1)&H)if(rs[R].length===d+1){
   const {den,nb,pb,parts}=get(R);
   if(H&(nonneg?nb:pb))continue;
   const nums=[];
   for(const [i,delta,V] of parts){
    const b=rs[H].reduce((a,j)=>a+W[g][j]*V[j],0n);
    if(b<0n)break;nums.push([i,b*(den/delta)]);
   }
   if(nums.length===d+1)return [[...nums,...rs[max^H].map(j=>[j,W[g][j]*den])],den,R];
  }
  throw Error("no facet");
 }

 function integerWitness(H,d,lower){
  const [hist,den,R]=env(H,d,lower);
  if(!R)return [hist,den];
  const A=rs[R], non=rs[H^R], s=10n**20n;
  const det=A.reduce((z,i,k)=>z*A.slice(0,k).reduce((v,j)=>v*BigInt(i-j),1n),1n);
  const floor=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b);
  const V=W[g].slice(0,n);
  for(const j of non)V[j]=W[g][j]+det*floor((1n-s)*W[g][j],s*det);
  for(const [i,delta,L] of get(R).parts){
   const D=non.reduce((z,j)=>z+(W[g][j]-V[j])*L[j],0n);
   if(D%delta)throw Error("not an integer");
   V[i]=W[g][i]+D/delta;
  }
  if(V.some(x=>x<0n))throw Error("negative");
  for(let r=0;r<=d;r++)if(V.reduce((z,x,j)=>z+(x-W[g][j])*BigInt(j)**BigInt(r),0n))throw Error("wrong moment");
  return [V.map((v,j)=>[j,v]),1n];
 }
 for(let H=1;H<=max;H++)for(let d=0,h=rs[H].length;d<h;d++){
  const cost=n-h+d;
  if(cost===n-1&&(H!==max||d!==n-1))continue;
  const make=integer?integerWitness:env;
  const low=make(H,d,true),high=make(H,d,false);
  const v=Array(6).fill(null);let ok=true;
  for(let l=0;l<trialsG.length;l++){
   const [k,w]=trialsG[l];v[k]=val(...(w?low:high).slice(0,2),F[k]);
   if(w?!gt(v[k],actual[l]):!gt(actual[l],v[k])){ok=false;break;}
  }
  if(ok)by[cost].push({d,bins:rs[max^H],v});
 }
 all.push(by);
}
const sizes=all.map(a=>a.map(x=>x.length));
let sol=null;
function compatible(g,menu,A){
 for(let k=0;k<6;k++){
  const [i,j]=trials[k][0];
  if(i===g&&A[j]&&!gt(menu.v[k],A[j].v[k]))return false;
  if(j===g&&A[i]&&!gt(A[i].v[k],menu.v[k]))return false;
 }
 return true;
}
function find(c){
 const order=[0,1,2,3].sort((i,j)=>all[i][c[i]].length-all[j][c[j]].length), A=[];
 function go(t){
  if(t===4)return true;
  const i=order[t];for(const m of all[i][c[i]])if(compatible(i,m,A)){A[i]=m;if(go(t+1))return true;A[i]=null;}
  return false;
 }
 return go(0)?A.map(({d,bins})=>({d,bins})):null;
}
const wins=[];
for(let b=0;b<=38&&!wins.length;b++)
 for(let a=0;a<=11;a++)for(let c=0;c<=10;c++)for(let d=0;d<=9;d++){
  const e=b-a-c-d;if(e<0||e>8)continue;
  const v=[a,c,d,e], w=find(v);if(w)wins.push({v,w});
 }
const res={sizes,wins};

return res;
}
for(const i of [false,true]) {
 const r=run(i);
 if(JSON.stringify(r.wins.map(x=>x.v))!=="[[8,10,9,8],[9,10,9,7]]")throw Error(JSON.stringify(r));
 console.log(i,r.wins);
}
```
