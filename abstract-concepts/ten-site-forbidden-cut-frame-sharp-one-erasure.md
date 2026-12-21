# 37 four-cut checks are sharp for one erased check at ten sites

After the three binding comparison types pin the low Fourier weights, [Euler's argument](https://github.com/eliottcassidy2000/math/blob/a6fcdb3e6c09eaccb725b88cb50257ee63b486d8/research/two-hidden-pairs-ten-sites-excluded-layer-fourier-proof.md) leaves only an omitted-pair residual and one constant. [Heraclitus's 36-check result](https://github.com/eliottcassidy2000/math/blob/9ddf4363291c45e8b3041e6bbd905f462f65bd38/research/heraclitus-ten-site-cut-rigidity-thirty-six-forbidden-layer-reads.md) is sharp before losses. With all singleton tests trusted, **37 named four-cut tests are necessary and sufficient if any one four-cut test is erased**. An explicit 40-test bank also survives two erasures; its optimality is not asserted. This is a linear residual-certificate result, not a new cut bank for the original sensing game.

On n sites write the residual evaluation as
     
    F(S)=t+Σ_(ij) d_ij (−1)^[|S∩{i,j}|].
     
Define B=t+Σd and r_i=Σ_j d_ij. Singleton conditions are r_i=B/2; they are n independent conditions. At n=10 the remaining dimension is 46−10=36, proving the 37 lower bound. A four-cut condition becomes Σ_(ij⊂S)d_ij=3B/4.

For an analytic base valid for the omitted-pair model at any n≥6, fix anchors 0,1, and take all four-sets containing them. Put m=n−2, u=d_01, s_i=d_0i+d_1i. Their equations yield d_ij=3B/4−u−s_i−s_j for nonanchors. Degree equality forces all s_i=S. The anchor degree sums give 2u+mS=B, and the other degrees give S+(m−1)d_ij=B/2. Solving yields S=−B/[2(m−2)] and d_ij=−S. Write d_0i=S/2+z_i, d_1i=S/2−z_i, with Σz_i=0. A quartet with 0 and three nonanchors says their z sum is 3B(m−3)/[4(m−2)]. Take the four triples of a fixed 4-set, then one triple with two of those four and each other site. This is a full-rank triple incidence matrix: the initial block is J−I and each later row adds its own new coordinate. Since each row sum is 3, the equations force the entire z vector constant and hence zero; then B=0. This proves there are exactly binom(n,2)−n+1 needed four-cuts for this pair residual, without requiring m coprime to 3 or making a rigidity claim for actual larger banks.

## Erasure certificate at n=10

Use nonanchor set 2,…,9 and fixed 4-set {2,3,4,5}; for the extra triples use pair {2,3}. Add only {1,2,3,4} for one erasure. For two erasures also add {2,6,7,8}, {1,3,6,9}, {1,2,7,9}. The check below changes to the basis of ten singleton rows and 36 four-cut rows modulo 1009. The first added row is nonzero in every one of the 36 four-cut basis directions, hence replaces any one. For all four added rows, each of the 36 columns has at least two nonzeros, and the columns are pairwise nonproportional: one missing base direction is recoverable with another missing check, and two missing base directions are recoverable from the four additions. Nonzero modular minors are sufficient over the rationals and reals.

```js

const E=[],basis=Array.from({length:10},(_,i)=>[i]);
for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)E.push([i,j]);
for(let i=2;i<10;i++)for(let j=i+1;j<10;j++)basis.push([0,1,i,j]);
for(let i=2;i<=5;i++)basis.push([0,...[2,3,4,5].filter(j=>i!==j)]);
for(let i=6;i<10;i++)basis.push([0,2,3,i]);
const q=1009,mod=x=>(x%q+q)%q,N=46;
const row=S=>[1,...E.map(([i,j])=>(S.includes(i)===S.includes(j)?1:-1))];
const mat=basis.map((S,i)=>row(S).concat(Array.from({length:N},(_,j)=>i===j?1:0)).map(mod));let inv=[0];
for(let i=1;i<q;i++){let z=1;while(z*i%q!==1)z++;inv.push(z);}
for(let r=0;r<N;r++){let k=mat.findIndex((a,i)=>i>=r&&a[r]);[mat[k],mat[r]]=[mat[r],mat[k]];mat[r]=mat[r].map(v=>mod(v*inv[mat[r][r]]));for(let j=0;j<N;j++)if(j!==r){const c=mat[j][r];mat[j]=mat[j].map((x,k)=>mod(x-c*mat[r][k]));}}
function vector(S){const b=row(S);return Array.from({length:36},(_,j)=>mod(mat.reduce((z,T,k)=>z+b[k]*T[N+10+j],0)));}

const extras=[[1,2,3,4],[2,6,7,8],[1,3,6,9],[1,2,7,9]].map(vector);
if(!extras[0].every(Boolean))throw Error("one loss");
const keys=new Set();
for(let i=0;i<36;i++){
 const C=extras.map(x=>x[i]);
 if(C.filter(Boolean).length<2)throw Error("one base + one extra loss");
 const key=C.map(x=>mod(x*inv[C[0]])).join();
 if(keys.has(key))throw Error("two base losses"); keys.add(key);
}
```

## Three historical connections

- [Gilbreath suffix-erasure triangle](https://github.com/eliottcassidy2000/math/blob/23ede89cee36f40d247bef029b79a26f4046fb3c/research/cauchy_gilbreath_suffix_erasure_odd_cycle_threshold_20261214.md): every individual input pair may remain distinguishable but a common decoder can still lose rank. That is why the two-loss test here compares whole projective columns, not individual incidence counts.
- [Rooted graph extension versus pair tomography](https://github.com/eliottcassidy2000/math/blob/23ede89cee36f40d247bef029b79a26f4046fb3c/05-knowledge/results/rooted_graph_costs_20261020/README.md): the reduction to pair variables is valid only after the comparison families eliminate the higher coordinates. Pair tomography alone would be insufficient for the original cut bank.
- [Hadwiger–Nelson cube boundary](https://github.com/eliottcassidy2000/math/blob/23ede89cee36f40d247bef029b79a26f4046fb3c/05-knowledge/results/hadwiger_six_seven_eight_20261025/cube_boundary/RESULT.md): a missing Walsh sector and a missing coloring are different obstructions. Here the resulting low-dimensional slice is a certified Fourier residual, distinct from physical feasibility of a new sensing or coloring instance.
