# Kleene, arithmetic tensors, and the lonely runner pair-sum grid

## 1. An exact finite exit for fixed relative speeds

Let S contain m≥2 distinct positive integers, after removing the stationary runner, replacing signed differences by absolute values, merging equal absolute speeds if needed, and dividing out the gcd. The result below uses any target radius (keep the original runner count if merging). Write F(t)=min_(v∈S) ||vt||. Unless every normalized speed is odd, every maximizing t has reduced denominator dividing u+v for two distinct active speeds u,v. In particular, if V and W are the two largest speeds, it suffices to test denominators up to V+W, and more precisely just 2 and divisors of pair sums. If all normalized speeds are odd, t=1/2 attains 1/2.

Proof. If F(t)=1/2, the numbers 2vt are all odd integers. By Bézout 2t is integral, hence t=1/2 mod 1 and all speeds are odd. Otherwise F at a maximum is strictly between 0 and 1/2. The active distance functions are affine in a neighborhood, since their fractional parts are neither 0 nor 1/2. They must exhibit both signs of slope, or moving a little in the common ascending direction strictly increases F. Inactive distances have positive slack at t and do not affect this argument. If the ascending and descending speeds are u and v, respectively, their fractional parts at that maximum are F(t) and 1−F(t). Their sum is an integer, so (u+v)t is integral. In the primitive two-speed example {V−1,V}, t=1/(2V−1) gives (V−1)/(2V−1). No strictly sub-half fraction of denominator at most 2V−1 is larger, so the bound cannot be decreased universally.

A necessary boundary mark: for S={1,…,m}, lonely times at radius 1/(m+1) are exactly the fractions a/(m+1) with gcd(a,m+1)=1. Indeed the m+1 circle points 0,t,…,mt have mutual separation at least 1/(m+1), since all pairwise differences are tested. Their cyclic gaps therefore all equal 1/(m+1). This also proves the converse. Thus if m+1 is not a prime power, *every prime-power denominator grid misses this input*, even with unbounded precision. For example, {1,2,3,4,5} requires reduced denominator 6. This concerns grids of actual rational times, not algorithms that combine prime powers by CRT before testing a time.

For an exact arithmetic tensor at q, retain the named residue a and put I_q(a,v)=1 iff n·min(av mod q,−av mod q)≥q, for target radius 1/n. The integer contraction Σ_(a mod q) ∏_(v∈S) I_q(a,v) counts the good rows. In CRT coordinates this product still uses the *same* assembled a in every factor. The example q=6 shows why running separate searches over coprime component grids is not a substitute. At equality F=1/n<1/2, the pair-sum result also forces n to divide an active pair sum.

## 2. A fixed program index is not an effective arithmetic section

