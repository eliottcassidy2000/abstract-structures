# Which of the 64-guard full-union wheel obstructions actually cover by one mask?

[Hadamard's original 64-switch period](https://github.com/eliottcassidy2000/math/blob/401f8a6a07a52cc83f77cb8ad59c683b60165be2/research/hadamard-gilbreath-two-fold-64-guard-wheel-below-one.md) has full-union exponent 0.96008510125926… . For that exact period, requiring every mask individually admissible has coefficient **0.95958154237407…**. This is not an improvement over [Erdős's later rewritten template](https://github.com/eliottcassidy2000/math/blob/34c43c91e9d012873de54b491e77d4d6c622446a/research/erdos-gilbreath-two-fold-64-guard-local-rewrite-0947.md), which changes the input rows. It isolates the cost of forgetting the switch labels while holding the geometry fixed.

Use the [component test](https://github.com/eliottcassidy2000/abstract-structures/blob/609eef6de0fe12d4b4578845e7c182c799d748e7/abstract-concepts/gilbreath-three-guard-individual-mask-exponent.md): in the wheel graph, a component admits choices covering its unanchored vertices iff it has an anchor or a cycle. For the limiting graph one must keep raw edge displacements. A cycle can certify coverage on the actual prime wheel only if its raw displacement sum is zero, or if a separate lift argument applies. Here **all** unanchored components at the threshold in question are unicyclic and their cycle displacements are exactly zero. There are 43 such components in each of u=1061,9435 and 6 in each of u=3347,7149. At one unit below threshold each class has an actual unanchored tree in the limiting graph.

## Certificate

Let P=10496 and u=-p^{-1} mod P. The threshold c(u) equals Hadamard's largest union gap G(u) except at the following u and P−u, listed as triples (u,G,c):

```
1 55 60
559 119 129
703 110 118
961 178 185
1513 144 147
1657 125 139
2239 128 129
3073 115 122
3091 124 139
3379 158 159
3637 143 152
3695 152 155
4339 116 128
4413 154 156
4697 145 158
4965 131 133
5033 160 169
```

To reproduce the finite certificate, use the same `rows` from the pinned source and run:

```js
let P=0,A=[],B=[];
for (const [g,m,d,s] of rows) {
  A.push(...[0,g,g+m,g+m+2*s].map(x=>P+x));
  B.push([P+g+m+s-d,2*d]); P+=g+2*m+2*s;
}
const mod=x=>(x%P+P)%P;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const replacements=new Map([[1,60],[559,129],[703,118],[961,185],[1513,147],[1657,139],[2239,129],[3073,122],[3091,139],[3379,159],[3637,152],[3695,155],[4339,128],[4413,156],[4697,158],[4965,133],[5033,169]]);
function test(u,k) {
  const H=new Uint8Array(P), adj=Array.from({length:P},()=>[]);
  const starts=A.map(a=>mod(a*u)), E=B.map(([a,d])=>[mod(a*u),mod(d*u),d]);
  for(const a of starts) for(let j=0;j<k;j++) H[mod(a+j)]=1;
  for(const [a,b,d] of E) for(let j=0;j<k;j++){
    const x=mod(a+j),y=mod(x+b);
    adj[x].push([y,d]); adj[y].push([x,-d]);
  }
  const V=Array(P);
  let trees=0, goodCycles=0, other=0;
  for(let x=0;x<P;x++) if(V[x]===undefined){
    const Q=[x]; V[x]=0;
    let anchored=false, drift=false, twice=0;
    for(const y of Q) {
      anchored ||= !!H[y]; twice+=adj[y].length;
      for(const [z,d] of adj[y]){
        if(V[z]===undefined){ V[z]=V[y]+d; Q.push(z); }
        else if(V[z]!==V[y]+d) drift=true;
      }
    }
    if(!anchored){
      if(twice===2*(Q.length-1)) trees++;
      else if(twice===2*Q.length&&!drift) goodCycles++;
      else other++;
    }
  }
  return [trees,goodCycles,other];
}
let lo=0n,n=0;
for(let u=1;u<P;u++) if(gcd(u,P)===1){
  const S=[...A,...B.flatMap(([a,d])=>[a,a+d])].map(x=>mod(x*u)).sort((a,b)=>a-b);
  const G=Math.max(...S.map((x,i)=>(S[i+1]??P)-x));
  const c=replacements.get(Math.min(u,P-u))??G;
  const [trees,cyc,other]=test(u,c);
  if(trees||other||!test(u,c-1)[0]) throw Error([u,G,c]);
  if(cyc!==({1061:43,9435:43,3347:6,7149:6}[u]??0)) throw Error("cycle");
  lo+=BigInt(P)*10n**15n/BigInt(c); n++;
}
if(n!==5120||lo!==314435679805136587618n) throw Error("arithmetic");
```

For completeness, the finite prime-wheel threshold is c(u)p/P+O(1). In coordinates multiplied by P inverse, each limiting cell lifts to a block of residues, with each start's actual displacement from its limiting location bounded in number of residue cells. At c(u) every cell has a bounded path to an anchor or a zero-displacement cycle. Translating the whole limiting picture by a fixed number of actual residue cells and increasing the tested interval length by twice that number gives a common margin for all paths, and the zero-displacement cycles close exactly. At c(u)−1 an unanchored tree is present. With normalized length c(u)−C/p, a small interior interval at the right of the corresponding limiting unit cell sees that entire same tree. For sufficiently large fixed C it contains a residue far enough from interval endpoints for every edge, absent edge, and absent anchor around the lifted tree to agree. This includes the possibility of terminal anchors, which add only O(1) to interval lengths. A tree cannot cover all its vertices. This proves both sides of the threshold, rather than assuming a limiting cycle closes. The leading cost is therefore the exact rational sum (1/(64·5120)) sum_u P/c(u); its error enclosure uses the displayed integer `lo` and the upper numerator `lo+5120`, divided by 327680000000000000000. The prime number theorem in the fixed progression classes gives the exponent. Actual all-mask consecutive-prime realization remains conditional on Dickson.

## Archive checks

- [Sandpile and even-graph observer](https://github.com/eliottcassidy2000/math/blob/f73d0675ee86ddae5e1a7979cb22f0d2486fc0af/07-reflections/three-avenues-even-graph-cycle-sandpile-cut-zeta-spectrum-through-the-observer-opus-20260630.md): distinguishes a marked sink from a free cycle; a tree pays for its missing anchor here.
- [Sudoku's additive trits](https://github.com/eliottcassidy2000/math/blob/f73d0675ee86ddae5e1a7979cb22f0d2486fc0af/research/sudoku-mod27-five-additive-trits.md): the allowed report retains less than the labeled physical slot; likewise a site occurring twice in the union does not automatically furnish two independent choices.
- [The two/three interaction census](https://github.com/eliottcassidy2000/math/blob/f73d0675ee86ddae5e1a7979cb22f0d2486fc0af/05-knowledge/results/two_three_wheels_synthesis_20261116/LIST.md): distinguishes equality in a quotient from an exact arithmetic relation, the issue with winding cycles.
