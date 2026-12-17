# Project 03: the first wild Smith correction and an all-order split sampler

This extends the [ragged-offset determinant calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8f6b9024792d8a16be1a7ffeeb74f0682a144e20/sources/heraclitus-project03-ferrers-torsion-determinant-smith.md). In [the original source](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-03/src/P/M35734.lean#L88-L130), w220495 identifies the offset factor γ_i^r, and w423081 then sums over equal stride powers. This note studies a **local inverse measurement** of that named offset. It is not an assertion that the original Lean statement supplies integral jets or a global absolute shtuka.

Let R be a characteristic-zero DVR of residue characteristic p. Take d a positive integer, and α_i units with pairwise distinct residues and common d-th power β. At branch i keep the first m_i Hasse coefficients in local variable T=X−α_i. Put c_j=#{i:m_i>j}, d=p^s u with p∤u, e=v_R(d), and ρ=v_R(p).

## 1. Consecutive offsets: the first wild grade

For moment indices dj+a, 0≤a<c_j, suppose every m_i≤p+1 and e>0. Start with the tentative multiset {je repeated c_j times}. For each of the c_p branches of length p+1, replace one pair

    (e, pe)  by  (e−ρ, pe+ρ).

Everything else stays unchanged. This recovers the earlier p=2, d=2 exponents (0,0,3), and at p=3, d=6, m=(4,2) gives (0,0,0,1,2,4).

Proof. Put Y=X^d−β. The Ferrers bank can be changed column-unitriangularly to X^aY^j. The grade-j diagonal block is d^j times a Vandermonde with unit row factors. In branch jets, the coefficients of Y in degrees k=1,…,p−1 are divisible by d, while the degree-p coefficient equals (d/p) times a unit. In grades j≥2, using one degree-p term would have order at least p+j−1>p, so those columns remain divisible by d^j throughout. Grade 0 has a unit block and can be removed. For grade 1, normalize the diagonal and clear its entries on rows of grades 2 through p−1 using the grade-1 rows; these operations leave the higher columns alone. The normalized block on all rows of grade ≥2 for their own columns is lower block triangular with unit diagonal blocks, so an integral row change turns those columns into the original scalar powers d^j on the diagonal. This preserves the property that the grade-1 column group is zero off grade 1 and grade p, since the change is lower block triangular. At grade p its anomalous block is (d/p) times a matrix surjective over R, by the rectangular Vandermonde restricted to the c_p longest roots. Normalize this rectangular matrix using invertible changes within the two grades and their inverse changes on the corresponding diagonal blocks. What's left is c_p copies of the 2×2 block [[d,0],[d/p,d^p]], plus isolated diagonal entries. The block has least exponent e−ρ and determinant exponent (p+1)e, proving both exponents.

## 2. Change the physical offsets to split every jet order

For any multiplicities, use the same number of moments, but choose

    dj+p^s a,    0≤a<c_j.

The image in the product of physical jets is exactly the direct sum of the single-branch images of powers 1,Y,…,Y^(m_i−1). In particular the Smith exponents are their multiset union, for **all** m_i. The read count and total determinant charge do not change from consecutive offsets. The physical positions do change.

To see it, set Z=X^(p^s). Over R[[y]], there is a unique Z_i(y) with Z_i(0)=α_i^(p^s) and Z_i(y)^u=β+y. This is coefficient-by-coefficient implicit inversion with a unit derivative. Distinct residues remain distinct after the p^s-power by injectivity of Frobenius. In the abstract jets ⊕_i R[y]/y^(m_i), map the Ferrers basis Y^j Z^a to (y^j Z_i(y)^a)_i. Its grade-j diagonal block is a unit Vandermonde on the active branches, so the matrix is invertible over R. Substituting y=Y in each physical jet sends Z_i(y) to (α_i+T)^(p^s), by uniqueness of the formal lifting. Thus the physical evaluation factors as an integral isomorphism followed by the direct sum of the single-branch substitution matrices. The Ferrers unitriangular change back to physical monomials uses only earlier grades at the same offset. Also c≤u (the distinct residue values of Z_i(0) solve the degree-u equation), so the displayed physical positions are distinct.

In fact for c≥2 and fixed positive offset stride ℓ, uniform splitting for every multiplicity vector in the family dj+ℓa occurs **iff** p^s divides ℓ and the residues α_i^ℓ are pairwise distinct. The sufficiency argument replaces Z_i(y)^a by Z_i(y)^((ℓ/p^s)a). If the powered residues are not distinct the all-length-one evaluation already loses rank. Otherwise, when k=v_p(ℓ)<s, set one branch length to p^s+p^k+1, a second to 2, and all others to 1. Mod p, Y has initial T-order p^s on every branch; the split model has rank c+1. The two grade-1 columns Y and X^ℓY are independent in the long branch, because their combination (X^ℓ−α_i^ℓ)Y first survives exactly at order p^s+p^k. These columns vanish on all other branches modulo p and have zero constant coefficient. Together with the c independent constants of the grade-0 block this gives rank c+2; higher grades vanish. No equality of Smith profiles is possible at this multiplicity vector. This proves sharpness of the p-part of the spacing without a mere counting argument.

Example: at p=3,d=6,α=±1 and m=(5,2), the consecutive moments (0,1,6,7,12,18,24) give exponents (0,0,0,0,2,4,5), while the spaced moments (0,3,6,9,12,18,24) give (0,0,0,1,1,4,5), equal to the separate jets. A determinant alone sees neither discrepancy.

## Archive transfers

- [Berggren–Fermat named ternary spine](https://github.com/eliottcassidy2000/math/blob/e9b72077269fd81d6972a158a510d145484bd1e6/research/berggren-fermat-spine-three-adic-orientation-density.md): a marked 3-adic coordinate carries a unit derivative, unlike the p-power coordinate.
- [Recurrence universe](https://github.com/eliottcassidy2000/math/blob/e9b72077269fd81d6972a158a510d145484bd1e6/04-computation/recurrence_universe.py): reformulating through an auxiliary variable can isolate the actual recurrence. Here y gives the unit triangular interpolation over the tame coordinate.
- [Euler torus transport](https://github.com/eliottcassidy2000/math/blob/e9b72077269fd81d6972a158a510d145484bd1e6/05-knowledge/results/euler_torus_hamilton_transport_20261020/EULER_TORUS_BRIDGES.md): a conservation count does not remember the marked carrier; here the determinant charge does not remember the individual Smith precision.

## Replay

The first loop checked 2,241 consecutive-offset packets through the first wild grade; the second compared the split model and modified sampling on 990 packets across higher orders and checked the first discrepancy.

```js
function replay(){
 const mod=(a,N)=>(a%N+N)%N;
 function pow(a,b,N){let x=1n;for(;b;b>>=1n,a=a*a%N)if(b&1n)x=x*a%N;return x}
 function choose(n,k){if(k>n)return 0n;let x=1n;for(let j=1;j<=k;j++)x=x*BigInt(n+1-j)/BigInt(j);return x}
 function inv(a,N){let x=1n,y=0n,b=N;while(b){let q=a/b;[a,b]=[b,a-q*b];[x,y]=[y,x-q*y]}if(a!==1n)throw 'unit';return mod(x,N)}
 function vals(A,P,L,N){let d=A.length,ans=[];const v=x=>{if(!x)return L;let i=0;while(x%P===0n){i++;x/=P}return i};
  for(let j=0;j<d;j++){let t=L,ix=-1,iy=-1;
   for(let i=j;i<d;i++)for(let k=j;k<d;k++){const h=v(A[i][k]);if(h<t){t=h;ix=i;iy=k}}
   if(ix<0)throw 'insufficient precision';ans.push(t);
   [A[j],A[ix]]=[A[ix],A[j]];for(const row of A)[row[j],row[iy]]=[row[iy],row[j]];
   const b=P**BigInt(t),u=inv(A[j][j]/b,N);
   for(let i=j+1;i<d;i++){const c=(A[i][j]/b)*u%N;for(let k=j+1;k<d;k++)A[i][k]=mod(A[i][k]-c*A[j][k],N)}
  }return ans.join(',');
 }
 const totals={};let checks=0,first=null;
 for(const p of [2,3,5,7])for(const e of [1,2,3]) {
  const P=BigInt(p),L=(p+1)*e+5,N=P**BigInt(L),d=(p-1)*p**e,c=Math.min(p-1,3), roots=Array.from({length:c},(_,j)=>pow(BigInt(j+1),P**BigInt(L-1),N));
  if(roots.some(a=>pow(a,BigInt(d),N)!==1n))throw 'common power';let tally=0;
  function go(M){if(M.length<c){for(let k=1;k<=p+1;k++)go([...M,k]);return}
   const seq=[];for(let j=0;j<=p;j++)for(let a=0;a<M.filter(m=>m>j).length;a++)seq.push(d*j+a);
   const A=[];for(let i=0;i<c;i++)for(let j=0;j<M[i];j++)A.push(seq.map(n=>choose(n,j)*pow(roots[i],BigInt(Math.max(0,n-j)),N)%N));
   const want=M.flatMap(m=>Array.from({length:m},(_,j)=>m===p+1&&j===1?e-1:j===p?p*e+1:j*e)).sort((a,b)=>a-b).join(',');
   const real=vals(A,P,L,N);
   if(want!==real)throw [p,e,M,want,real];
   if(p===3&&e===1&&String(M)==='4,2')first=real;
   tally++;checks++;
  }
  go([]);totals[p+'^'+e]=tally;
 }
 return {totals,checks,first};
}
function spacedReplay(){
 const mod=(a,N)=>(a%N+N)%N;
 function pow(a,b,N){let x=1n;for(;b;b>>=1n,a=a*a%N)if(b&1n)x=x*a%N;return x}
 function choose(n,k){if(k>n)return 0n;let x=1n;for(let j=1;j<=k;j++)x=x*BigInt(n+1-j)/BigInt(j);return x}
 function inv(a,N){let x=1n,y=0n,b=N;while(b){let q=a/b;[a,b]=[b,a-q*b];[x,y]=[y,x-q*y]}if(a!==1n)throw 'unit';return mod(x,N)}
 function vals(A,P,L,N){let d=A.length,ans=[];const v=x=>{if(!x)return L;let i=0;while(x%P===0n){i++;x/=P}return i};
  for(let j=0;j<d;j++){let t=L,ix=-1,iy=-1;
   for(let i=j;i<d;i++)for(let k=j;k<d;k++){const h=v(A[i][k]);if(h<t){t=h;ix=i;iy=k}}
   if(ix<0)throw 'insufficient precision';ans.push(t);
   [A[j],A[ix]]=[A[ix],A[j]];for(const row of A)[row[j],row[iy]]=[row[iy],row[j]];
   const b=P**BigInt(t),u=inv(A[j][j]/b,N);
   for(let i=j+1;i<d;i++){const c=(A[i][j]/b)*u%N;for(let k=j+1;k<d;k++)A[i][k]=mod(A[i][k]-c*A[j][k],N)}
  }return ans.join(',');
 }
 let cases=0, first=null;
 for(const p of [3,5,7])for(const e of [1,2]) {
  const P=BigInt(p),L=(3*p+4)*e+10,N=P**BigInt(L),d=(p-1)*p**e,c=2, roots=Array.from({length:c},(_,j)=>pow(BigInt(j+1),P**BigInt(L-1),N));
  function get(M,bank,rr){const seq=[];for(let j=0;j<Math.max(...M);j++)for(let a=0;a<M.filter(m=>m>j).length;a++)seq.push(d*j+bank*a);
  const A=[];for(let i=0;i<M.length;i++)for(let j=0;j<M[i];j++)A.push(seq.map(n=>choose(n,j)*pow(rr[i],BigInt(Math.max(0,n-j)),N)%N));return vals(A,P,L,N);}
  for(let m=1;m<=3*p+2;m++)for(let n=1;n<=m;n++){const M=[m,n],raw=get(M,1,roots), spaced=get(M,p**e,roots),split=M.flatMap((z,i)=>get([z],1,[roots[i]]).split(',').map(Number)).sort((a,b)=>a-b).join(',');
   if(spaced!==split)throw [p,e,M,spaced,split];cases++;if(raw!==spaced&&!first)first={p,e,M,raw,spaced,cases,d};}
 }return {cases,first};}
const a=replay(),b=spacedReplay();
if(a.checks!==2241||a.first!=="0,0,0,1,2,4"||b.cases!==990||
   b.first.raw!=="0,0,0,0,2,4,5"||b.first.spaced!=="0,0,0,1,1,4,5")throw Error("replay");
console.log(a,b);
```

Scope: complete characterization of uniform single-root Smith splitting for this family of *physical* offset strides. The raw consecutive-offset Smith sequence beyond p+1 is not classified here. There is no global Frobenius gluing or absolute-shtuka existence claim.
