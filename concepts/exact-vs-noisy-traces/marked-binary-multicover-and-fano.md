# An exact multicover law for noisy marked certification

The [marked-simplex adaptive formula](https://github.com/eliottcassidy2000/abstract-structures/blob/01ce21779fe95536f504da9abce8b708ea5fef7d/abstract-concepts/marked-simplex-exact-adaptive-all-widths.md) extends to any promised marked input m and a nonempty set B of alternatives, with a prescribed menu of binary comparisons. The mark and the alternatives may have different fault allowances. Copies of a Boolean test are allowed as distinct physical reads, as in the simplex model. Only the decision “mark or alternative” is requested.

For each available test, form its disagreement set: the alternatives that answer differently from the mark. Let τ(k) be the minimum number of sets, with repetitions allowed, that cover every alternative at least k times. Suppose τ(1) is finite. Let s and t be the lie budgets under the mark and under an alternative, respectively; let ε be the smaller of the two erasure budgets (erasures are flagged and do not count as lies).

**Exact worst-case costs:**

    adaptive = s + τ(t+1) + ε
    fixed    = τ(s+t+ε+1)

The adaptive erasure term is additive. For a fixed bank an erasure instead raises the required covering multiplicity.

## Proof and clean latency

Choose a minimum (t+1)-fold cover and traverse it, advancing only on replies that agree with the mark. Repeat the pending comparison after a disagreeing reply or erasure. A run rejects as soon as s+1 nonerased reports disagree with the mark; it accepts when the cover is completed, since every alternative would then require t+1 lies. If the erasure count exceeds ε, the observed count itself distinguishes the two promises. At most s+τ(t+1)+ε total comparisons are needed, including a possible distinguishing erasure: just before any undecided step there are at most s disagreements, at most τ(t+1)−1 agreements, and at most ε erasures.

For the lower bound put ε erasures first, then follow the mark's truthful replies for τ(t+1)−1 steps. By minimality some alternative disagrees at most t times. That alternative and the mark both fit this prefix. Follow the alternative's truthful replies for s further probes. This uses no further lies for the alternative, and at most s for the mark. Both remain possible on one adaptive transcript, so another comparison is needed. If a claimed strategy stops earlier, extend its test list arbitrarily for the argument; consistency at the longer transcript implies consistency at its prefix.

For a fixed bank with d differing positions between the mark and an alternative, a common report is possible exactly when d≤s+t+ε: erase up to ε differing positions and distribute the remaining disagreements across the two lie budgets. This gives the fixed formula above.

The optimal honest-mark latency is τ(t+1) by exactly the same all-agreement prefix obstruction. On an honest alternative the minimax latency is s+τ(1). For its lower bound follow the mark for τ(1)−1 tests and choose an alternative that has agreed with all of them. After s more truthful answers of that alternative, the mark still fits. For the upper bound start the agreement-advanced list with a minimum 1-cover. Before the first test separating the true alternative, there can be at most τ(1)−1 agreements. That test is then repeated until it gives s+1 disagreements. This honest-alternative bound and the optimal worst case are simultaneous whenever a minimum (t+1)-cover can be chosen with a minimum 1-cover as prefix.

The [parallel heterogeneous-face theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/5cea313088dbfa5e7bb8115d82606334773c6a86/abstract-concepts/marked-chart-multicover-heterogeneous-adaptive-noise.md) also derives this multicover reduction, allowing a separate lie allowance for every bad class under a common erasure budget. The new computation below is the exact integral multicover for the restricted Fano menu and its simultaneous clean latencies. The asymmetric global erasure version above uses the smaller erasure allowance.

## Seven Fano-line comparisons

Take m=(1,…,1) and only the seven alternative corners 7e_i. Index the coordinates by the seven nonzero binary 3-vectors. A test corresponds to a Fano line L={a,b,a+b} and asks whether the sum of the three named coordinates is at most 4. Its disagreement set is exactly L. The same triangles can index a tournament: every unordered pair lies in precisely one of the seven Fano lines, so these three-vertex comparison groups partition the 21 pair slots. The promise here is about one mark and seven corners, not arbitrary tournament orientation or real prime histories.

For n≥0 the multicover law is

    τ(3n)=7n,   τ(3n+1)=7n+3,   τ(3n+2)=7n+6.

A full set of seven lines increases every multiplicity by three. For residual demand one, take three lines through a point. For residual demand two, take all but one line. The incidence total proves the lower bound except for ruling out 7n+5 lines at demand 3n+2. Such a cover would have exactly one excess incidence, at a point P. Let a(L) be the number of copies of a line L and N the number of tests. Summing degrees over L gives N+2a(L), since distinct Fano lines meet in one point. For any L avoiding P this would imply 2a(L)=3(3n+2)−(7n+5)=2n+1, impossible. All minimum covers in the construction can be ordered to start with three lines through a point: when using six lines, choose a point off the deleted line; when using a full cycle, start with that cycle and order it accordingly.

With two lies under either input and no erasures this Fano menu needs **9 adaptive versus 13 fixed** comparisons, with honest latencies 7 on the mark and at most 5 on alternatives, both sharp. With one lie allowed only under the mark it needs 4 adaptive versus 6 fixed. This is different from allowing every threshold on the seven-coordinate simplex.

## Archive transfers

The [adaptive pivot card](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/adaptive-pivot-charging) motivated charging the actual surviving ambiguity rather than counting raw reads. Three archive parallels were checked: [Fano arithmetic-braid incidences](https://github.com/eliottcassidy2000/math/blob/f0378aceff68440991818e836dbd8428d820411d/05-knowledge/results/arithmetic_braids2_20260917_fano_code.md) supply the marked seven-line structure; the [Ferrers five-symbol fixed sidecar](https://github.com/eliottcassidy2000/math/blob/8854717873e7020ff82e7be09f114ca0ab2304f1/research/ferrers-width-fibers-optimal-five-symbol-fixed-sidecar.md) separates an ambiguity graph from an unrestricted read; the [fixed-size Chan–Pak fiber ledger](https://github.com/eliottcassidy2000/math/blob/d04e2df7303383763f10870c42d265967b770203/05-knowledge/results/chanpak_vitali_short_fiber_capacity_20261209.md) warns against retaining just aggregate capacity. Here the degree sum over one named line is the missing parity obstruction.

## Small minimax replay

```js
const lines=[];
for(let i=1;i<=7;i++)for(let j=i+1;j<=7;j++){
  const k=i^j;if(j<k)lines.push((1<<(i-1))|(1<<(j-1))|(1<<(k-1)));
}
if(lines.length!==7)throw Error("line count");
for(let i=0;i<7;i++)for(let j=0;j<7;j++)
 if(lines.filter(L=>(L>>i&1)&&(L>>j&1)).length!==(i===j?3:1))
  throw Error("incidence");

// State vector: remaining lies for the mark and seven corners, −1 if ruled out.
function solves(tM,tB,depth){
 const cache=new Map();
 function go(s,d){
  if(s[0]<0||s.slice(1).every(x=>x<0))return true;
  if(!d)return false;
  const key=d+":"+s;
  if(cache.has(key))return cache.get(key);
  let ok=false;
  for(const L of lines){
   const ask=(reportedDisagreement)=>s.map((v,i)=>
    Math.max(-1,v-Number(reportedDisagreement!==(i>0&&Boolean(L&(1<<(i-1)))))));
   if(go(ask(false),d-1)&&go(ask(true),d-1)){ok=true;break;}
  }
  cache.set(key,ok);return ok;
 }
 return go([tM,...Array(7).fill(tB)],depth);
}
const cases=[[0,0,3],[1,0,4],[0,1,6],[1,1,7],[2,0,5]];
for(const [a,b,n] of cases)if(solves(a,b,n-1)||!solves(a,b,n))
 throw Error([a,b,n]);
console.log(JSON.stringify(cases));

```
