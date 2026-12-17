# Exact one-error M3c rotation capacities: intervals beat anchored prefixes

The [rotation fiber](https://github.com/eliottcassidy2000/math/blob/acf87ef15dafe167021eeddaabe428d39b1b9671/research/m3c-rotation-adaptive-noisy-edge-budget-sphere-plus-constant.md) identifies the hidden cut on a circle of R candidates. A query is one physical arc, taking the indicator of a contiguous interval. Assume the same partition can be realized by at least three distinct physical arcs. We allow one wrong response and no erasures. No physical arc is ever reread.

**Thirteen candidates require exactly seven adaptive arc reads.** Queries restricted to prefixes of a single linearization require eight. More generally, the exact maximum R at depths 3 through 11 is:

| reads | sphere cap | all intervals | fixed anchored prefixes |
|---:|---:|---:|---:|
| 3 | 2 | 2 | 2 |
| 4 | 3 | 2 | 2 |
| 5 | 5 | 4 | 4 |
| 6 | 9 | 8 | 7 |
| 7 | 16 | 16 | 12 |
| 8 | 28 | 28 | 22 |
| 9 | 51 | 50 | 40 |
| 10 | 93 | 92 | 76 |
| 11 | 170 | 170 | 142 |

These are finite exact capacities, not an all-size characterization. For instance at depth 9 there are 51 candidates at the sphere cap. If the first interval contains k candidates, its branch weights are 51+8k and 51+8(51−k). One is at least 259, beyond the available 256 transcripts. This is a first-split obstruction for any binary question, not just a cyclic interval.

## Exact recurrence and why it respects physical marks

Use disjoint sets A and B for candidates that have used zero and one error on the received transcript. A question F produces states
```
yes: (A∩F, (B∩F) ∪ (A\F))
no:  (A\F, (B\F) ∪ (A∩F)).
```
With r reads left, |A|+|B|≤1 wins immediately. If (r+1)|A|+|B|>2^r the state is impossible: the possible transcripts under the allowed future lies are disjoint between candidates. Otherwise the state wins iff some interval has both children winning at depth r−1. Complementary intervals are redundant. Questions constant on A∪B can be skipped: on their truthful branch the candidate sets stay unchanged. The recursion searches all meaningful partitions; ordering by imbalance only accelerates it.

After three observations of a partition, a candidate on its observed minority side would already need at least two wrong answers. Consequently that partition can no longer split A∪B. Any strategy using only nonconstant questions therefore uses each partition at most three times, and distinct physical arcs realizing it suffice. Different partitions use disjoint arc pools because an arc has only one induced partition. Thus the state need not store copy counts.

Feasibility is monotone in R: restrict a strategy to any cyclically ordered subset and discard constant questions. The restricted interval is still an interval, or a prefix in the fixed-root case, and the preceding three-copy argument applies again. Hence descending from the sphere cap to the first winning R certifies the whole row of the table.

## Three archive transfers
- [Multi-tail sheet capacity](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/01-canon/theorems/THM-2064-multitail-sheet-capacity-and-dyadic-seam.md) distinguishes a full capacity inequality from a realizable common phase. Here the sphere bound can fail at the very first split.
- [Dyadic overlap](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/05-knowledge/results/absolute_gluing_first_dyadic_overlap_20261209.md) preserves an otherwise-invisible mixed direction at a seam. Here moving both interval endpoints, rather than holding one fixed, is exactly the extra operation needed at thirteen.
- [Tournament seesaw experiment](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/04-computation/beta1_beta3_seesaw_experiments.py) cuts at each named vertex before comparing local observations. Similarly the recursive state keeps the exact viable labelled sets, not merely their counts.

This is a marked tournament query theorem; it does not build a physical Mondrian wire.

## Exact replay
```js
function solve(n,cap,prefix=false){
const full=(1n<<BigInt(n))-1n,Q=[];
if(prefix)for(let l=1;l<n;l++)Q.push((1n<<BigInt(l))-1n);
else for(let i=0;i<n;i++){let f=0n;for(let l=1;l<n;l++){f|=1n<<BigInt((i+l-1)%n);if(f<(full^f))Q.push(f);}}
const wt=x=>{let t=0;while(x){x&=x-1n;t++;}return t;};
const mem=new Map();
function can(A,B,r){
 if(wt(A|B)<=1)return true;
 if(!r||(r+1)*wt(A)+wt(B)>2**r)return false;
 const key=[A,B,r].join(','); if(mem.has(key))return mem.get(key);
 let useful=[];
 for(const f of Q){
  const g=full^f;
  if(!(f&(A|B))||!(g&(A|B)))continue;
  const Y=A&f, N=A&g, y=(B&f)|N, b=(B&g)|Y;
  const wy=r*wt(Y)+wt(y),wn=r*wt(N)+wt(b);
  if(Math.max(wy,wn)<=2**(r-1))useful.push([Math.abs(wy-wn),Y,y,N,b,wy,wn]);
 }
 useful.sort((u,v)=>u[0]-v[0]);
 for(const [,Y,y,N,b,wy,wn] of useful){
  if(wy>=wn?(can(Y,y,r-1)&&can(N,b,r-1)):(can(N,b,r-1)&&can(Y,y,r-1))){mem.set(key,true);return true;}
 }
 mem.set(key,false);return false;
}
let q=0;while((q+1)*n>2**q)q++;
let r=q;if(cap!==undefined)return can(full,0n,cap); while(!can(full,0n,r))r++;
return [n,q,r,mem.size];
}
const expected = [[2,2],[2,2],[4,4],[8,7],[16,12],[28,22],[50,40],[92,76],[170,142]];
for(let r=3;r<=11;r++)for(const prefix of [false,true]){
 let n=Math.floor(2**r/(r+1));
 while(!solve(n,r,prefix))n--;
 if(n!==expected[r-3][+prefix])throw Error([r,prefix,n]);
}
```
