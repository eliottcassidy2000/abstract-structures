# Four mod-five mask bits: exact adaptive costs for two and three lies

With the same four guarded mask bits, modulo five and with zero permitted as a reading, **two false replies require exactly seven adaptive queries**, and **three require exactly ten**. The [fixed-bank costs](https://github.com/eliottcassidy2000/math/blob/7ed41df3e99c9b083d877fa4a59a2520ce39ae23/research/heraclitus-gilbreath-mod-five-four-mask-all-fault-budgets.md) are nine and twelve. Under the respective optimal worst-case budgets, every clean transcript can finish in five or seven reports, and no protocol improves those clean worst cases. Repeated addresses and guarded reports are allowed here; the result does not apply when all addresses must differ.

## Exact search

The [one-fault audit](https://github.com/eliottcassidy2000/abstract-structures/blob/c80b12b6a7ee8e70289ac230e46649bd02026eb0/research/gilbreath-four-mask-adaptive-modulus-thresholds.md) stores a set for each spent-lie count. Extend it to C_0,…,C_L, initially C_0 all masks. On a query's answer fiber B, the new C_j is (C_j∩B)∪(C_(j−1)∖B), with C_(-1) empty. A leaf resolves at most one distinct mask; drop branches with no feasible mask. Including empty answer fibers allows lies that are not genuine outputs of the current query. Partitions equivalent up to permuting response labels need only one representative.

At d remaining reads, each mask in C_j needs Σ_{i=0}^{L−j} binom(d,i)4^i distinct transcripts (sum only up to d). The total may not exceed 5^d. A second lower bound uses any two remaining masks: if their remaining lie budgets sum to at least d, an adversary can answer them jointly all the way to the last leaf. Whenever their two genuine replies differ, return one of them, charging one remaining lie to the other. Thus a good tree must pass both pruning rules. Neither bound assumes fixed queries. A second budget counter rejects unresolved nodes with a clean candidate after the clean-read limit.

## Replay

```js
const rows=[],seen=new Set;
for(let s=0;s<16;s++)for(let T=0;T<16;T++){
  const b=Array(5).fill(0);
  for(let x=0;x<16;x++){
    let y=1;
    for(let j=0;j<4;j++)if((x&T)>>j&1)y=y*Math.max(1,s+1-4*j)%5;
    b[y]|=1<<x;
  }
  const p=b.filter(Boolean).sort((x,y)=>x-y);
  if(p.length<2||seen.has(String(p)))continue;
  seen.add(String(p));rows.push({s,T,b});
}
function multi(rows,m,H,L,clean=H){
 const memo=new Map, pop=x=>{let n=0;for(;x;x&=x-1)n++;return n;};
 function ball(d,t){let w=1,B=1;for(let j=1;j<=Math.min(d,t);j++){w=w*(d+1-j)*(m-1)/j;B+=w;}return B;}
 const V=Array.from({length:H+1},(_,d)=>Array.from({length:L+1},(_,t)=>ball(d,t)));
 function solve(C,d,k){
   let size=C.reduce((s,x)=>s+pop(x),0);if(size<=1)return [];
   if(!d||(k<=0&&C[0]))return null;
   let r=-1;for(let j=0;j<=L;j++){const z=pop(C[j]);if(z){if(r<0)r=L-j;else if(r+L-j>=d)return null;if(z>=2){if(2*(L-j)>=d)return null;break;}}}
   const sum=C.reduce((s,x,j)=>s+pop(x)*V[d][L-j],0);if(sum>m**d)return null;
   const key=[d,k,...C].join();if(memo.has(key))return memo.get(key);
   for(let i=0;i<rows.length;i++){
     const states=rows[i].b.map(B=>C.map((x,j)=>(x&B)|(j?C[j-1]&~B:0)));
     const order=states.map((S,i)=>[i,S.reduce((s,x,j)=>s+pop(x)*V[d-1][L-j],0)]).sort((x,y)=>y[1]-x[1]);
     const sons=[];let ok=true;
     for(const [j] of order){let t=solve(states[j],d-1,k-1);if(t===null){ok=false;break;}sons[j]=t;}
     if(ok){let t=[i,sons];memo.set(key,t);return t;}
   }
   memo.set(key,null);return null;
 }
 const tree=solve([65535,...Array(L).fill(0)],H,clean);
 return {tree,states:memo.size};
}
if(rows.length!==24)throw Error("palette");
for(const [L,D,C] of [[2,7,5],[3,10,7]]){
  if(multi(rows,5,D-1,L).tree || multi(rows,5,D,L,C-1).tree)
    throw Error("lower bound");
  const {tree}=multi(rows,5,D,L,C);
  if(!tree)throw Error("missing policy");
  for(let x=0;x<16;x++){
    let t=tree,k=0;
    while(t.length){
      const [i,T]=t;t=T[rows[i].b.findIndex(b=>b>>x&1)];k++;
    }
    if(k!==C)throw Error("clean length");
  }
}
```

The [exact/noisy trace atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/README.md) directed attention to the receiver's observation alphabet, not the multiplicative state size. Three archived comparisons: [Pell double-board separation](https://github.com/eliottcassidy2000/math/commit/0dfd092f81b2f7f6074123f7a5fcc699c72757b8) distinguishes observed copies from a change of target; [cold-collar Hamming budgets](https://github.com/eliottcassidy2000/math/commit/222276eb192c6d2f7fef7943c59582a77ba0d641) motivate transcript accounting after feedback; and [Moore star-free cuts](https://github.com/eliottcassidy2000/math/commit/ca9cfcb702ba24ac6b946fed9a830feec6f42d28) warn that fixing early queries can increase read cost. This result is on the abstract mask, not the arithmetic realization of arbitrary masks or an infinite Gilbreath certificate.
