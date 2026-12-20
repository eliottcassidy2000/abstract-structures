# A full permutation chart can hide a row–column parity dependence

Mark each transposition by both named rows it swaps and both named slots it swaps. XOR each register's edits over a uniform spanning tree, giving row ledger U and slot ledger W. Each is separately uniform on the even masks from size four, by [single-ledger uniformity](https://github.com/eliottcassidy2000/abstract-structures/blob/974c2edd7e85cc6e367285619ffeba2294a5b9de/abstract-concepts/full-permutation-repair-tree-uniform-named-prime-parity.md). They need not be jointly uniform.

At size four the only nonconstant joint Fourier coefficients are the 16 characters given by a singleton row and a singleton slot. They all equal −2⁻²⁵. Consequently
```
Pr(U=u,W=w) = [1 − 2^(−25)(4−2|u|)(4−2|w|)] / 64
```
on even masks. Its distance from independent uniform ledgers is 2⁻²⁶. At sizes five **and six** the two full ledgers are exactly independent. This is a finite calculation; joint uniformity at higher sizes is not asserted.

This is relevant when taking [fixed contingency-table repairs](https://github.com/eliottcassidy2000/math/blob/e98a165944d46b20fe975d773947052843726a9a/research/cauchy-gilbreath-permutation-repairs-fixed-contingency-table.md) to their maximum internal count: the tree in each cell acts both on named rows and on named slots. A marginal uniformity argument alone is not valid for the double read.

## Exact replay

For row cut size a and slot cut size b the edge has weight −1 iff exactly one of the swapped row pair and swapped slot pair crosses its cut. Inversion interchanges a,b, and each cut can be replaced by its complement. Therefore check only 0≤a≤b≤floor(n/2). Matrix-tree gives the signed cofactor for each character; divide by the all-positive cofactor.

```js
function det(M){
  let b=1n,s=1n;
  for(let i=0;i<M.length-1;i++){
    if(!M[i][i]){
      const j=M.findIndex((r,j)=>j>i&&r[i]);
      if(j<0)return 0n;
      [M[i],M[j]]=[M[j],M[i]];s=-s;
    }
    const a=M[i][i];
    for(let j=i+1;j<M.length;j++){
      for(let k=i+1;k<M.length;k++)
        M[j][k]=(a*M[j][k]-M[j][i]*M[i][k])/b;
      M[j][i]=0n;
    }
    b=a;
  }
  return s*M.at(-1).at(-1);
}
const perms=x=>x.length?x.flatMap(i=>perms(x.filter(j=>i!==j)).map(p=>[i,...p])):[[]];
function test(n){
  const P=perms(Array.from({length:n},(_,i)=>i));
  const I=new Map(P.map((p,i)=>[p.join(),i]));
  const N=P.length-1;
  function tree(a,b){
    const A=Array.from({length:N},()=>Array(N).fill(0n));
    for(let i=0;i<N;i++)for(let j=0;j<n;j++)for(let k=0;k<j;k++){
      const q=P[i].slice();
      const s=(((j<a)!==(k<a))!==((q[j]<b)!==(q[k]<b)))?-1n:1n;
      [q[j],q[k]]=[q[k],q[j]];
      const l=I.get(q.join());A[i][i]+=s;if(l<N)A[i][l]-=s;
    }
    return det(A);
  }
  const T=tree(0,0);
  for(let a=0;2*a<=n;a++)for(let b=a;2*b<=n;b++){
    if(!a&&!b)continue;
    const d=tree(a,b);
    if(n===4&&a===1&&b===1){if(-(2n**25n)*d!==T)throw Error('bias');}
    else if(d!==0n)throw Error([n,a,b,d]);
  }
}
test(4);test(5);
```

## Integer null-vector certificates for size six

For each mixed cut size below, the reduced signed matrix has a nonzero integer kernel vector. Finding candidates modulo 101 is just a shortcut: the final check is the exact dot product with every original row, over the integers. Up to swapping and complementing the cuts, the six types and the maximum absolute witness entries are:

| cut sizes | max entry modulus |
|---|---:|
| 1, 1 | 1 |
| 1, 2 | 2 |
| 1, 3 | 1 |
| 2, 2 | 1 |
| 2, 3 | 2 |
| 3, 3 | 1 |

```js
const perms=x=>!x.length?[[]]:x.flatMap(i=>perms(x.filter(j=>i!==j)).map(p=>[i,...p]));
const n=6,P=perms(Array.from({length:n},(_,i)=>i)),I=new Map(P.map((q,i)=>[q.join(),i]));const N=P.length-1;
function mat(a,b){return P.slice(0,N).map((p,i)=>{let A=new Int32Array(N);for(let j=0;j<n;j++)for(let k=0;k<j;k++){let q=p.slice(),s=(((j<a)!==(k<a))!==((q[j]<b)!==(q[k]<b)))?-1:1;[q[j],q[k]]=[q[k],q[j]];let l=I.get(q.join());A[i]+=s;if(l<N)A[l]-=s;}return A;})}
function kernel(a,b,pr){let B=mat(a,b).map(R=>R.map(v=>(v+pr)%pr)),inv=new Int32Array(pr);inv[1]=1;for(let i=2;i<pr;i++)inv[i]=(pr-Math.floor(pr/i)*inv[pr%i]%pr)%pr;let piv=[],free=[],r=0;
for(let c=0;c<N;c++){let i=r;while(i<N&&!B[i][c])i++;if(i===N){free.push(c);continue} [B[r],B[i]]=[B[i],B[r]];let u=B[r],iv=inv[u[c]];for(let i=r+1;i<N;i++){let v=B[i],h=v[c]*iv%pr;if(!h)continue;v[c]=0;for(let j=c+1;j<N;j++)v[j]=(v[j]+(pr-h)*u[j])%pr}piv.push(c);r++}
let success=[];const orig=mat(a,b);for(let f of free){let z=new Int32Array(N);z[f]=1;for(let i=piv.length-1;i>=0;i--){let k=piv[i],t=0,u=B[i];for(let j=k+1;j<N;j++)t=(t+u[j]*z[j])%pr;z[k]=(pr-t)*inv[u[k]]%pr;}
for(let k=1;k<=8;k++){let x=z.map(v=>{let w=v*k%pr;return w>pr/2?w-pr:w;});if(orig.every(row=>!row.reduce((s,v,j)=>s+v*x[j],0))){success.push([...x]);break}}}
return {a,b,pr,nullity:free.length,exact:success.length,witness:success[0]};}
for(let a=1;a<=3;a++)for(let b=a;b<=3;b++)
  if(!kernel(a,b,101).exact)throw Error([a,b]);
```
