# Three marginals: exact Hamming budgets on any common alphabet

This strengthens the [three-color coupling comparison](https://github.com/eliottcassidy2000/math/commit/609493b270163a4775e1cf7d262c412af470a612) in a different direction: fix **three sites** but allow any number of colors. For the broader many-variable disagreement problem see [Angel–Spinka](https://arxiv.org/abs/1903.00632); their universal bound has different quantifiers. The missing-color triangle used for sharpness is their standard obstruction. The result below is a finite probability lemma, not an assertion about graph-wide local-rule descent, cryptanalysis, or infinite prime gaps.

For three marginals p_1,p_2,p_3 on a common finite alphabet, set
- Q=Σ_x min_i p_i(x), the common mass; R=1−Q.
- b_ij=Σ_x (min(p_i(x),p_j(x))−min_l p_l(x)), the exclusive two-site overlap capacity. For a fixed x this is positive for at most one pair, the pair of two largest coordinates.
- d_ij=TV(p_i,p_j)=R−b_ij.

**Exact upper-budget theorem.** Given caps L_ij on the three disagreement probabilities, a simultaneous coupling exists iff L_ij≥d_ij for all pairs and
   Σ_(ij) max(0,b_ij−(L_ij−d_ij)) ≤ R.
Equivalently, the excess disagreement available at each pair can pay down its exclusive overlaps until their total fits into one residual probability space.

Necessity: off the all-equal outcome at most one pair agrees. For each nonempty set A of pairs, the sum of its agreement probabilities is at most 1+(|A|−1)Q. Substitute lower bounds 1−L_ij and take the maximum over sets A, which sums exactly the positive parts in the criterion. The pairwise TV lower bounds are standard.

Sufficiency: first put all three variables at x with its common mass min_i p_i(x). In the remaining interval of length R assign disjoint atoms for pair ij agreeing at x, up to that color's exclusive capacity. Choose total mass y_ij=max(0,b_ij−(L_ij−d_ij)) and split it within the color capacities, which is possible. In each coordinate, the assigned values did not exceed its marginals. Fill every coordinate's remaining holes with its remaining marginal mass independently of how the other holes are filled; lengths match exactly. Any incidental co-agreements only help the cap.

## Consequences

- All pairs can achieve their individual TV minima iff the sum of the per-color medians is at most 1 (since Σ b_ij=Σ medians−Q).
- If nonnegative weights w_ij price disagreement, the exact minimum is the pairwise TV bill plus the cost of removing (Σ b_ij−R)_+ units from the exclusive budgets b_ij, cheapest pairs first. The unweighted extra cost is precisely (Σ medians−1)_+.
- The sharp simultaneous factor for three sites is **4/3 even with an arbitrary finite alphabet**. If R=0 it is immediate. Otherwise normalize b by R: the normalized pair amounts β satisfy β_i+β_j≤1 for distinct pairs, since those two pairs share a site and both exclusive masses must fit in its residual marginal. For caps (4/3)d, the criterion becomes Σ_i(4β_i−1)_+≤3. With three positive terms use Σβ_i≤3/2; with two use β_i+β_j≤1; with one use β_i≤1. For sharpness use the three uniform laws on {1,2}, {2,3}, {1,3}; two pair equalities cannot occur together, so some disagreement is ≥2/3 versus TV=1/2. Mixing each law with the same new atom keeps the 4/3 lower bound at arbitrarily small positive TV.

The construction is one joint witness for a specified triple, not a single rule that works for an unlimited number of triples at once. Exact integer-token replay checked all 421875 cap triples from 3-color distributions at denominator 4 and one weighted objective per triple of laws:

```js
function pairData(a,b,c){
 let Q=0,B=[0,0,0];
 for(let i=0;i<a.length;i++){
  const r=[[a[i],0],[b[i],1],[c[i],2]].sort((x,y)=>x[0]-y[0]);
  Q+=r[0][0];B[r[0][1]]+=r[1][0]-r[0][0];
 }return [Q,B];
}
const D=4, seq=[];
function gen(t=[]){if(t.length===D){seq.push(t);return;}for(let j=0;j<3;j++)gen([...t,j]);}
gen();
const groups=new Map;
for(const s of seq){const m=[0,0,0];for(let x of s)m[x]++;const key=m.join(",");if(!groups.has(key))groups.set(key,{m,s:[]});groups.get(key).s.push(s);}
let num=0;
for(let a of groups.values())for(let b of groups.values())for(let c of groups.values()){
 const [Q,B]=pairData(a.m,b.m,c.m),TV=B.map(x=>D-Q-x), vals=[];
 for(let Y of b.s)for(let Z of c.s){const X=a.s[0];let e=[0,0,0];for(let i=0;i<D;i++){e[0]+=Y[i]!==Z[i];e[1]+=X[i]!==Z[i];e[2]+=X[i]!==Y[i];}vals.push(e);}
 const budget=[1,2,5], W=budget.map((w,i)=>[w,i]).sort((a,b)=>a[0]-b[0]);let C=B.reduce((s,x)=>s+x,0),debt=Math.max(0,C-(D-Q)),opt=TV.reduce((s,v,i)=>s+v*budget[i],0);
 for(let [w,i] of W){let x=Math.min(B[i],debt);debt-=x;opt+=x*w;}
 if(Math.min(...vals.map(v=>v.reduce((s,x,i)=>s+x*budget[i],0)))!==opt)throw Error("weighted");
 for(let L0=0;L0<=D;L0++)for(let L1=0;L1<=D;L1++)for(let L2=0;L2<=D;L2++){
  const L=[L0,L1,L2], pred=L.every((x,i)=>x>=TV[i])&&B.reduce((s,b,i)=>s+Math.max(0,b-L[i]+TV[i]),0)<=D-Q;
  if(vals.some(v=>v.every((x,i)=>x<=L[i]))!==pred)throw Error("box");num++;
 }
}
if(num!==421875)throw Error(num);
```

## Three archival pointers

- [July triple-overlap moment LP](https://github.com/eliottcassidy2000/math/blob/232dd99bef09b41abe31e878a82137160e54a9fb/01-canon/theorems/THM-1122-triple-overlap-moment-lp.md): pairwise tests lose a common multiplicity constraint. Here the missing triple restriction is exact and the budget can be realized with disjoint atoms, not just relaxed by moments.
- [August marginal fiber product](https://github.com/eliottcassidy2000/math/blob/0bec68fc95ac71bd7b75f6c26c678d06f1694f21/00-navigation/META-PATTERNS.md#join-compatibility-fibers-before-comparing-marginal-sizes): keep a common label quotient before scalarizing. Here it is essential to extract common mass per color before summing the three overlaps.
- [August boundary-generator coupling](https://github.com/eliottcassidy2000/math/blob/a646f64bf91fa88ccd791b4c70270e95a9970255/01-canon/theorems/THM-3984-boundary-generator-coupling-criticality-and-holomorphic-time-form.md): a retained boundary coordinate can obstruct a hoped-for lift rather than giving another free parameter. Here the concrete obstruction is the residual total R, which cannot be allocated independently to the three pairs. The algebraic result does not imply the probabilistic one.
