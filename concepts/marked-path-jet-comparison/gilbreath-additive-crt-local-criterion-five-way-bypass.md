# Additive CRT lifts: a finite criterion, and the five-way bypass

The five marked branches with history 3124 cannot share one translated residue: [Euler found that their union fills mod 13 and mod 17](https://github.com/eliottcassidy2000/math/blob/4c7f6ff9ceea95ebb673a12a44d43ae841438eef/research/euler-wheel1155-five-way-history-common-lift-classification.md). Nevertheless they fit into **one admissible 90-form family**. Four roots form a rectangle, and the fifth is an extra bypass root. This is a joint single-parameter lift, not five independent applications of a conjecture. Dickson's conjecture would realize the five actual consecutive-prime blocks simultaneously at one parameter, at five different roots; no occurrence is proved.

## Finite local-to-global criterion

Let a finite address set I be a subset of an integer box, and give address i a retained finite set A_i of even integer offsets in [0,D]. Write T for the total number of retained sites counted with addresses. Require roots of the form Mt+b+sum_j u_j i_j, and that every odd-position hole at every address have a fixed prime divisor on the progression. The following criterion is necessary and sufficient for an admissible family with disjoint blocks:

At every prime p≤T, there exist b_p and u_{jp} for which b_p+sum_j u_{jp}i_j+a is nonzero modulo p for every i and every a in A_i. Any prescribed wheel phases must also be respected at their primes.

Necessity: if an admissible progression exists, choose a parameter residue avoiding all retained zeros at p, and absorb its common shift into b_p. Sufficiency: include those finitely many primes in M and apply CRT to the coefficients. For each remaining skipped pair (i,a), take a fresh prime q so large that all phase differences below are smaller than q in magnitude. Choose an integer linear function L on the address box taking distinct values at its addresses (mixed-radix digits suffice). Impose the affine phase
```
r_q(j) = −a + (D+1)(L(j)−L(i)).
```
This kills the intended hole and no retained offset: at address i because the hole is not retained, and elsewhere because the (D+1)-multiple is too large to cancel a difference of offsets. Add this q to M. The unconstrained primes are larger than T, so at most T forbidden parameter residues cannot exhaust them. After CRT, add multiples of M to the coefficients along L to make the intervals disjoint. This proves the criterion without a common envelope and without a shore-separability hypothesis on skipped offsets. Separate prescribed phases at the same prime are included as part of its single local affine test. The proof may be wasteful in guard count; it is an existence theorem.

Even individual admissibility need not suffice for an additive rectangle. Give three corners offsets {0,4,6}, forcing root phase 1 mod 3, and give the remaining corner {0,2,6}, forcing phase 2 mod 3. Each is individually admissible and has the same endpoints. The rectangle equality of opposite sums fails mod 3.

## Five-way application

Use addresses (0,0,0), (0,1,0), (1,0,0), (1,1,0), (0,0,1) in that order. The full length-96 tapes have 18 retained sites each, counting the common history. At each small prime take a common phase for the four product tapes, and choose a possibly different phase for the bypass. Mod 13 this gives 4 for the product and 11 for the bypass; mod 17 it is 3 versus 2. At primes of the original wheel use parity and root residue 1046 mod 1155, the phase before history 3124.

Using the displayed phases through 89 leaves only offsets 26,30,68,72 to guard. Four extra primes suffice for this phase choice. Their residue vectors are
```
97: 2,2,71,71,71
101: 71,71,1,1,1
103: 1,35,1,35,35
107: 35,1,35,1,1
```
The certificate checks all retained sites and all skipped sites. It also checks the affine rectangle relation at every prime used and explicitly lifts to disjoint blocks. This is not a claim that four total guards from the bare wheel are optimal for this joint lift.

## Archive transfers

- [Factorial boundary packets](https://github.com/eliottcassidy2000/math/blob/1788f7b7b4aa80445acf94188df3eb59c8377830/05-knowledge/hypotheses/HYP-2728-lrc14-factorial-boundary-generated-witnesses.md) separate formal witnesses from generated ones. Here affine phase vectors are the necessary local generability test, versus independently allowed phases.
- [Rank-three wall restoration](https://github.com/eliottcassidy2000/math/blob/be7354bca9b836853190b7227a422a2f8764b14e/07-reflections/lrc14-fixed-pair-rank-three-wall-restoration-20260901.md) keeps a separate ledger for information lost by projection. Here a common phase loses the bypass; allowing coefficients to vary restores it only after checking all retained sites.
- [Anchored tournament path histograms](https://github.com/eliottcassidy2000/math/blob/5e0b8f98a895e1bbf1f3c31ccb7264a8552741c4/05-knowledge/results/pants_path_histogram_spacing_20261127/README.md) show how normalization and residue data can determine a hidden class. The example here likewise needs a named affine phase, not just a count of admissible residues.

## Replay
```js
const result=(function(){

const h="3124",W=["3534351513212","3534353313212","5334351513212","5334353313212","5312313353432"],A=W.map(w=>{let x=0;return [0,...[...h+w].map(g=>x+=2*+g)]});
const D=A[0].at(-1),U=[...new Set(A.slice(0,4).flat())],B=A[4];
const ps=Array.from({length:1000},(_,p)=>p).filter(p=>p>1&&!Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(q=>p%q===0));
const mod=(a,p)=>(a%p+p)%p,safe=(r,p,T)=>T.every(x=>mod(x+r,p)!==0);
let holes=A.map(T=>Array.from({length:(D>>1)+1},(_,i)=>2*i).filter(x=>!T.includes(x)));
const used=[], update=(p,v)=>{used.push([p,v]);holes=holes.map((H,i)=>H.filter(x=>mod(x+v[i],p)!==0));};
for(let p of ps.filter(p=>p<=90)){
 let G=Array.from({length:p},(_,i)=>i);
 let q=[2,3,5,7,11].includes(p)?(p===2?1:1046%p):G.filter(r=>safe(r,p,U)).sort((a,b)=>holes.slice(0,4).flat().filter(x=>mod(x+b,p)===0).length-holes.slice(0,4).flat().filter(x=>mod(x+a,p)===0).length)[0];
 let z=[2,3,5,7,11].includes(p)?q:G.filter(r=>safe(r,p,B)).sort((a,b)=>holes[4].filter(x=>mod(x+b,p)===0).length-holes[4].filter(x=>mod(x+a,p)===0).length)[0];
 update(p,[q,q,q,q,z]);
}
const left=holes.map(x=>x.slice()), TODO=[...new Set(holes.flat())].sort((a,b)=>a-b);
TODO.forEach((x,j)=>{
 let p=ps.filter(p=>p>D)[j],bad=mod(-x,p),G=Array.from({length:p},(_,i)=>i),bit=A.slice(0,4).map(T=>+T.includes(x)).join("");
 if(!["0000","1111","1100","0011","1010","0101"].includes(bit))throw Error("nonshore");
 let pass=G.find(r=>safe(r,p,U)),bypass=G.find(r=>safe(r,p,B));
 update(p,[...bit].map(t=>+t?pass:bad).concat(B.includes(x)?bypass:bad));
});
if(holes.some(x=>x.length))throw Error("missing guard");
for(let [p,v] of used){
 if(mod(v[0]+v[3]-v[1]-v[2],p)||v.some((q,i)=>!safe(q,p,A[i])))throw Error("nonadmissible");
}
let M=1n, V=[0n,0n,0n,0n];
for(let [p,v] of used){let t=BigInt(p),want=[v[0],v[2]-v[0],v[1]-v[0],v[4]-v[0]];
 V=V.map((z,i)=>{for(let u=0n;u<t;u++)if(mod(Number((z+u*M)%t)-want[i],p)===0)return z+u*M;throw Error("CRT");});M*=t;
}
let [x,u,v,w]=V;u+=M;v+=3n*M;w+=8n*M;let roots=[x,x+v,x+u,x+u+v,x+w];
if(roots.some((x,i)=>roots.some((y,j)=>i<j&&x+96n>=y&&y+96n>=x)))throw Error("overlap");
return {left,TODO,used,forms:A.reduce((a,b)=>a+b.length,0),M:M.toString(),roots:roots.map(String),
 saturation:ps.filter(p=>p<A.flat().length&&new Set(A.flat().map(x=>x%p)).size===p)};

})();
if(result.forms!==90||result.saturation.join()!=="13,17"||result.TODO.join()!=="26,30,68,72")throw Error("fixture");
console.log(result);
```
