# A maximal bank of independent mixed inventory edits

This extends [the single-cell Smith rules](https://github.com/eliottcassidy2000/abstract-structures/blob/1cea9cab98cbae758b0b60935197cf1596c0d575/concepts/marked-path-jet-comparison/gilbreath-crown-mixed-cell-smith-edits.md) and the [weighted Hall-deficit tensor](https://github.com/eliottcassidy2000/abstract-structures/blob/012626747be673a37f4c004fc020ff1249c8718f/concepts/marked-path-jet-comparison/gilbreath-crown-weighted-hall-deficit-smith.md) from one address to arbitrary integer edit matrices. The result applies to any integer tensor factoring through the one-color marginals on both shores.

With m≥3 colors and K≥1 sites, put n=binom(K+m−1,m−1). There is an explicit set of **n−mK** mixed addresses on each shore such that any edit matrix E supported between those addresses is an integral direct summand of the edited tensor. In particular the old torsion survives and the new torsion is the cokernel contribution from E, followed by usual Smith sorting. The size n−mK is optimal for a bank of independent zero-marginal edit directions, because it is the rank of the zero-marginal lattice.

## Explicit integral pivots for the marginals

Use color m as anchor. Keep the following mK inventory columns:

1. All m monochromatic columns.
2. For each nonanchor i and each t=1,…,K−1, the column with t in i and K−t in the anchor.
3. For each t=1,…,K−1, the column with (1,t,K−1−t) in colors (1,2,m).

To see that their marginal columns are an integral basis, record each one-color marginal as a polynomial whose x^t coefficient is the address weight at multiplicity t of that color. The first two sets give a pivot for every positive multiplicity of every nonanchor color, and for the total weight (the monochromatic anchor). Subtracting these pivots leaves all nonanchor marginal polynomials zero. If the address uses k nonanchor colors with positive multiplicities a_i, its residual anchor polynomial is
```
x^(a_m) - sum_{i: a_i>0, i<m} x^(K-a_i) + (k-1)x^K.
```
It has both value and derivative zero at 1, so lies in (x−1)^2 times the integral polynomials of degree ≤K−2. In step 3 the residuals are (x−1)(x^(K−1)−x^(K−1−t)). Their successive differences are (x−1)^2 x^(K−1−t) and give an integral basis of exactly that lattice. For K=1 these residual sets are empty.

Now order the pivot addresses first. For each nonpivot address subtract its unique integral pivot expansion from its standard basis vector. This produces a unimodular basis change on both shores. Every old tensor factoring through the marginals is zero on the new nonpivot directions. Conversely a tensor supported only in the old nonpivot-by-nonpivot block is unchanged on that block by the same basis change. Hence the result is literally old pivot core ⊕ E, including all prime-primary information, not just rank.

## A Boolean example with two nonunit factors

At K=8 and m=3, there are 21 independent nonpivot edit addresses. Use (7,1,0), (6,2,0), (5,3,0) on both shores. Every entry of that 3×3 block is initially zero in strict support, since the first coordinates alone sum to more than eight. Add the six off-diagonal cells, making a crown. The old rank 24 and factor 44 gain three ranks and an independent factor 2. The new Smith form has 25 units, then 2 and 44 (and 18 zeros). In particular the rank is 27 over the rationals, 25 in characteristic 2, and 26 in characteristic 11. In contrast to a single edit, this inserts extra torsion without touching the existing defect.

This construction edits abstract inventory tensors. It does not assert that the added matches are realized by a wheel or a consecutive-prime stream.

```js
const comps=(k,m)=>m===1?[[k]]:Array.from({length:k+1},(_,x)=>comps(k-x,m-1).map(v=>[x,...v])).flat();
const d=(m,K)=>Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>i===j?K:0));
function bases(m,K){
 const L=d(m,K);
 for(let i=0;i<m-1;i++)for(let t=1;t<K;t++){let v=Array(m).fill(0);v[i]=t;v[m-1]=K-t;L.push(v);}
 for(let t=1;t<K;t++){let v=Array(m).fill(0);v[0]=1;v[1]=t;v[m-1]=K-1-t;L.push(v);}
 return L;
}
function rank(A,p){A=A.map(a=>a.map(x=>(x%p+p)%p));let r=0;
for(let j=0;j<A[0].length&&r<A.length;j++){
 let i=r;while(i<A.length&&!A[i][j])i++;if(i===A.length)continue;
 [A[r],A[i]]=[A[i],A[r]];let v=A[r][j],c=1;while(c*v%p!==1)c++;
 for(let k=j;k<A[0].length;k++)A[r][k]=A[r][k]*c%p;
 for(let l=r+1;l<A.length;l++){const y=A[l][j];for(let k=j;k<A[0].length;k++)A[l][k]=(A[l][k]-y*A[r][k]+p*p)%p;}
 r++;
}return r;}
for(let m=3;m<=6;m++)for(let K=1;K<=8;K++){
 const L=bases(m,K),A=L.map(a=>a.flatMap(b=>Array.from({length:K+1},(_,t)=>+(b===t))));
 if(L.length!==m*K||new Set(L.map(a=>a.join())).size!==m*K||[2,3,5,7].some(p=>rank(A,p)!==m*K))throw Error("pivot");
}
const N=comps(8,3), marks=["7,1,0","6,2,0","5,3,0"],P=bases(3,8).map(a=>a.join());
if(marks.some(a=>P.includes(a)))throw Error("outside");
const a=N.map(x=>N.map(y=>+x.every((v,i)=>v+y[i]<=8)));
const b=N.map((x,i)=>N.map((y,j)=>a[i][j]+Number(marks.includes(x.join())&&marks.includes(y.join())&&i!==j)));
if([2,3,11].map(p=>rank(a,p)).join()!=="23,24,23"||[2,3,11].map(p=>rank(b,p)).join()!=="25,27,26")throw Error("edited crown");

```
