# A single admissible kink gives any dyadic Gilbreath pulse period

[Cauchy's admissible quadratic launch](https://github.com/eliottcassidy2000/math/blob/c4c3db07dc2c6697385d359f6090c8f5b1e839d4/research/cauchy-gilbreath-admissible-quadratic-synchronizer-classification-eight-gaps.md) gives an eventual steady pulse. Delaying a single unit kink gives a different object: **any dyadic period q≥2, with isolated unit pulses at exactly that spacing**, while keeping *every finite prefix* of the corresponding prime-offset pattern admissible. The congruence sieve is exact in this family and checks only 3 and 5.

## Moving-boundary calculation

Let d be a positive power of two, a≥1, and e=±1. For i≥0 and q a power of two at least 2, set
```
g_i = a + d i + e · 1_(i≥q)
A_k = 2 a k + d k(k−1) + 2e max(0,k−q).
```
The g_i are positive, and A_k is the sum of the first k doubled gaps. The first differences of g_i are d except for one d+e at position q−1; they are all nonnegative, including the falling kink when d=1. The second absolute differences are binary forever. Thus every new-only apex from the third half-gap onward is its parity. At depth j≥2 the affine ramp makes no contribution to parity, and the kink contributes the tail of Pascal row j, congruent to binomial(j−1,q−1) modulo 2 (zero for j<q). Since q−1 has all low bits set, Lucas's theorem gives exactly 1 when j≡0 mod q. In one-based append time these pulses are q+1, 2q+1, 3q+1, … . The first two moving boundary entries are a and d.

## Exact local classification

For odd p both pieces have leading coefficient d≠0. Put L=2a−d. The two quadratic values are d k²+L k and d k²+(L+2e)k−2eq. Completing each square, their vertex values differ by
```
v_right − v_left = −e(2q + (L+e)/d).
```
After shifting and dividing by d, the union of their full images is the set of squares (including zero) together with a translate by δ=(v_right−v_left)/d. If δ=0 it misses every nonsquare. If δ≠0 the number of simultaneous misses is
```
(p−3 + χ(δ) + χ(−δ))/4.
```
Indeed, over x≠0,δ expand (1−χ(x))(1−χ(x−δ))/4 and use the elementary correlation Σχ(x(x−δ))=−1 (count (2x−δ−2y)(2x−δ+2y)=δ²). For every p≥7 the number is positive. At p=2 all offsets are even. Therefore the only tests are 3 and 5, taking the **actual** finite left image k=0,…,q and the full right image. Testing full left at 5 can be excessive when q=2. This is necessary for admissibility of every finite prefix: any fully occupied residue system is already witnessed by a finite prefix.

In particular, choose d=1, e=+1, and the positive representative a≡−q mod 15 in [1,15]; the vertices coincide modulo 3 and 5, with no large primorial in the launch cap. The sharper exact sieve for q≡2,4,8,1 mod 15 gives the least positive rising a as 1,8,4,2 respectively, including q=2 by its explicit truncated left test. Thus the launch cap can be bounded by 8 independently of q.

## Exact prime census and its limit

Through 10,000,000, the admitted period-2 family gives ten longest runs of six half-gaps. The earliest starts at 337277 and has half-gaps (1,2,4,5,6,7); its moving boundary is (1,1,1,0,1,0). Period 4 has sixteen longest runs of five half-gaps, first at 154079. No q≥8 reaches its first marked pulse in this census. The search has no cap on a,d,q: the first two half-gaps determine a,d, and the first nonzero deviation from the ramp determines q,e. A run counts only once the kink has been seen.

The [diagonal maximum rule](https://github.com/eliottcassidy2000/math/blob/48ccec2cdab1b20330ab2e31fdcdfdc682596d7c/research/erdos-gilbreath-diagonal-maxima-linear-synchronizer.md) can use these pulses once the initial two moving entries have passed. For instance, the run starting at 337277 takes every width-two moving suffix of cap three to binary by append five, using the ones at appends two and five. For a general finite pattern, Dickson's conjecture would give literal consecutive-prime copies: assign each unmarked position a distinct guard prime larger than the span, fix a starting residue by CRT so each unmarked position is divisible by its guard, and apply the conjecture to the marked linear forms in that progression. Admissibility provides the no-fixed-prime condition; at a guard prime all marked offsets remain nonzero. This is conditional and does not place any such run after a prescribed prime-2 state.

## Three archive transfers

* [April frustration layers](https://github.com/eliottcassidy2000/math/blob/7c8e7b14e95ddb5927ffa1ed9780c77512e35254/07-reflections/frustration-propagation-formula.md): keep the new/old interaction in a separate ledger. Here the overlap of the two *omitted* residue sets is the ledger that lets two local windows share one sieve restriction.
* [August cone's one-row certificate](https://github.com/eliottcassidy2000/math/blob/a35be3ddef9f38146601858727cfe5eb6712523a/01-canon/theorems/THM-3332-s-cone-one-row-certificate-32768-closures-and-the-256-floor-point.md): after the feed switches, certify a small exact boundary state before evolving the larger triangle. Here the second-difference row being binary is what legitimizes the full integer pulse read.
* [Sparse rooted quartic bank](https://github.com/eliottcassidy2000/math/blob/0938d0b769de9b230c2a98d1054c1881bb30e7a6/05-knowledge/results/euler_rooted_quartic_star_circulants_optimal_relative_distance_20261212.md): a sparse regularly addressed read need not lose the controlling mode. Here Lucas selects the exact marked depths; average pulse density would not certify the first admissible cooling date.

## Replay
```js

const mod=(a,p)=>((a%p)+p)%p;
function ok(a,d,q,e){
 for(const p of [3,5]){
 const set=new Set;
 for(let i=0;i<p;i++){
   const z=2*a*i+d*i*(i-1);
   if(i<=q)set.add(mod(z,p));set.add(mod(z+2*e*(i-q),p));
 }
 if(set.size===p)return false;
 }
 return true;
}
function scan(L=10000000){
 const sieve=new Uint8Array(L+1), P=[];
 for(let p=3;p<=L;p+=2)if(!sieve[p]){
  P.push(p);if(p*p<=L)for(let k=p*p;k<=L;k+=2*p)sieve[k]=1;
 }
 const rows={};
 const pow2=x=>x>0&&Number.isInteger(Math.log2(x));
 for(let j=1;j+2<P.length;j++){
  const a=(P[j]-P[j-1])/2,d=(P[j+1]-P[j])/2-a;
  if(!pow2(d))continue;
  let q=2;
  while(j+q<P.length&&(P[j+q]-P[j+q-1])/2===a+d*q)q++;
  if(j+q>=P.length||!pow2(q))continue;
  const e=(P[j+q]-P[j+q-1])/2-a-d*q;
  if(Math.abs(e)!==1||!ok(a,d,q,e))continue;
  let k=q+1;
  while(j+k<P.length&&(P[j+k]-P[j+k-1])/2===a+d*k+e)k++;
  let R=rows[q]??(rows[q]={best:0,count:0});
  if(k>R.best){R.best=k;R.count=0;R.examples=[];}
  if(k===R.best){R.count++;if(R.examples.length<3)R.examples.push([P[j-1],a,d,e]);}
 }
 return rows;
}
function edge(a,d,q,e,n){
 let row=Array.from({length:n},(_,i)=>a+d*i+(i>=q?e:0)),x=[];
 while(row.length){
  x.push(row[0]);row=row.slice(1).map((v,i)=>Math.abs(v-row[i]));
 }
 return x;
}
function checks(){
 let total=0;
 for(let q of [2,4,8,16,32])for(let d of [1,2,4,8,16])for(let a=1;a<=40;a++)for(let e of [-1,1])if(ok(a,d,q,e)){
  const n=4*q+1,B=edge(a,d,q,e,n);
  for(let j=2;j<n;j++)if(B[j]!==+(j%q===0))throw Error("pulse");
  for(let p=3;p<=n+1;p+=2){
   let prime=true;for(let l=3;l*l<=p;l+=2)if(p%l===0)prime=false;
   if(!prime)continue;
   const occupied=new Set(Array.from({length:n+1},(_,i)=>mod(2*a*i+d*i*(i-1)+2*e*Math.max(0,i-q),p)));
   if(occupied.size===p)throw Error("wheel");
  }
  total++;
 }
 return total;
}

if(checks()!==441)throw Error("wheel or pulse census");
const r=scan();
if(Object.keys(r).join()!=="2,4" || r[2].best!==6 || r[2].count!==10 || r[2].examples[0][0]!==337277 || r[4].best!==5 || r[4].count!==16 || r[4].examples[0][0]!==154079)throw Error("prime census");
```
