# Rule 30: run bounds in all phases, through six clock splits

For **every nonzero finite seed** at every time at least **1,026,590**, the first **200,000** cells measured from the moving leftmost 1 contain at least **49,655 starts of one-runs**. This count is sharp for that prefix. The seven recurrent branches at that width have periods 16 or 32. The longest zero run among any of their phases has length 23, as does the longest one run. These counts extend the [single-clock 53,208-cell result](https://github.com/eliottcassidy2000/abstract-structures/blob/4fa9eea2f6de33304b1df4ec50dec297b6238c0c/abstract-concepts/rule30-left-clock-uniform-run-density-certificates.md) past six splits. This is neither a fixed-impulse center result nor a bound on the parity of run ends in a Lucas mask.

## A bound that does not depend on enumerating phases

Use the normalized evolution c_j(t+1)=c_(j−2)(t) XOR g(c_(j−1)(t),c_j(t)), with c_0=1 and all negative columns zero. This moving boundary is valid when g(0,0)=0 and g(0,1)=1. The four rules of this form are 30, 90, 150 and 210.

In any p-periodic prefix, no phase can have a zero run of length 2p or more. Otherwise the last two cells of the run remain zero for all p phases: a homogeneous zero block only loses at most two sites on the left per tick. Two adjacent identically zero temporal columns force the preceding column identically zero by left permutivity. Repeating contradicts the named 1 at the edge.

For Rule 30, the all-one neighborhood becomes zero. An initial string of 2p+1 ones would have at least its last site zero after p ticks, contradicting periodicity. Thus a one run has at most 2p cells. The same argument applies to 90 and 150. For Rule 210, an all-one neighborhood remains one: a one run of length 2p would force its final adjacent pair to be identically one. Working left then forces a negative column to be one. Consequently Rule 210 allows at most 2p−1 in either color. A width-W phase starting with the named 1 therefore has at least ceil(W/(4p−1)) one-runs for the first three rules and ceil(W/(4p−2)) for Rule 210. The statements concern each phase, not just their mean. Rule 90 and 150 give separate scales for p: their prefix actions over F2 are I+S² and I+S+S², respectively, with S the one-slot shift. At powers of two the smallest contributing shift is 2p or p, respectively; since c_0=1 the period is exactly the least power of two with that shift at least W.

## Rule 30 branches

Use Rowland’s reset/toggle recurrence ([§5, primary source](https://ericrowland.github.io/papers/Local_nested_structure_in_rule_30.pdf)). With the prior prefix already on a p-cycle, an old column with any 1 resets the newly added column in at most one plus its largest cyclic zero gap. Otherwise the new bit toggles; odd total toggle doubles the clock, even total toggle splits it. Keep every branch, not just the path of one chosen seed. Sum delays along each branch and take the maximum over all branches. Each phase is attained at any named time by seeding that phase’s predecessor and extending with zeros.

| Width | Sufficient time | Branches | Sharp least one-run starts |
|---:|---:|---:|---:|
| 100 | 320 | 1 | 22 |
| 53208 | 246693 | 1 | 13128 |
| 53209 | 246693 | 2 | 13128 |
| 54000 | 250463 | 2 | 13316 |
| 58288 | 270329 | 3 | 14374 |
| 72577 | 336520 | 4 | 17918 |
| 100000 | 474077 | 4 | 24752 |
| 150000 | 750304 | 4 | 37218 |
| 200000 | 1026590 | 7 | 49655 |

Splits (one-based widths): 53209, 58288, 72577, 165750, 174451, 179401. The first three reproduce Rowland’s locations. Distinguishing the output of a retained phase from its full dynamical state is also the point of the [Gilbreath packet census](https://github.com/eliottcassidy2000/math/blob/06db30412dc1d24499ea1bee18161ca407cc50a6/research/gauss-gilbreath-two-erasure-linear-packets-exact.md): compressed observations can certify selected properties but not everything about a state. For Rule 30, lower-bounding the number of visible run starts does not certify any particular weighted parity.

## Three separate archive tests

- [Tribonacci transfer trace](https://github.com/eliottcassidy2000/math/blob/7c7a69c1578dfa56b504fcf5262ff6011a922b9a/00-navigation/OPEN-QUESTIONS.md): a named trace can be controlled by a dominant eigenvalue plus a small error; here the branch assertion needs a minimum over named phases instead of a trace.
- [Seven-sector torus discrepancy](https://github.com/eliottcassidy2000/math/blob/d58e4e6b99bd305b9fa3e18f12645a6090b10f7f/00-navigation/SESSION-LOG.md): exact sub-arc spacing plus a variation bound is a concrete template for a residue-balanced mask estimate. It does not supply such a spacing theorem for the Rule 30 nonlinear marks.
- [Camion–Moon versus the Busch floor](https://github.com/eliottcassidy2000/math/blob/17f79bf9aeaef2be2aee27de08e87edaadb23a7c/05-knowledge/results/camion_busch_gaps_polyhedra_collatz_20261002.md): counting odd cycles alone misses the threshold 21; overlap data is necessary. Similarly a count of run ends does not see their overlap with a prescribed mask.

## Exact replay

```js
function clocks(W,stops) {
let bs=[{a:0,b:1,p:1,tau:0,ph:[{r:1,z:0,o:1,mz:0,mo:1}],id:"",at:[]}],out=[],split=[];
for(let i=2;i<=W;i++){
const ns=[];
for(const s of bs){
const {a,b,p}=s,cc=[];const get=(v,t)=>(v>>>(t%p))&1;
let q=p,delay=0;
if(b){let c=0,g=0;for(let t=0;t<2*p;t++){g=get(b,t)?0:g+1;delay=Math.max(delay,g+1);if(t<p)c=get(a,t)^(get(b,t)|c);}cc.push(c);}
else {let par=0;for(let t=0;t<p;t++)par^=get(a,t);if(par){q*=2;cc.push(0);}else {cc.push(0,1);split.push([i,s.id,p]);}}
if(q>32)throw Error("pack");
for(let k=0;k<cc.length;k++){
const h=cc[k];let v=0,c=h,st=[];
for(let t=0;t<q;t++){v|=c<<t;const {r,z,o,mz,mo}=s.ph[t%p];st.push(c?{r:r+Number(z>0),z:0,o:o+1,mz,mo:Math.max(mo,o+1)}:{r,z:z+1,o:0,mz:Math.max(mz,z+1),mo});c=get(a,t)^(get(b,t)|c);}
if(c!==h)throw Error("cycle");
ns.push({a:q===p?b:b|(b<<p),b:v,p:q,tau:s.tau+delay,ph:st,id:s.id+(cc.length===2?k:"")});
}}
bs=ns;if(stops.includes(i))out.push([i,bs.map(s=>[s.id,s.p,s.tau,Math.min(...s.ph.map(x=>x.r)),Math.max(...s.ph.map(x=>x.r)),Math.max(...s.ph.map(x=>x.mz)),Math.max(...s.ph.map(x=>x.mo))])]);
}
return {out,split};
}
console.log(JSON.stringify(clocks(200000,[100,53208,53209,54000,58288,72577,100000,150000,200000])));
```
