# Minimum CRT modulus for certifying packed A203069 collars

[The least modulus for a single center](https://github.com/eliottcassidy2000/math/commit/1ef9b68f225af902b73ac1aae399ec9389e392d7) is 30,030. For a prescribed cluster, one prime can sometimes certify several collar sites, but all of its certificates must agree on **one** center residue. The optimization is therefore a multiple-choice set cover, not an independent cheapest-divisor rule.

Write the centers as p+210k for k in A, and take the base progression to have p ≡ 47 mod 210. Require every prime core to be admissible and every collar position to be composite for all sufficiently large p on the progression, irrespective of whether the core positions actually hit primes. The exact least moduli for the [minimum-span shapes](https://github.com/eliottcassidy2000/abstract-structures/blob/2188722b2ce4e6154dc7e66b0eeece5998236826/matrix-tournament/a203069-double-miss-cluster-packing.md) are:

| A | Minimum modulus | One optimum (prime:center residue) |
|---|---:|---|
| 0 | 30,030 | 11:3, 13:8 |
| 0, 2 | 487,410 | 11:1, 211:36 |
| 0, 2, 13 | 6,336,330 | 11:1, 13:8, 211:36 |
| 0, 8, 13 | 17,618,370 | 11:1, 29:7, 263:197 |
| 0, 31, 44, 50 | 358,888,530 | 11:3, 13:12, 17:3, 19:15, 37:7 |
| 0, 31, 44, 50, 83 | 155,033,568,690 | 11:3, 13:12, 19:15, 43:19, 71:44, 89:50 |
| 0, 715, 1430, 2145 | 30,030 | 11:3, 13:8 |

In the convention of [Fermat's free-progression note](https://github.com/eliottcassidy2000/math/commit/496fd00e530d28b5efd35420d842b28ab5d44e4f), **divide every modulus in the table by 210**. In that convention the wheel restriction is left to the prime core rather than built into the progression. Removing 2,3,5,7 from the modulus cannot affect collar compositeness: at any residue compatible with the core, none hits a collar. Local admissibility still holds because A is a multiple-of-210 center-offset pattern, with an allowed residue 47 at those four primes. Conversely attaching the wheel by CRT costs exactly 210. The cheapest dilated modulus is thus 143 in the free convention.

The second triple shape has the same diameter as the first and costs almost three times the modulus. The last row is a much looser AP, but its centers agree mod 30,030 and share the entire certificate. For the tight two-center cluster the winning prime 211 really does double duty: the collar offsets −36 and 386 differ by 422. The other two collar offsets differ by 418 and can share 11.

## Proof

Put H = union over k of 210k+B (core offsets) and C = union over k of {210k−36,210k−34}. A progression p ≡ a mod M makes every large value at offset c composite if and only if gcd(a+c,M)>1. The converse is Dirichlet's theorem applied to the one collar form. Prime powers do not help: replacing M by its radical preserves that condition, the permitted base residue, and admissibility of the core forms. For each prime q dividing M, a residue r is forbidden if r ≡ −h mod q for any h in H; otherwise r covers precisely the collar sites c ≡ −r mod q. No prime of 210 hits these collars. For q outside M, local admissibility is inherited from H because M is invertible. CRT then makes every feasible choice of masks realizable.

Take n=|C|. Every useful mask has at least one site that is not covered by the other chosen primes in a minimum solution; otherwise drop that prime. Thus at most n new primes are used. There are only finitely many possible multisite primes: each divides some nonzero c−c′. For singleton c one need retain only the first n primes that offer exactly that singleton mask. If an optimum uses a later prime for {c}, at most n−1 other primes are occupied, so a smaller retained prime could replace it. The exact dynamic program over covered subsets starts at cost 210 and, for each retained prime q, either skips it or multiplies cost by q and unions one allowed mask. This proves optimality rather than just building progressions. The table contains no claim that any progression produces an actual prime cluster unconditionally.

There is no growth of the *best* certifying modulus with cluster size if one allows dilation. In fact any locally admissible shape A can be dilated by d satisfying d≡0 mod 11·13 and d≡1 modulo all primes 17≤q≤11|A|. Its core stays admissible at the latter primes, all centers coincide at primes through 13, and primes above the cutoff cannot obstruct. All collars now share the single-center modulus 30,030, which is already a lower bound. Thus the high cost above is caused by maintaining a tight geometry, not merely by the number of centers.

## Exact replay (Node.js)

```js
const B=[-30,-28,-24,-18,-16,-10,-6,-4,0,6,12];
const mod=(n,p)=>(n%p+p)%p;
function run(A){
 const C=A.flatMap(k=>[210*k-36,210*k-34]), H=A.flatMap(k=>B.map(b=>210*k+b)), n=C.length;
 function options(p){
  const forbid=new Set(H.map(h=>mod(-h,p))), mask=new Map();
  C.forEach((c,i)=>{let r=mod(-c,p);if(!forbid.has(r))mask.set(r,(mask.get(r)||0)|(1<<i));});
  return [...mask];
 }
 const P=[],count=C.map(()=>0), limit=Math.max(...C)-Math.min(...C);let max=0;
 const isP=p=>{for(let d=2;d*d<=p;d++)if(p%d===0)return false;return p>=2;};
 for(let p=11;;p++){
   if(isP(p)){
     const o=options(p);let relevant=false;
     for(const [r,S]of o){if(S&(S-1)){relevant=true;continue;}const i=31-Math.clz32(S);if(count[i]++<n)relevant=true;}
     if(relevant)P.push([p,o]);
   }
   if(p>=limit&&count.every(c=>c>=n)){max=p;break;}
 }
 let dp=new Map([[0,[210n,[]]]]);
 for(const[p,O] of P){const next=new Map(dp);for(const [S,[v,uses]] of dp)for(const[r,U] of O){
   const T=S|U,w=v*BigInt(p);if(T!==S&&(!next.has(T)||next.get(T)[0]>w))next.set(T,[w,[...uses,[p,r,U]]]);}
   dp=next;
 }
 let [ans,w]=dp.get((1<<n)-1);
 return [A,ans.toString(),w,max,P.length];
}
const shapes=[[0],[0,2],[0,2,13],[0,8,13],[0,31,44,50],[0,31,44,50,83],[0,715,1430,2145]];
const got=shapes.map(run);
if(got.map(r=>r[1]).join()!=="30030,487410,6336330,17618370,358888530,155033568690,30030")
  throw Error("unexpected optimum");
console.log(got);
```
