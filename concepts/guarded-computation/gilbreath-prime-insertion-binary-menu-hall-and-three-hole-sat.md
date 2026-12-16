# Prime insertion menus: the exact two-to-three missing-class threshold

The [independent Mondrian binary-menu result](https://github.com/eliottcassidy2000/math/blob/cd5cdc658bcba60b6451dd23d4ef8188309642bd/research/mondrian-two-terminal-lcm-composition-barrier.md) gives 2-SAT because a collision names two options. The [prime insertion complex](https://github.com/eliottcassidy2000/math/blob/8da5db00461cb8e659e90172ec4717a3acf9ffdb/research/gilbreath-prime-insertion-complex-universality-and-next-prime-gap.md) can forbid a whole named set. The following gives an exact tractability threshold and a matching prefilter when every site requires **one of two** offsets rather than optimizing the total number of insertions.

## Model and exact matching prefilter

The input is a mandatory set H and disjoint named pairs of optional offsets, such that one offset must be selected per pair. Ask whether H plus the selected offsets misses a class at every prime. Only primes at most the number of mandatory points plus the number of pairs matter. For a tested prime p let L be the set of residue classes missed by H. Construct a bipartite graph with L on the left and the paired sites on the right; a site is adjacent to a class if one of its two options has that residue.

There exists an assignment filling the p-wheel **if and only if a matching covers L**. In a filling assignment, choose one supplying site for each hole. The sites must be distinct because one selected offset has only one residue. Conversely a matching dictates one option at each of its matched sites; choose freely elsewhere. Hall-deficient wheels can be discarded, no matter how many missing residues they have. This is stronger than dropping a wheel only when a class has no supplier: two different classes might be offered by the same site and have no other suppliers. It is the dual of [the single exposed shape matching test](https://github.com/eliottcassidy2000/math/blob/f43e6081ff84657e80b078b226780666461fa6f2/research/mondrian-signature-menu-exact-complexity-boundary.md): there one matches sites to unique shapes; here one matches holes to distinct sites to test whether a wheel could fail.

If an active wheel has no holes the input is infeasible. One hole forbids every option filling it, giving unit clauses. Two holes forbid every simultaneous pair of options that fill the two classes, giving binary clauses. Pairs from one site can be skipped. Thus whenever all matchable nontrivial wheels have at most two holes, the whole paired-offset feasibility problem reduces to 2-SAT. This is a feasibility result, not a cardinality optimization.

## Three active holes can encode arbitrary 3-SAT

Use 3-SAT with three distinct variables in each clause (tautologies can be removed; shorter clauses can be padded with fresh variables and both polarities). Give each variable a pair of named offsets. For clause j choose a different prime p_j bigger than twice the number of variables plus two; at p_j create exactly three base holes. Its three falsifying options occupy the three different holes, one each, and all other options occupy residue zero, already in H. The wheel now fills precisely when that clause is false, and each hole has exactly one supplier. Take enough mandatory offsets to cover all base residues, the maximum of p_j−3, with at least two anchors. At every other prime up to the number of selected offsets plus the base size, put every offset at residue zero. At bigger primes the selected set is too small to cover the wheel. The [CRT compiler for insertion complexes](https://github.com/eliottcassidy2000/math/blob/8da5db00461cb8e659e90172ec4717a3acf9ffdb/research/gilbreath-prime-insertion-complex-universality-and-next-prime-gap.md) realizes the simultaneous assignments as distinct integers of polynomial bit length; take distinct successive CRT periods to keep all options between the two mandatory endpoints. Only polynomially many small primes are required, and the output and all verification costs are polynomial in the formula size.

The problem is therefore NP-complete with three missing classes at each active wheel, even when each has precisely one supplier. This uses ordinary [SAT NP-completeness](https://www.cs.umd.edu/~gasarch/BLOGPAPERS/Karp.pdf), not a new claim about SAT itself. Unlike the pair-conflict cardinality hardness for ungrouped insertions, the threshold here holds for pure feasibility with exactly one choice per pair. The constructed span is not bounded by a fixed gap cap. Wheel admissibility is necessary for the chosen sites to be prime above the number of marked points; realization as **exactly** the consecutive primes in the span still uses the usual composite guards and Dickson. It is not a reduction to perfect Mondrian or a Gilbreath counterexample.

In the actual-prime example H={0,36}, optional offsets 12,18,24, the 5-wheel already shows exactly what a third hole does: all three optional offsets cannot be prime together above 5 even though all subsets of size two were observed in actual consecutive runs. An independent binary Mondrian menu with only unchanged external boundaries and pairwise shape collisions cannot reproduce that relation using binary conflicts alone on the three named bits: the assignment 111 passes every binary projection of the seven legal states.

## Three fresh archive connections

- [Tournament path-homology Betti structure](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/01-canon/theorems/THM-226-tournament-betti-structure.md): its higher-dimensional data are not a consequence of the low-degree catalogue. The exact analog here is a missing triple despite every legal-looking pair; the archive’s conjectural Betti claims are not assumptions.
- [Two Witt symbols with marked factors](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/05-knowledge/results/absolute_habiro_curved_brauer_witt_symbols_all_precisions_20261210.md): a bound in fixed marked coordinates does not automatically follow if the marks are forgotten. Here pairwise *variable labels* must be retained to detect when two holes share their only supplier.
- [Independent AK strict four-cycle audit](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/04-computation/ak_strict_c4_score_seven_four_independent_audit_thm3903.py): verify in the original named register instead of assuming a projection remembers it. Here the replay independently checks the continuum-free wheel constraints against each named SAT assignment, not only the solvability verdict.

## Compiler replay

This exhausts all 256 subsets of the eight signed three-variable clauses, checking all eight assignments each time.

```js
function primes(N){let out=[];for(let x=2;x<=N;x++)if(out.every(p=>p*p>x||x%p))out.push(x);return out;}
function compile(n,C){
 let Q=[];for(let cap=2*n+10;Q.length<C.length;cap*=2)Q=primes(cap).filter(p=>p>2*n+2);Q=Q.slice(0,C.length);
 const B=Math.max(2,...Q.map(p=>p-3)), P=primes(B+n), M=P.reduce((s,p)=>s*BigInt(p),1n);
 const J=P.map(p=>{const z=M/BigInt(p);let k=1n;while((z*k)%BigInt(p)!==1n)k++;return z*k;});
 function lift(i,f){return BigInt(i)*M+P.reduce((s,p,j)=>s+BigInt(f(p))*J[j],0n)%M;}
 const H=Array.from({length:B},(_,i)=>lift(i===0?0:i+2*n,p=>Q.includes(p)?i%(p-3):0));
 const V=Array.from({length:n},(_,i)=>[0,1].map(b=>lift(1+2*i+b,p=>{
  const j=Q.indexOf(p);if(j<0)return 0;
  const k=C[j].findIndex(([v,falseBit])=>v===i&&falseBit===b);
  return k<0?0:p-3+k;
 })));
 return {H,V,P};
}
const masks=Array.from({length:8},(_,b)=>[0,1,2].map(i=>[i,(b>>i)&1]));let checks=0;
for(let F=0;F<256;F++){
 const C=masks.filter((_,i)=>(F>>i)&1),{H,V,P}=compile(3,C);
 for(let b=0;b<8;b++){
  const E=H.concat(V.map((x,i)=>x[(b>>i)&1]));
  const got=P.every(p=>new Set(E.map(x=>x%BigInt(p))).size<p);
  if(got===Boolean((F>>b)&1))throw Error([F,b]);
  checks++;
 }
}
if(checks!==2048)throw Error(checks);

```
