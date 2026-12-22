# Adaptive tuple fault separation on arbitrary supports, and exact cyclic zero-slack surcharge

**Exact abstract observer theorem.** Extends [Euler's one-lie mixed interval law](https://github.com/eliottcassidy2000/math/blob/651c04b83728bef1bfc5593ea9c71f06374fbc62/research/euler-jordan-shared-interval-mixed-fault-law.md) and its all-t shared-line extension. The interval hypothesis is not needed to separate the silent-lie price from the announced-erasure multicover price.

There are finitely many unknown registers and finitely many named queries, each returning the tuple on an arbitrary specified subset, allowed once. Assume a common admissible baseline with a distinct singleton-coordinate alternative at every register. With t silent corrupt tuples and e announced erasures, feasibility is equivalent to every register having at least 2t+e+1 named readers.

Let A_r(e) be the optimal worst-case number of attempts in the *purely combinatorial* live erasure r-multicover game: a successful query covers the named registers once, a failed one contributes nothing, every name is once-only, and the target is r successful covers of each register. Then for arbitrary query supports the exact reconstruction budget is

    mixed(t,e) = A_(t+1)(e) + t.

This is not in general the worst *offline* surviving multicover size plus t+e. The distinction is precisely the live cover surcharge; on a line greedy closes that gap.

## Proof of exact separation

Define S_r(e) as the minimax number of successful reads needed to reach r-cover with up to e erasures (count successes, not attempts). Then A_r(e)=S_r(e)+e. Upper is immediate. For the lower bound, take any cover strategy and an adversarial branch still incomplete at S_r(e)-1 successful reads. Spend all remaining erasures there; they cannot complete a cover. Another success is necessary. Feasibility ensures enough distinct readers; a strategy exhausting available names while incomplete cannot be correct.

For mixed recovery follow a success-optimal live (t+1)-cover strategy ignoring values. Let T be the remaining possible lies, initially t. At every register there are at least T+1 reports not yet discarded. If any register disagrees, read it until one value has T+1 reports (there are enough still-undiscarded readers after existing and future announced failures: at least 2T+1). This value is certified true. Discard every named tuple disagreeing on that register, throughout the entire bank. If l new corrupt names are identified, no more than l additional successful reads were needed: that coordinate started with at least T+1 reports and ends at its (T+1)st true report, or already had that many. Decrease T by l; every other register loses at most l reports and thus retains T+1. Iterate. When no disagreement remains, the common value is true because the lie budget cannot make T+1 identical wrong reports. At most t extra successes and at most e erasures are charged in total.

Conversely, use baseline replies, inducing a pure (t+1)-cover policy. Before S_(t+1)(e) successful reads some adversarial branch still fails to cover a register t+1 times. Stopping there is already ambiguous with its singleton alternative. At S_(t+1)(e)-1 successes select such a coordinate, spend remaining erasures, then respond on that coordinate according to the singleton alternative for up to t further successful reads (all other coordinates stay at baseline). Both inputs explain the same transcript within t corrupt tuples: the baseline disagrees on at most t new reads, the singleton variant disagrees on at most t old ones. Thus one more success is necessary, giving S_(t+1)(e)+e+t. For infeasibility erase up to e readers of any register with <=2t+e total readers; split the remaining at most 2t reports between baseline and its singleton variant.

## Exact uniform circular case: one erasure and zero slack

Take n cyclic registers and all n named width-w windows, 1<=w<n, r<w. Suppose w divides rn. Write m=rn/w, g=gcd(n,w), h=rg/w. Then h is an integer with 1<=h<g. A minimum nominal r-cover of m windows must give each register exactly r reads; equality of adjacent coverage counts forces its start indicator to be periodic under translation by w. Thus every exact cover consists of h full start phases modulo g, each of size n/g. This also proves that after one static deletion an m-cover still exists (avoid the erased phase).

Live erasures cost *one extra success*. Start with any h phases. If a window is erased, pick an unused phase. The nearest start of that phase on either side of the erased start gives two windows whose union covers the erased window: the distances sum to g<=w. These two names are distinct and outside the chosen phases. No further failure is possible. The attempt budget is m+2 if the single erasure is used.

For necessity, after the first successful query adversarially erase the next distinct member of its phase if queried. If the policy avoids that phase, it cannot complete an exact m-success cover containing the first query; at m successes it remains incomplete and the adversary can erase its next attempt. In either case m+1 successes and one failure are forced. Hence

    A_r(1) = m+2.

For t lies plus one erasure in the same uniform circle, assume w>=2t+2 and w|(t+1)n. Exact fault separation now gives

    mixed(t,1) = (t+1)n/w + t + 2.

The +1 live surcharge above static multicover survives arbitrary t. Example: n=8,w=4,t=1 gives cost 7 instead of the static prediction 6. For n=10,w=5,r=3 (pure multicover), the nominal size is six and the live cost eight. Other slack values and multiple erasures require additional live-cover analysis.

## Exact small arbitrary-support replay

The following binary-vector decision-tree minimax evaluates both games independently. All 120 deterministic sampled feasible arbitrary supports pass; not all supports are intervals.

```js
function model(n,Q,t,e){
 let m=Q.length,all=(1<<m)-1,r=t+1,cm=new Map(),lm=new Map();
 function cover(S,D,e){
  let c=Array(n).fill(0);for(let i=0;i<m;i++)if(S>>i&1)for(let j=0;j<n;j++)if(Q[i]>>j&1)c[j]++;
  if(c.every(x=>x>=r))return 0;
  let key=[S,D,e].join(),v=cm.get(key);if(v!==undefined)return v;let b=Infinity;
  for(let i=0;i<m;i++)if(!((S|D)>>i&1)&&c.some((x,j)=>x<r&&(Q[i]>>j&1))){
   let z=1+cover(S|1<<i,D,e);if(e)z=Math.max(z,1+cover(S,D|1<<i,e-1));b=Math.min(b,z)
  }cm.set(key,b);return b
 }
 function lie(A,e,C){
  if(C.filter(x=>x<=t).length<=1)return 0;if(!A)return Infinity;
  let key=A+";"+e+";"+C.join(""),v=lm.get(key);if(v!==undefined)return v;let best=Infinity;
  for(let i=0;i<m;i++)if(A>>i&1){
   let a=A^(1<<i),q=Q[i],d=0;
   for(let w=q;;w=(w-1)&q){
    let B=C.map((c,j)=>Math.min(t+1,c+ +((j&q)!==w)));
    if(B.some(c=>c<=t))d=Math.max(d,1+lie(a,e,B));if(!w)break
   }
   if(e)d=Math.max(d,1+lie(a,e-1,C));best=Math.min(best,d)
  }lm.set(key,best);return best
 }
 return [cover(0,0,e),lie(all,e,Array(1<<n).fill(0))]
}
let seed=17;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};let checks=0;
for(let t=1;t<=2;t++)for(let e=0;e<=1;e++)for(let z=0;z<30;z++){
 let n=2+rnd(2),m=2*t+e+1+rnd(3),Q=Array.from({length:m},()=>rnd((1<<n)-1)+1);
 for(let i=0;i<n;i++)while(Q.filter(x=>x>>i&1).length<2*t+e+1){let j=rnd(m);Q[j]|=1<<i}
 let [a,b]=model(n,Q,t,e);if(b!==a+t)throw Error("fault separation");checks++;
}if(checks!==120)throw Error("count");
```

## Three fresh archival lenses

- [May S430 incidence lens atlas](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/lrc-lens-atlas-s430.md): the proof object is a named incidence matrix rather than an individual runner. Our fault split applies to any support hypergraph; only the cover game retains geometry.
- [June S574 cover-to-congruence small-owner translator](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/lrc-cover-to-congruence-translator-and-the-small-owner-theorem-s574.md): exact endpoint constraints can pin a local obstruction, just as one coordinate with T+1 agreeing reports pins all the corrupt names disagreeing there.
- [May S5 residue/phase/incidence programs](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/applied-residue-phase-incidence-programs.md): phase and incidence survive different quotient operations. The circular surcharge is forced by the start-phase commitment despite unchanged offline multicover count.

Abstract tuple model, not prime adjacency or aggregate interval sums. No source claims of LRC or arithmetic proof imported.
