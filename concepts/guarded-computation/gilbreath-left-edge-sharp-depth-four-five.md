# The exact left-edge deletion threshold at depths four and five

For d=4 and 5, the minimum size of a strictly increasing real catalogue forcing a constant strict first-comparison sign word on all (d+1)-subsets is exactly d+3: seven and eight labels respectively. This assumes the word on all subsets is the same; it says nothing about catalogues where some comparisons tie, about the number of reversals in a nonuniform catalogue, or about which consecutive primes a sieve selects. In fact, at arbitrary d≥5, K≥d+3 rules out a turn in the first four left comparisons. At d≥6 the later comparisons remain open here.

Use the absolute-difference triangle of increasing labels, with the ordinary positive gaps as the first row. A comparison of order r compares the first two entries in row r−1 before taking the absolute difference; it uses exactly the first r+1 labels. Thus the common word condition at order r is equivalent to requiring the sign on **every (r+1)-subset of the first K−d+r labels**. Such a subset can be padded on the right to length d+1; no extra tests or comparisons elsewhere in the triangle are assumed. The [depth-three cutoff](https://github.com/eliottcassidy2000/math/blob/e7e16be4d9ce90bdeb46fa122cb676f392636fbc/research/ramanujan-gilbreath-left-edge-six-label-cutoff-and-sharp-density.md) forces the first two directions to agree. Applying each proven depth to the corresponding prefix leaves only the final turn at the next depth: test ++− and −−+ at d=4, then +++− and −−−+ at d=5.

## Exact exclusion

Use the K−1 positive adjacent gaps as real variables. On each branch every array cell is a homogeneous integer linear form in the gaps. Before folding an internal difference, choose its sign and impose the corresponding strict linear inequality. Branches with zero internal differences need not be considered: all the marked comparisons are strict, so their signs and positive gaps persist on an open set. There are finitely many potential internal forms and each has a nonzero coefficient on its rightmost participating gap (it has a unique path to the rightmost input). An arbitrarily small perturbation avoids every one of their zero hyperplanes.

Each branch is tested by strict Fourier–Motzkin elimination. Pair every positive and negative occurrence of the eliminated coordinate using positive integer multipliers; these express exactly the requirement that every strict lower bound be below every strict upper bound. A zero form means 0>0 and rejects the branch. If a bound is missing on one side, that coordinate supplies no pair condition. All integer arithmetic uses safe-integer guards on coefficient products and differences, and gcd division is exact. This is a finite sign-and-cone certificate, not a bound on the magnitudes of tested gaps. The four forbidden words prune with 56, 128, 152 and 3,130 cone tests respectively.

## Sharpness

Reflect the [all-up proper-subsequence, reversed apex construction](https://github.com/eliottcassidy2000/math/blob/c816b9809f069516b917dfb1e61c0b814eaf5a19/research/gilbreath-sharp-d-plus-two-catalogue-rigidity.md) and append one sufficiently large label, as in the [first-only lower bound](https://github.com/eliottcassidy2000/math/blob/6ad28477ef844ce09ab4b717f36c7f9e92e3bd42/research/gilbreath-first-comparison-only-mixed-catalogues.md). Appending the outlier cannot change the earlier first comparisons because their cones stop before it. If the original span is S, the outlier beyond (d+2)S makes even the highest rightmost comparison up: each internal fold with the old prefix can cost at most S. The replay supplies explicit integer catalogues and tests every deletion. No converse applies to real prime-wall height.

## Three independent archive draws

- [Toothpick recurrences and reciprocal-support sidecar](https://github.com/eliottcassidy2000/math/blob/08f87934132b2706f4dcc1752f4da58227eab06a/05-knowledge/reference/CORE-PAPERS-RECIPROCAL-SEQUENCES.md): the toothpick automaton organizes dyadic stages, but support-harmonic mass forgets multiplicity. Here positive-proportional inequalities can likewise be collapsed only *after* the branch is fixed; collapsing folded forms across sign branches loses the test.
- [Ternary Golay rank-one centroid moment](https://github.com/eliottcassidy2000/math/blob/08f87934132b2706f4dcc1752f4da58227eab06a/05-knowledge/results/littlewood_ternary_golay_centroid_rank_one_second_moment_20261212.md): signed symmetry kills the first moment, while a quadratic moment recovers the coordinate line. The catalogue counterpart is to retain each lower/upper bound pair when projection forgets an internal coordinate; recording single bounds alone misses the obstruction.
- [Baer cyclotomic factorization replay](https://github.com/eliottcassidy2000/math/blob/08f87934132b2706f4dcc1752f4da58227eab06a/05-knowledge/results/baer_cyclotomic_factorization.out): the factorization Φ₃(x²)=Φ₃(x)Φ₆(x) distinguishes two factors hidden by a single substituted polynomial. Analogously, replacing |L| by an unsigned equality loses the two linear chambers unless both signs are considered.

## Node.js replay

```js
function subsets(n,k){
 const out=[]; function f(a,i){
 if(a.length===k){out.push(a);return;}
 for(;i<=n-k+a.length;i++)f([...a,i],i+1);
 } f([],0);return out;
}
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a);}
function safe(a){if(!Number.isSafeInteger(a))throw Error("unsafe integer");return a;}
function normal(v){let g=v.reduce(gcd,0);return g>1?v.map(x=>x/g):v;}
function feasible(rows){
 while(rows.length){
  const n=rows[0].length;if(!n)return false;
  let best=Infinity,i=0;
  for(let j=0;j<n;j++){let p=0,m=0;for(const a of rows){p+=a[j]>0;m+=a[j]<0;}if(p*m<best){best=p*m;i=j;}}
  const p=[],m=[],z=[],seen=new Set(),drop=v=>v.filter((_,j)=>j!==i);
  function put(v){v=normal(v);if(!v.some(Boolean))return false;const key=v.join();if(!seen.has(key)){seen.add(key);z.push(v);}return true;}
  for(const a of rows){
   if(a[i]>0)p.push(a);else if(a[i]<0)m.push(a);else if(!put(drop(a)))return false;
  }
  for(const a of p)for(const b of m){
   const g=gcd(a[i],b[i]),ap=a[i]/g,bp=b[i]/g;
   if(!put(drop(b.map((v,j)=>safe(safe(v*ap)-safe(a[j]*bp))))))return false;
  }
  rows=z;
 }
 return true;
}
function run(d,K,signs){
 const checks=Array.from({length:d-1},(_,k)=>subsets(K-d+k+2,k+3).map(I=>[k,I])).flat();
 checks.sort((a,b)=>a[1].at(-1)-b[1].at(-1)||a[0]-b[0]||a[1].join().localeCompare(b[1].join()));
 const len=K-1, vector=f=>Array.from({length:len},(_,i)=>f(i));
 const pos=vector(i=>vector(j=>+(i===j))), diff=(a,b)=>a.map((v,i)=>v-b[i]), scale=(a,s)=>a.map(v=>v*s);
 const known=new Map(pos.map(a=>[a.join(),1]));let tests=0;
 function add(v,s,rows,next){
  v=normal(v);const k=v.join(),rk=scale(v,-1).join();
  if(known.has(k))return known.get(k)===s&&next(rows);
  if(known.has(rk))return known.get(rk)===-s&&next(rows);
  const candidate=[...rows,scale(v,s)];tests++;
  if(!feasible(candidate))return false;
  known.set(k,s);const result=next(candidate);known.delete(k);return result;
 }
 function test(h,rows){
  if(h===checks.length)return true;
  const [k,I]=checks[h],a=I.slice(1).map((u,i)=>vector(j=>+(I[i]<=j&&j<u)));
  function peel(values,rs){
   const ds=values.slice(1).map((x,i)=>diff(x,values[i]));
   if(ds.length===1)return add(ds[0],signs[k],rs,z=>test(h+1,z));
   function choose(i,abs,z){
    if(i===ds.length)return peel(abs,z);
    return [1,-1].some(s=>add(ds[i],s,z,y=>choose(i+1,[...abs,scale(ds[i],s)],y)));
   }
   return choose(0,[],rs);
  }
  return peel(a,rows);
 }
 return [test(0,pos),tests];
}
function witness(d){
 const B=2**(d+2),y=Array.from({length:d},(_,i)=>B**i);
 y.push((d-0.5)*y.at(-1));const span=y.at(-1);
 const x=y.reverse().map(v=>span-v);x.push((d+2)*span+1);
 for(const I of subsets(d+2,d+1)){
  const t=I.map(i=>x[i]);let a=t.slice(1).map((v,i)=>v-t[i]),j=0;
  while(a.length>1){
   if(Math.sign(a[1]-a[0])!==(j++===d-2?1:-1))throw Error("witness");
   a=a.slice(1).map((v,i)=>Math.abs(v-a[i]));
  }
 }
 return x;
}
for(let d=4;d<=5;d++){
 const result=[1,-1].map(s=>run(d,d+3,[...Array(d-2).fill(s),-s]));
 if(result.some(r=>r[0]))throw Error("survival");
 console.log(d,result,witness(d));
}
```
