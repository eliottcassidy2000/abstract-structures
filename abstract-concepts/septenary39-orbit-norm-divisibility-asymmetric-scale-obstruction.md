# Orbit-sum divisibility excludes small positive scales without requiring full symmetry

Start with the [four minimal 490-permutation pools](https://github.com/eliottcassidy2000/math/blob/2ff422cb0821c785f43674a54d5d931ec54de27b/research/septenary39-minimum-eight-lift-pool-odd-scale-490.md), masks 17, 34, 80, 96 in its stable order. Each carries signed scale one. The [normalizer-invariant positivity census](https://github.com/eliottcassidy2000/math/blob/87bc21336b3a8778d96ba9f054c9a23342911a93/research/septenary39-order21-minimum-carrier-exact-conductors.md) keeps all order-21 symmetry and therefore does not by itself exclude asymmetric banks. Keeping the divisibility of an orbit sum lets us recover inequalities for weaker symmetry:

- **No bank on any of these four pools realizes scales 1–4**, even with repetitions and *no symmetry assumed*. The same test excludes scale 5 on masks 17 and 34, and scale 6 on masks 80 and 96. Passing the test on the other pools at 5 or 6 does not give a bank.
- **No sevenfold-invariant bank on any of the four pools realizes an odd scale below 23.** Through 23, precisely 8, 12, 16, 20, 23 pass the orbit-sum test at sevenfold symmetry. This excludes 21 even on masks 80 and 96, where the ordinary unmarked order-21 test at 63 passes. The marked sum at 69 passes; whether it splits to scale 23 remains open. With the [explicit scale-31 bank](https://github.com/eliottcassidy2000/math/blob/af166857a5056e1852c395d7b559d57773397c1e/research/septenary39-explicit-odd-scale31-and-490-row-cutoff55.md), the least odd sevenfold scale on these four pools lies between 23 and 31.

These are support restrictions, not conclusions about the unrestricted 39-row problem.

## Why the stronger test is valid

Let N be the order-21 Singer normalizer, H either its order-seven subgroup or the trivial group, and x a hypothetical H-invariant multiplicity vector with Ax=dD. Sum x over the cosets N/H. Since A is equivariant and D is invariant, the result y is N-invariant, nonnegative and satisfies Ay=[N:H]dD. On an N-orbit O, the multiplicity at any row is
```
y(O) = ([N:H]/|O|) sum_{r in O} x(r).
```
For trivial H, this is a multiple of 21/|O| on every orbit. For H of order seven, it is a multiple of 3 whenever O is just one H-orbit (sizes one or seven), and has no additional divisibility when O splits into three equal H-orbits. In both cases these conditions describe the exact orbit-sum image of the **ambient** nonnegative coefficient monoid: allocate each orbit's total to one H-orbit. That allocation need not preserve the original transport constraints Ax=dD. Thus a failed test is an exclusion, but a pass is only permission to try the finer equations. A sharp distinguishing example is 63 on pool 80: the unrestricted 21-invariant lift at 63 exists, but none satisfies the required divisibility at the fixed Singer orbits.

The [marked Gilbreath prime-phase ledger](./gilbreath-hub-marked-large-prime-obstruction-rank.md) is a useful analogy: common offset counts do not replace keeping the same labeled choices. Here the labels that survive aggregation are stabilizer indices; the information still missing is the distribution of coefficients among the smaller orbits. The next exact test is to split each passing orbit total into H-orbit coefficients and impose the original 175 Singer cell equations without averaging.

## Replay

Start with the [minimum-pool setup](https://github.com/eliottcassidy2000/math/blob/ca343eb82eeaab48f143e43f200b8b5e88fbf623/research/littlewood-septenary39-outside-all-minimum-invariant-lifts.md) through the `lift carrier` assertion. Append the [normalizer setup](https://github.com/eliottcassidy2000/math/blob/5a24d6c29418f50290fbbcd25c100048c235313e/research/septenary39-singer-normalizer-all-scales-from-three.md) from `const g=V` until immediately before `function no(d)`. Then run the code below. Every pool has 30 normalizer orbits. It suffices to impose one equation per normalizer cell orbit. Divide each unknown by its forced orbit multiplier, do exact normalized integer row elimination, then enumerate the five or six free variables. A pivot equation gives an integer interval for its linear form from the pivot's nonnegative capacity, plus divisibility by the pivot coefficient. Interval pruning can only discard infeasible branches. Each positive result is expanded and checked on the original 1,225 cells.

```js
const output=[];
for(const which of [3,21]){
for(const mask of [17,34,80,96]){
 const U=new Set(out.solutions.flatMap((L,i)=>mask>>i&1?L.flatMap(([j])=>GA.map(h=>ix.get(act([...keys[j]].map(Number),h).join()))):[]));
 const ins=cols.filter(([i])=>U.has(i)), M=ins.map(([i,C])=>new Map(C)), n=M.length;
 const J=[];const seen2=new Set;
 for(let i=0;i<1225;i++){if(seen2.has(i))continue;J.push(i); for(const h of norm)seen2.add(cact(i,h));}
 const mult=ins.map(([i])=>which===21?21/O.get(i).length:O.get(i).length%3===0?1:3);
 const orig=J.map(j=>[...M.map((c,i)=>(c.get(j)||0)*mult[i]),desired[j]]),cap=M.map((c,i)=>Array.from(c,([j,w])=>[desired[j],w*mult[i]]));
 const H=[],A=orig.map(x=>x.map(BigInt));const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
 for(let k=0;k<n;k++){
  const r=A.findIndex((x,j)=>j>=H.length&&x[k]);if(r<0)continue;const p=H.length;[A[p],A[r]]=[A[r],A[p]];
  if(A[p][k]<0n)A[p]=A[p].map(x=>-x);
  for(let j=0;j<A.length;j++)if(j!==p&&A[j][k]){const a=A[p][k],b=A[j][k];A[j]=A[j].map((x,i)=>x*a-A[p][i]*b);const g=A[j].reduce(gcd,0n);if(g>1n)A[j]=A[j].map(x=>x/g);}
  H.push(k);
 }
 const F=ins.map((_,i)=>i).filter(i=>!H.includes(i));
 if(A.slice(H.length).some(x=>x.some(Boolean)))throw Error("rank");
 const B=A.slice(0,H.length).map(x=>x.map(Number));
 if(!B.flat().every(Number.isSafeInteger))throw Error("int");
 const P=B.map((x,i)=>[H[i],x[H[i]],x[n],F.map((j,i)=>[i,x[j]]).filter(z=>z[1])]).sort((a,b)=>a[3].length-b[3].length);
 function solve(d){
 let N=0;
 const limit=cap.map(list=>list.reduce((s,[a,b])=>Math.min(s,Math.floor(d*a/b)),Infinity));
 if(B.some(x=>x.reduce((s,v,i)=>s+Math.abs(v)*(i===n?d:limit[i]),0)>2**50))throw Error('arithmetic bound');
 function go(L,U){
  N++;
  let progress=true;while(progress){progress=false;
   for(const [p,c,w,C] of P){
    const b=d*w,a=b-c*limit[p];let l=0,h=0;
    for(const [i,x] of C){l+=x*(x>0?L[i]:U[i]);h+=x*(x>0?U[i]:L[i]);}
    if(l>b||h<a||(l===h&&(b-l)%c))return;
    for(const [i,x] of C)if(L[i]!==U[i]){
     const lo=l-x*(x>0?L[i]:U[i]),hi=h-x*(x>0?U[i]:L[i]);
     let z=Math.max(L[i],Math.ceil(x>0?(a-hi)/x:(b-lo)/x)),y=Math.min(U[i],Math.floor(x>0?(b-lo)/x:(a-hi)/x));
     if(z>y)return;
     if(z!==L[i]||y!==U[i]){L[i]=z;U[i]=y;progress=true;}
    }
   }
  }
  let j=L.findIndex((l,i)=>l!==U[i]);if(j<0){
   const X=Array(n);F.forEach((i,j)=>X[i]=L[j]);for(const [i,c,w,C] of P)X[i]=(d*w-C.reduce((s,[j,x])=>s+x*L[j],0))/c;return X;
  }
  for(let i=L[j];i<=U[j];i++){const l=L.slice(),u=U.slice();l[j]=u[j]=i;const X=go(l,u);if(X)return X;}
 }
 const X=go(F.map(()=>0),F.map(j=>limit[j]));if(X&&(!X.every(x=>Number.isInteger(x)&&x>=0)||!orig.every(x=>x.slice(0,-1).reduce((s,a,i)=>s+a*X[i],0)===x[n]*d)))throw Error("certificate");
 return {d,N,cert:X?.flatMap((w,i)=>w?[[ins[i][0],w*mult[i]]]:[])};
 }
 const Sc=[];for(let d=1;d<=(which===3?23:6);d++){const Q=solve(which*d);Sc.push({...Q,d});}
 for(const {d,cert} of Sc)if(cert){const z=new Int16Array(1225);for(const [i,w] of cert)for(const p of O.get(i))for(const j of cells(perms[p]))z[j]+=w;
 if(z.some((w,j)=>w!==which*d*desired[j]))throw Error('expanded certificate');}
 output.push([which,mask,Sc.filter(x=>x.cert).map(x=>x.d)]);
}
}
const ans=JSON.stringify(output);
if(ans!==JSON.stringify([[3,17,[8,12,16,20,23]],[3,34,[8,12,16,20,23]],[3,80,[8,12,16,20,23]],[3,96,[8,12,16,20,23]],[21,17,[6]],[21,34,[6]],[21,80,[5]],[21,96,[5]]]))throw Error(ans);
console.log(ans);
```
