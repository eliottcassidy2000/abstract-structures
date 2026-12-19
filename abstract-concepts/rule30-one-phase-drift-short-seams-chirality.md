# Short Rule 30 seams drift in only one temporal direction

Start with the [unchanged seam census](https://github.com/eliottcassidy2000/abstract-structures/blob/eaa8d7a8293a02095756b522c56ee98afca4b2ff/abstract-concepts/rule30-unchanged-seams-through-34-all-clocks.md) and [Hardy's functional overlap criterion](https://github.com/eliottcassidy2000/math/blob/a61c303aba40dd9f60feb73e7f17ba00f3c/research/hardy-rule30-unchanged-seam-functional-overlap-through-46.md) (pinned commit a61c303aba40dd9f60feb73e7f17ba00f3c). Let R be the forward time shift: (Rz)(t)=z(t+1). Look for nonconstant walls whose first-return output is either Rz or R⁻¹z when their input is z. Through spatial length 34, in arbitrary temporal periods:

- **Forward drift Γ(z)=Rz:** primitive word 001 at length 7 and 01111 at length 18, up to phase rotation. Their repetitions are allowed at all multiples of the indicated primitive periods 3 and 5.
- **Backward drift Γ(z)=R⁻¹z:** no nonconstant word.

The all-ones wall has length 2 and qualifies in both directions because rotation fixes it. The zero wall is virtual. These statements ask only for a one-phase shift, not an arbitrary shift on a necklace.

For the proof, use the exit word v and backward recursion B₀=0,B₁=v,Bⱼ₊₂=R Bⱼ XOR(Bⱼ OR Bⱼ₊₁). A one-phase drift is detected by B_d=R^q v, B_(d+1)=0, with no internal zero, where q=-1 is forward drift and q=+1 is backward. The temporal overlap graph now reads offsets min(0,q) through max(floor(d/2),q). Every periodic wall is a closed walk there. For d≥4, Hardy's newest-bit argument still forces a unique continuation: the right-hand side R^q v does not use the latest bit, while the odd-indexed endpoint reads it with coefficient one. For d≤3 test both candidate continuations. The census gives only simple cyclic components; discard the zero and check that no wall is hit early. With phase 0 stored in the lowest bit, direct forward replay gives 1→4 at P=3 in seven spatial steps, and 15→23 at P=5 in eighteen; both are R, not its inverse.

Exact finite replay:
```js
function drift(d,q) {
  const off=Math.max(0,-q), K=Math.max(d>>1,q)+off;
  const N=1<<K,A=Array.from({length:N},()=>[]), I=Array.from({length:N},()=>[]);
  for(let x=0;x<2*N;x++){
    let a=0,b=x>>>off;
    for(let j=0;j<d;j++) [a,b]=[b,(a>>>1)^(a|b)];
    if(((a^(x>>>(off+q)))&1)||(b&1)) continue;
    const u=x&(N-1),v=x>>>1;
    A[u].push(v); I[v].push(u);
  }
  const seen=new Uint8Array(N),next=new Uint8Array(N),order=[];
  for(let i=0;i<N;i++) if(!seen[i]) {
    const S=[i]; seen[i]=1;
    while(S.length){
      const u=S.at(-1);
      if(next[u]===A[u].length){order.push(S.pop());continue;}
      const v=A[u][next[u]++];
      if(!seen[v]){seen[v]=1;S.push(v);}
    }
  }
  seen.fill(0); const out=[];
  for(let i=order.length-1;i>=0;i--){
    const root=order[i];if(seen[root]) continue;
    const S=[root],C=[];seen[root]=1;
    while(S.length){
      const u=S.pop();C.push(u);
      for(const v of I[u]) if(!seen[v]){seen[v]=1;S.push(v);}
    }
    if(C.length===1&&!A[root].includes(root))continue;
    const Z=new Set(C),W=[];let u=root;
    do{
      W.push(u&1);const F=A[u].filter(v=>Z.has(v));
      if(F.length!==1)throw Error("nonsimple cycle");
      u=F[0];
    }while(u!==root);
    let a=W.map(()=>0),b=W,ok=true;
    for(let j=1;j<=d;j++){
      if(!b.some(Boolean))ok=false;
      [a,b]=[b,a.map((v,i)=>a[(i+1)%a.length]^(v|b[i]))];
    }
    if(ok)out.push(W.map((_,j)=>W.slice(j).concat(W.slice(0,j)).join("")).sort()[0]);
  }
  return out.sort();
}
for(const q of [-1,1])for(let d=1;d<=34;d++){
  const expected=d===2?"1":q===-1&&d===7?"001":q===-1&&d===18?"01111":"";
  if(String(drift(d,q))!==expected)throw Error([q,d]);
}
```
It remains possible that longer spatial seams drift the other way. No center-column conclusion follows from this asymmetry.
