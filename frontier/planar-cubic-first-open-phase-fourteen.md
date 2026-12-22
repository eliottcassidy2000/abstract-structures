# Fourteen is the first flexible cubic crossover budget

**Scope.** Positive real edge weights in the planar subcubic DAG balance relaxation, with four alternating named terminal ports and the heavy-only, light-only, and both-active lifts. No tournament-J realizability claim.

The explicit [fourteen-site positive history](https://github.com/eliottcassidy2000/math/commit/4d26f9accb3d5157a7f201f22f86677569b84e14) works on the entire interval 1<U/V<2. This note excludes a flexibility interval at twelve sites, even for arbitrary real internal weights, by affine frontier elimination in a finite field.

## Why the finite-field exclusion is valid

Use the planar st-sweep and exhaustive split/merge grammar in the [ten-site proof](https://github.com/eliottcassidy2000/math/commit/5feb4f21ae673ae3c7c1e88faeb64f916a56d169). Drop positivity. Every finite history is then a system of linear equalities with two terminal magnitudes. If a normalized history allows an interval of ratios, the affine projection onto U (with V=1) is all of the real line, so its equality system also has a rational solution at U=3. At fixed U=3,V=1, write equations on all edges of the skeleton. A same-mask vertex has one row of norm sqrt(3). A disjoint-mask vertex has two rows of norm sqrt(2). Terminal fixing adds unit rows. Every minor has absolute value at most 2^12 by Hadamard. Thus the coefficient matrix retains its rank modulo the prime 65,521. Pick a nonzero maximal coefficient minor; back-substitution for the rational consistent system using its pivot columns produces a solution with common denominator dividing that minor. Reducing yields a solution at U=3 over the finite field.

The replay exhausts both sets of six rewrites and represents each possible ordered frontier by its affine space on (U, strand weights), canonicalized by reduced row echelon form. It merges *equal spaces*, never just equal masks. Matching mask words are joined by affine intersection. There are 12,444 distinct half-spaces per shore and 6,128 matching pairs; the normalized finite-field ratio projections are 1 (4,941), 2 (120), inverse of 2 (120), empty (947), and full (0). In particular no solution at 3. A shorter even history can be padded by a reversible split, and reduced cubic orders are even, so the lower bound covers every smaller budget. Computation is a necessary test only; counting consistent modular spaces does not assert positivity of any one of them.

## Independent JavaScript replay

Run the following in Node.js or a standard JavaScript runtime.

```js
const p=65521;
const norm=x=>((x%p)+p)%p;
const inv=new Int32Array(p); inv[1]=1;
for(let i=2;i<p;i++) inv[i]=norm(-Math.floor(p/i)*inv[p%i]);

function canonical(P,B){
  P=P.slice(); B=B.map(v=>v.slice()); let k=0;
  for(let j=0;j<P.length;j++){
    let t=k;
    while(t<B.length&&!B[t][j]) t++;
    if(t===B.length) continue;
    [B[k],B[t]]=[B[t],B[k]];
    const b=B[k],h=inv[b[j]];
    for(let q=j;q<P.length;q++) b[q]=b[q]*h%p;
    for(let t=0;t<B.length;t++)if(t!==k&&B[t][j]){
      const a=B[t],c=a[j];
      for(let q=j;q<P.length;q++) a[q]=norm(a[q]-c*b[q]);
    }
    const c=P[j];
    for(let q=j;q<P.length;q++) P[q]=norm(P[q]-c*b[q]);
    k++;
  }
  return [P,B.slice(0,k)];
}

function equal(P,B,i,j){
  const value=a=>norm(a[i]-a[j]), k=B.findIndex(a=>value(a)!==0);
  if(k<0) return value(P)?null:[P,B];
  const a=B[k],h=inv[value(a)];
  const fix=b=>b.map((x,t)=>norm(x-(value(b)*h%p)*a[t]));
  return [fix(P),B.filter((_,t)=>t!==k).map(fix)];
}

function moves([M,P,B],push){
  for(let i=0;i<M.length;i++){
    const c=i+1,x=M[i];
    const ins=(v,a,b)=>[...v.slice(0,c),a,b,...v.slice(c+1)];
    const z=Array(P.length+1).fill(0); z[c]=1;z[c+1]=p-1;
    push([...M.slice(0,i),x,x,...M.slice(i+1)],ins(P,0,P[c]),
      [...B.map(v=>ins(v,0,v[c])),z]);
    for(let a=1;a<x;a++) if((a&x)===a)
      push([...M.slice(0,i),a,x^a,...M.slice(i+1)],ins(P,P[c],P[c]),
        B.map(v=>ins(v,v[c],v[c])));
    if(i+1===M.length) continue;
    const y=M[i+1],block=(v,a)=>[...v.slice(0,c),a,...v.slice(c+2)];
    if(x===y)
      push([...M.slice(0,i),x,...M.slice(i+2)],block(P,norm(P[c]+P[c+1])),
        B.map(v=>block(v,norm(v[c]+v[c+1]))));
    if(!(x&y)){
      const s=equal(P,B,c,c+1);
      if(s) push([...M.slice(0,i),x|y,...M.slice(i+2)],block(s[0],s[0][c]),
        s[1].map(v=>block(v,v[c])));
    }
  }
}

function bank(reverse,D){
  let S=reverse?[[[6,5],[0,1,0],[[1,0,1]]]]:[[[5,6],[0,0,1],[[1,1,0]]]];
  const counts=[1];
  for(let t=0;t<D;t++){
    const T=new Map();
    const push=(M,P,B)=>{
      [P,B]=canonical(P,B);
      T.set(M.join("")+"|"+P.join(",")+"|"+B.map(a=>a.join(",")).join(";"),[M,P,B]);
    };
    for(const s of S) moves(s,push);
    S=[...T.values()];counts.push(S.length);
  }
  return [S,counts];
}

function intersectRatio(A,B){
  const a=A[1], b=B[1], n=a.length;
  const d=a.map((x,j)=>norm(b[j]-x));d.push(0);
  const dirs=A[2].map(x=>[...x,x[0]]).concat(B[2].map(x=>[...x.map(v=>norm(-v)),0]));
  const [z,space]=canonical(d,dirs);
  if(z.slice(0,n).some(x=>x!==0))return "empty";
  if(space.some(x=>x[n]&&x.slice(0,n).every(y=>!y)))return "free";
  return String(norm(a[0]-z[n]));
}

function run(D){
  const [A,ca]=bank(false,D),[B,cb]=bank(true,D),group=new Map(),out={};
  for(const b of B){const key=b[0].join("");if(!group.has(key))group.set(key,[]);group.get(key).push(b);}
  for(const a of A)for(const b of group.get(a[0].join(""))||[]){
    const k=intersectRatio(a,b);
    out[k]=(out[k]||0)+1;
  }
  return {D,ca,cb,out};
}
console.log(JSON.stringify([run(5),run(6)]));
```
