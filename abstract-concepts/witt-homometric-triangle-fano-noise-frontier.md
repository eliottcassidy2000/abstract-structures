# The homometric triangle phase has an exact fault budget

The [homometric selector construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5b4db406a1e3aabeb999a121fc9f5fcc90570e00/sources/split-witt-doubled-code-homometric-bent-selector-triples.md) hides four phase bits from every named pair count. Its triangle probes have a restricted alphabet, which exacts a price under erasures. With one wrong report and e flagged erasures, the optimal physical-probe budget is
   
    adaptive: 7+e;
    fixed: 7t, 7t+3, 7t+6 for d=3+e=3t, 3t+1, 3t+2 respectively.

In particular one error plus one flagged erasure needs eight adaptive probes but ten fixed, and two erasures need nine adaptive but thirteen fixed. Here distinct probes may estimate the same logical Fano-line parity using different address shifts; probes are counted individually. This is not a bound for arbitrary queries to the selector or board.

## Every named triple gives a Fano line or no information

Write the sign at address (x,y,b) as (-1)^(x·y+g(y)), with x,y in F₂³ and g(0)=0. For arbitrary two address shifts (a,r,c),(b',s,d'), the normalized third-order correlation is
   
    (-1)^(a·s + b'·r + g(r)+g(s)+g(r+s)).

On summing over x, only y=r+s survives, which proves the formula. With independent r,s the unknown term is the parity of g on the three nonzero points of their Fano line; with dependent r,s it is zero. The x and spare-bit shifts only change a known sign or leave the answer unchanged. Replacing a lost probe by a new shift on the same line therefore works. All one- and two-point statistics are already constant in the family, so further taking joint counts at a fixed triple yields no extra unknown sign.

## Code, lower bounds, and constructions

Index the seven Fano lines by their nonzero normals h in F₂³. The seven line parities form a four-dimensional code because their kernel in the seven g-values consists exactly of the three-dimensional linear functions. The sum of h times the corresponding parity is zero: for each point y, the three normals annihilating y add to zero. Thus the code is exactly the kernel of the 3×7 matrix of nonzero normals. Its nonzero supports are the seven Fano lines in the normal coordinates, their seven complements, and all seven positions. This follows by inspecting weights three and four, using that all seven columns add to zero; no weight one or two is possible.

For a fixed bank let w_i be the counts of its seven line types. The required distance d=3+e implies W(L)=Σ_{i∈L}w_i≥d for every weight-three support L. Since each coordinate belongs to three such lines, total m≥ceil(7d/3).
- d=3t: weight t at every coordinate attains 7t.
- d=3t+1: add one to the three points of a Fano line. Every line intersects it, and every complement already has weight at least 4t≥3t+1. This attains 7t+3.
- d=3t+2: the volume bound m=7t+5 would leave exactly one extra incidence above 7d, so six lines would have weight d and one d+1. For a point off the exceptional line, summing its three incident line weights gives 3d=m+2w_i, impossible because 3d−m=2t+1 is odd. Add one instead to six of the seven coordinates: every line gets at least two extra, every complement at least three, and m=7t+6 works.

Adaptively, query all seven types and reissue a flagged erasure using a fresh shift. The binary Hamming decoder then corrects one lie. For the converse, erase the first e reports. For each of the 16 phases and each possible position of one lie among the remaining k=m−e successful reports, the adversary obtains a distinct transcript for that phase (include the no-lie transcript). Different phases must have disjoint transcript sets. Therefore 16(k+1)≤2^k, so k≥7. Shorter branches can be padded. Repeating one logical line need not repeat a physical address shift; if the protocol exhausts its physical choices, the formulas assume further repeats are available.

```js
function replay(){
const p=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const L=Array.from({length:7},(_,i)=>Array.from({length:7},(_,j)=>j).filter(j=>!(p((i+1)&(j+1))&1)));
const words=Array.from({length:128},(_,g)=>L.reduce((s,l,i)=>s|((l.reduce((x,j)=>x^(g>>j&1),0))<<i),0));
const C=[...new Set(words)].filter(Boolean);
const histogram=C.reduce((z,x)=>(z[p(x)]++,z),Array(8).fill(0));
if(histogram.join()!=='0,0,0,7,7,0,0,1')throw Error('code');
function exist(m,d,V=[]){
 if(V.length===6){V=V.concat(m);return C.every(x=>V.reduce((a,w,i)=>a+((x>>i&1)*w),0)>=d);}
 for(let i=0;i<=m;i++)if(exist(m-i,d,[...V,i]))return true;
 return false;
}
const budgets=[];
for(let d=3;d<=8;d++){
 const m=7*Math.floor(d/3)+[0,3,6][d%3];
 if(exist(m-1,d)||!exist(m,d))throw Error(d);
 budgets.push(m);
}
return {histogram,budgets};
}
console.log(replay()); // fixed: 7,10,13,14,17,20 for d=3,...,8
```

Archive lenses: [the elliptic Fano twist tower](https://github.com/eliottcassidy2000/math/blob/4c4a0b12a8dc85a46e695035be03c7ae0cf8ed52/05-knowledge/results/fano_multiquadratic_twist_tomography_20261130/README.md) uses the seven nontrivial squareclasses as actual named channels; [the Lucas shared audit](https://github.com/eliottcassidy2000/math/blob/4c4a0b12a8dc85a46e695035be03c7ae0cf8ed52/research/gilbreath-linear-lucas-one-error-with-erasure-budget.md) separates logical retries from physical rereads; [the Petersen five-packet decomposition](https://github.com/eliottcassidy2000/math/blob/4c4a0b12a8dc85a46e695035be03c7ae0cf8ed52/05-knowledge/results/nim39_fraction_dynamics_20261210/PETERSEN-OGG-SIERPINSKI.md) is a separate example where relation geometry controls observability. The budget here is for an explicit finite phase register, not cross-prime gluing.
