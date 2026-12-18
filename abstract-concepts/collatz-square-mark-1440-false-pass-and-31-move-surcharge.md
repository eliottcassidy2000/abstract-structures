# A cheap Collatz square mark forces an expensive next mark

**Exact cycle-shape inequality.** In the positive odd-to-odd Collatz map, mark an edge x→y if x+y is an integer square. For a hypothetical cycle, let k count odd steps, h count halvings, m count marks, and r count mark-to-mark gaps of total move cost 12 (each odd step and each halving costs one). Then

`k+h ≥ 13m+31r`.

No height cutoff or lower density of marks is assumed. This does not obstruct an unmarked cycle. In particular a cycle costing at most 144 or 1440 moves has at most 11 or 110 marks respectively, and at most 8 or 108 if r is positive.

## Exact test

The [ordinary spacing and twelve-cost proof](https://github.com/eliottcassidy2000/math/blob/9fd6a463704c6ca5050323c1bc6f3900e6352133/research/collatz-ordinary-square-exit-separation-and-cycle-budget.md) shows spacing at least four odd steps and gap cost at least 12. A square mark starts with even a=v₂(3x+1)≥2 and an even square root t. Set A=2^a; its image is y=(3t²+1)/(A+3), so y≡3 mod 4. Therefore the first intervening exponent is always 1. The next marked source is not divisible by three (it is an odd image); it is then 2 mod 3, so the last intervening exponent is odd and the second root u is divisible by three.

For g odd steps from the first marked source to the second, write the chronological exponent word w=(a,b₁,…,b₍g−1₎) and let c be the next marked exponent, C=2^c. Compose the intervening fractional affine maps as (P y+J)/Q, starting with (P,J,Q)=(1,0,1) and updating (3P,3J+Q,2^b Q). The exact equality of compositions gives
```
Q(A+3)C u² − 3P(C+3)t² = [P+J(A+3)](C+3)+Q(A+3).
```
At cost 12 the spacing g is 4 or 5, and the sum of the first g exponents is 12−g. Filter the words by the three parity/exponent tests above and the co-root equation modulo 256 and 81. Values c=2,4,6 stay separate, and all even c≥8 are represented by 8,10,…,60: mod 256 they all vanish and mod 81 exponents have period 54. The only surviving word is (2,1,2,3), with representative next exponents 2,20,38,44,56. In particular the only even next exponents below 38 to survive are 2 and 20.

For c=2 the equation is `256u²−81t²=252`. Divide by four and factor as (8u−9t/2)(8u+9t/2)=63. The positive factor pairs are (1,63),(3,21),(7,9). The second and third force nonintegral or odd u respectively, and the first forces t=62/9. This is an integer obstruction: the very same equation passes both mod 144 and mod 1440 with t=18,u=6, since its error is −17,280.

For c=20 the co-root equation mod 169 becomes `15u²−62t²≡39`. Mod 13 it forces u²=5t², so 13 divides both roots because 5 is a nonsquare there. Then the left side is zero mod 169 and the right side is not. Consequently c≥38 whenever a gap really costs 12. This is an exclusion through exponent 36, not a witness at 38.

The following gap therefore costs at least 4+38+3=45, by spacing and the other three halvings. Pair every cost-12 gap with its successor. The pairs are disjoint, even around a cycle. Each pair costs at least 57=2·13+31, and each unpaired gap costs at least 13. Summing gives the claim.

## Exact replay

```js
const pow=(b,e,m)=>{let q=1;while(e--)q=q*b%m;return q};
function pass(w,c,M,stepT,stepU){
 const A=pow(2,w[0],M), C=pow(2,c,M); let Q=1,J=0,P=1;
 for(const b of w.slice(1)){J=(3*J+Q)%M;Q=Q*pow(2,b,M)%M;P=3*P%M}
 const R=((P+J*(A+3))*(C+3)+Q*(A+3))%M,L=Q*(A+3)*C%M,V=3*P*(C+3)%M;
 const s=new Set(); for(let t=0;t<M;t+=stepT)s.add((V*t*t+R)%M);
 for(let u=0;u<M;u+=stepU)if(s.has(L*u*u%M))return true;
 return false;
}
function* words(n,h,w=[]){if(!n){if(!h)yield w;return}for(let i=1;i<=h-n+1;i++)yield* words(n-1,h-i,[...w,i])}
const cs=Array.from({length:31},(_,i)=>2+2*i);
for(const cost of [12,13]){
 let tally=[];for(let g=4;g<=Math.floor((cost-1)/2);g++)for(const w of words(g,cost-g)){
  if(w[0]%2||w[1]!==1||w.at(-1)%2===0)continue;
  const survives=cs.filter(c=>pass(w,c,256,2,2)&&pass(w,c,81,1,3));
  if(survives.length)tally.push([w,survives]);
 }
 console.log({cost,tally});
}
for (const m of [144,1440,256,81]) console.log({m,passes:pass([2,1,2,3],2,m,6,6)});

```

## Archive directions used

- [The 144 aliquot fibre](https://github.com/eliottcassidy2000/math/blob/e80bae02d406cef5f7f00f7dad8a73a6bc38c769/05-knowledge/results/session83_aliquot_divisor_grammar_20261028/CARRIER_AND_144_BRIDGE.md) keeps the square total and source identity together: five distinct divisorial edges have total 144. Here the co-root relation likewise has to keep both marked exponents, not just two square flags.
- [The 1440 tournament wrap difference](https://github.com/eliottcassidy2000/math/blob/e80bae02d406cef5f7f00f7dad8a73a6bc38c769/05-knowledge/results/prime_quotient_collatz_branch_code_20261201/README.md) is hidden after one wrap and measured by the next. Here there is a literal failure of 144→1440 to separate the false return; the operation that sees it is integer factorization.
- [The Rule 30 inverse-boundary automaton](https://github.com/eliottcassidy2000/math/blob/e80bae02d406cef5f7f00f7dad8a73a6bc38c769/01-canon/theorems/THM-4204-rule30-debruijn-reset-and-dyadic-prefix-saturation.md) couples inverse consistency to a marked boundary; its unpointed product loses the named orbit. Here retaining the next exponent lets a local veto be charged to the successor gap instead of treating each gap as independent.

The next test is whether exponent 38 genuinely lifts to two integer roots on the (2,1,2,3) gap. This is one explicitly guarded generalized Pell equation, not a search for full cycles.