Kleene’s second recursion theorem gives an index e with φ_e=φ_(f(e)) for a total computable program transformation f. This is equality of partial functions, not a termination proof. See [Moschovakis §1 and §3.1](https://www.math.ucla.edu/~ynm/papers/1602-002-1.pdf).

Here is a countermodel that already uses finite split étale schemes over the integers. At level n, take variables b_0,…,b_(n−1) with b_i²=b_i. Simulate φ_i(i) for n steps, for every i<n. If the machine has returned a bit a, impose b_i=1−a. The coordinate ring is the tensor product over Z of the one-bit rings, free factors Z[b_i]/(b_i²−b_i)=Z×Z and pinned factors Z, so it is a finite nonzero product of copies of Z. Truncating b_n maps level n+1 sections into level n sections. Every level has a section over Z and after all base changes. There are compatible integer sections: choose each b_i opposite the eventual binary output when there is one, and otherwise choose 0. But no program computes such a section. If index e computed its bits, φ_e(e)=b_e would eventually return a bit, imposing exactly b_e=1−b_e at a later stage. The obstructions are in the transition maps, not the tensor factors. There is no claim about a single finite-type scheme with noncomputable points.

Repair criterion: given a computable inverse system of nonempty finite sets, finite-level surjectivity gives a computable section by choosing the first successor. More generally a computable function M(n) after which all images in level n have stabilized suffices. Compute the stable image at n using M(n); transitions on the stable images are surjective, because one may lift from a level beyond the two stabilization bounds. Then choose successors there. This places the missing arithmetic lemma squarely on survival of *named* sections or on a uniform way to identify survivors. None of this proves a failure for the actual lonely runner tower.

A second, independent failure: even effective local lifts need not give a rational parameter. Make a matrix pencil from the three blocks [[t,d],[1,t]] for d=2,17,34. Its rank falls to 5 whenever t² equals one of the three d, otherwise it is 6. Over every Z_p, at least one of the three has a square root: at odd p not dividing 34 at least one has positive Legendre symbol (use multiplicativity and Hensel); at p=17 use 6²≡2; at p=2 use 17≡1 mod 8. There is also a real root. There is no rational t with rank drop, as none of the three d is a rational square. This is a separate obstruction from the noncomputable section tower.

## 3. Three archive draws of the same distinction

- [Primorial ladder and non-integer bases](https://github.com/eliottcassidy2000/math/blob/2084d974c40851a45e3c02ac6c74eb6f63a8cbb9/04-computation/primorial_limit_s90cf.py): replacing each prime test by a cofinal ladder still does not produce a finite arithmetic witness. Here the pair-sum bound is the explicit finite exit, not an analogy to the limit.
- [Petersen cut in the fixed-color binary Schur problem](https://github.com/eliottcassidy2000/math/blob/2084d974c40851a45e3c02ac6c74eb6f63a8cbb9/research/rainbow-schur-fixed-color-petersen-cut.md): identical eligible edge counts 15 need not have identical global cuts (15 vs 12). The exact integer contraction likewise keeps the named time mark, not scalar marginals.
- [Aliquot divisor multicomplex and tournament replay](https://github.com/eliottcassidy2000/math/blob/2084d974c40851a45e3c02ac6c74eb6f63a8cbb9/05-knowledge/results/aliquot_power_124_20261026/tournaments/check_tournaments_124.py): the deletion/link recursion terminates because each child loses a named vertex. This is a positive example of a decreasing measure, unlike merely naming a checker for a successor congruence.

## Exact finite replay

Checked all 6,868 subsets of sizes 2–5 from 1,…,16 against a direct grid through twice their largest speed. The first maximum attained solely at composite non-prime-power denominators was {1,14}, maximum 7/15. The example {1,…,5} attains 1/6 whereas prime-power denominators through ten give only 1/7 (the circle proof excludes all prime-power denominators, not just the replay).

```js
function gcd(a,b){return b?gcd(b,a%b):a}
function one(S,qs){let best=[0,1,0],qset=new Set();for(const q of qs)for(let a=1;2*a<=q;a++){if(gcd(a,q)>1)continue; let r=Math.min(...S.map(v=>{const b=(v*a)%q;return Math.min(b,q-b)}));let d=r*best[1]-best[0]*q;if(d>0){best=[r,q,a];qset=new Set()}if(d>=0)qset.add(q)}return [best,[...qset]]}
function sums(S){return [...new Set([2,...S.flatMap((v,i)=>S.slice(i+1).map(w=>v+w))])].flatMap(q=>Array.from({length:q},(_,i)=>i+1).filter(d=>q%d===0))}
function* ss(n,k,p=[]){if(!k){yield p;return}for(let i=(p.at(-1)??0)+1;i<=n-k+1;i++)yield* ss(n,k-1,[...p,i])}
function power(q){for(let p=2;p<=q;p++)if(q%p===0){while(q%p===0)q/=p;return q===1}}
function replay(){let count=0, comp=null, lost=null;for(let m=2;m<=5;m++)for(const S of ss(16,m)){const a=one(S,sums(S)), b=one(S,Array.from({length:2*S.at(-1)},(_,i)=>i+1));if(a[0][0]*b[0][1]!==b[0][0]*a[0][1])throw S;count++; if(!comp&&b[1].every(q=>!power(q)))comp=[S,b]; if(!lost && b[0][0]*(m+1)>=b[0][1]){const c=one(S,Array.from({length:2*S.at(-1)},(_,i)=>i+1).filter(power));if(c[0][0]*(m+1)<c[0][1])lost=[S,b,c]}}return {count,comp,lost}}
console.log(replay());
```

Scope: exact fixed-input optimization and a pair of obstruction examples. The universal lonely runner inequality and absolute-shtuka existence are not established. For the prime-grid lane, the concrete next test is to select composite denominators from *named active pairs* among the survivors, not just add higher powers of the same primes.
