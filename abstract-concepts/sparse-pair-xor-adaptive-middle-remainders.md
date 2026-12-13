# Interleaving closes the sparse pair-XOR orientation gap at (N,k)=(13,4)

The [residual block-first obstruction](https://github.com/eliottcassidy2000/math/blob/17e4bec3aa6e9c7aa7a67e656be6e9ec355c7492/research/gilbreath-sparse-xor-adaptive-one-extra-localization.md) leaves open whether one can attain the detection budget for localization when N has a middle remainder modulo k+1. Yes: with 13 slots and at most 4 occupied, 11 adaptive pair comparisons suffice, with **no** known-zero reference. The usual block-first schedule needs 12 in its worst case. Detection needs 11, so this is optimal.

## Exact signed-component minimax

A query component has two complementary internal assignments. Let its lighter assignment cost a and its heavier assignment a+w; charge all the lighter assignments to the global budget immediately. The residual state is the sorted multiset of gaps w and remaining slack K. Weight zero is a genuine unresolved component, not a discarded one. A full assignment is one subset of components to flip, as long as its total gap is ≤K. Thus the tape is uniquely determined iff every gap exceeds K. A negative K means the reply was impossible.

Normalize a representative bit of each component to zero in its lighter orientation. Comparing representatives in components with gaps a≤b has two branches: merge with gap a+b and no extra cost, or merge with gap b−a and charge a against K. If a known-zero slot is supplied, an anchored query removes one component and charges either zero or its gap. Queries within a component, or repeated anchored reads, have predetermined answers and cannot help. This proves the minimax recurrence in both directions. A true state gives a labeled policy: take any components with the selected gaps and record which marked bit represents each orientation.

The all-zero transcript gives the lower bound D=N−floor(N/(k+1)); each unanchored component must have size ≥k+1, because otherwise flipping just that component hides a permitted occupied tape. Thus checking whether D is feasible suffices between the known D and D+1 bounds. Without an anchor, if N≤2k, some complementary full tapes are indistinguishable even after every comparison; those cases are marked impossible, not D+1.

An 11-read policy at (13,4) starts on the all-equal branch by forming five pairs, leaving three singles. It then joins the three singles to three different pairs before closing the remaining components. The exact deterministic continuation for every mixed answer is extracted by taking the first successful action in the code below. This is what escapes the fixed size-5 partition's residual ambiguity.

## Finite survey, not an extrapolation

For N=q(k+1)+r and q=1,…,4, here is the **least** remainder r attaining D. Every larger remainder in the same tested row also attained it. Results were identical with and without a known-zero reference at this particular budget.

| k | q=1 | q=2 | q=3 | q=4 |
|---:|---:|---:|---:|---:|
|1|1|1|1|1|
|2|2|2|2|2|
|3|3|3|3|3|
|4|4|3|3|3|
|5|5|4|4|4|
|6|6|5|4|4|

In particular, (N,k)=(13,4), (16,5), (19,6), and (25,6) attain the detection budget at non-top remainders. Neither a universal remainder formula nor any bound on actual prime-gap contacts follows.

```js
function decision(n,k,anchor=false){
const memo=new Map();
function solve(A,K,c){
 if(K<0)return true;
 if(A.every(x=>x>K))return true;
 if(!c)return false;
 const key=A.join(",")+";"+K+";"+c;if(memo.has(key))return memo.get(key);
 if(anchor) for(let i=0;i<A.length;i++){ if(i && A[i]===A[i-1])continue; const t=A.filter((_,j)=>i!==j); if(solve(t,K,c-1)&&solve(t,K-A[i],c-1)){memo.set(key,true);return true;} }
 for(let i=0;i<A.length;i++){
 if(i&&A[i]===A[i-1])continue;
 for(let j=i+1;j<A.length;j++){
 if(j>i+1&&A[j]===A[j-1])continue;
 let a=A[i],b=A[j],t=A.filter((_,x)=>x!==i&&x!==j);
 const step=(e,d)=>solve([...t,e].sort((x,y)=>x-y),K-d,c-1);
 if(step(a+b,0)&&step(b-a,a)){memo.set(key,true);return true;}
 }}
 memo.set(key,false);return false;
}
return [solve(Array(n).fill(1),k,n-Math.floor(n/(k+1))),memo.size];
}
for(let k=1;k<=6;k++){
  const out=[];
  for(let q=1;q<=4;q++){
    const row=[];
    for(let r=0;r<=k;r++){
      const n=q*(k+1)+r;
      const plain=decision(n,k)[0], anchored=decision(n,k,true)[0];
      if(plain!==anchored) throw Error("different result with a reference");
      if(plain) row.push(r);
    }
    out.push(row);
  }
  console.log(k,out);
}
```
