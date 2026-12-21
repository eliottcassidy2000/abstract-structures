# Unequal first-band weights on anonymous inventories

The [common-weight primary law](https://github.com/eliottcassidy2000/abstract-structures/blob/59babfe1eb679b53ee911aabfeb14404c3672d3b/concepts/marked-path-jet-comparison/gilbreath-crown-multicolor-first-band-primary-law.md) does not just generalize by replacing the common weight with a mean. Here is an exact law for arbitrary weights w_i, including Boolean repairs w_i=1. This weighted support matrix differs from [the one-corner count edit](https://github.com/eliottcassidy2000/math/blob/aec77c11e7d94940d7a55bbbaff70332b59d3958/research/erdos-gilbreath-crown-count-pure-cell-smith-edit.md).

For m≥3 colors and K sites write z_i=1−w_i, Z_i=z_i^K, D=mK(K+1)/2−K². The matrix is the strict support plus w_i at every entry with a_i+b_i=K+1. The compressed mK-dimensional determinant up to sign is
```
Δ = D∏ Z_i + Σ_i [(K w_i+w_i²) Z_i − w_i²(−w_i)^K] ∏_{j≠i} Z_j .
```
For a prime p, sort the nonzero valuations of Z_i as e_1≤⋯≤e_s, with valuation infinity for Z_i=0. Keep the first max(0,s−2) of the e_i. Append one last exponent v_p(Δ) minus the sum of those retained, or infinity if Δ=0. All other compressed exponents are zero; additional zeros in the full matrix lie outside the compression. In particular, for exactly one bad color s=1 the last exponent is actually zero.

When at least two e_i are infinite the last entry is infinity by convention, even if some earlier retained exponents are already infinite. If the largest e_i is unique and finite, s≥2, then the surviving exponents are exactly **all but the largest**: the unique term of minimum valuation in the residual determinant cannot cancel. For K=8 and weights (3,5,9) this gives 2-primary factors 256 and 65,536; the largest apparent exponent 24 is the one removed by the moment constraint.

## Proof

Use the same primitive marginal hyperplane and quotient by the affine evaluation line as in the common-weight result. For nonzero z_i, each named color contributes determinant Z_i, and the moment of the inverse image of the affine line on that color is K(K+1)/2+K w_i+w_i²(1−((-w_i)/z_i)^K). Summation and subtraction of the mass term gives Δ. Polynomiality proves the same identity when a z_i vanishes.

Over ℤ_p eliminate all colors with unit Z_i. For each of the s bad colors use its unit subdiagonal w_i in the cumulative-bin presentation from the common-weight proof. The reduced equations have the form d_i x_i=λ and Σ_i x_i=Cλ. The d_i have valuations e_i; rescaling λ is not needed, since each λ coefficient is a unit and can be absorbed in its own row. If s=0 only the scalar moment remains. If s=1 this two-dimensional block is unimodular. If s≥2, its matrix is diagonal apart from the last row and column, each of which has unit coefficients on every color.

For any 0≤r≤s−2, every (r+2)-minor is divisible by a product of r diagonal entries of least possible valuation: every nonzero determinant term uses at least r diagonal positions. Equality of determinantal ideals follows by taking r least-valuation colors I and two additional distinct indices j,k, then rows I+j+last and columns I+k+last. This minor is exactly ±∏_{i∈I}d_i, independent of C. For an all-zero product the same bound says every such minor vanishes, as required. This determines the first s factors of the (s+1)-dimensional residual matrix, including two unit pivots. The only remaining factor is fixed by Δ, or is zero when Δ vanishes. Finally the residual determinant is, up to sign, Σ_i ∏_{j≠i}d_j minus C∏_j d_j. If the largest valuation is finite and unique, its omitted-index term has strictly smallest valuation. This proves the deletion rule in that case. None of these conclusions supplies a prime-adjacency bound.

## Archive cross-checks

* [Factorial boundary generated witnesses](https://github.com/eliottcassidy2000/math/blob/1788f7b7b4aa80445acf94188df3eb59c8377830/05-knowledge/hypotheses/HYP-2728-lrc14-factorial-boundary-generated-witnesses.md): keeping distinct generators rather than a merged envelope.
* [Frozen joint-deck endpoint closure](https://github.com/eliottcassidy2000/math/blob/a6e51b3ac51ed18b908eee0d8c38eff66dd0bffd/01-canon/theorems/THM-4281-rectangle-common-joint-deck-endpoint-670-bridge.md): a distinct comparison of what a joint observation remembers after individual marks are dropped.
* [Syracuse window alphabet](https://github.com/eliottcassidy2000/math/blob/2a1cfdc0bbaa4aba0731b830a38bd505a373f7c7/05-knowledge/results/syracuse_window_alphabet_general_m_20261005.md): arithmetic information retained by a labeled product rather than an unweighted transition.

## Replay

200 direct prime-power reductions of original matrices, computed up to p^36 independently of the marginal reduction.

```js
function* C(k,m){if(m===1){yield[k];return;}for(let i=0;i<=k;i++)for(const a of C(k-i,m-1))yield[i,...a];}
const mod=(x,q)=>(x%q+q)%q;
function inv(a,q){let x=1n,y=0n,b=q;while(b){let t=a/b;[a,b]=[b,a%b];[x,y]=[y,x-t*y];}return mod(x,q);}
function v(x,p,L){if(x===0n)return L;let d=0;while(d<L&&x%p===0n){x/=p;d++;}return d;}
function primary(A,p,L){const q=p**BigInt(L), n=A.length, out=[];A=A.map(a=>a.map(x=>mod(x,q)));
 for(let j=0;j<n;j++){let best=L,R=j,S=j;for(let r=j;r<n;r++)for(let s=j;s<n;s++){const e=v(A[r][s],p,L);if(e<best){best=e;R=r;S=s;}}
  if(best===L)return [...out,...Array(n-j).fill(L)];
  [A[j],A[R]]=[A[R],A[j]];for(const a of A)[a[j],a[S]]=[a[S],a[j]];
  const b=p**BigInt(best), h=inv(A[j][j]/b,q/b);
  for(let r=j+1;r<n;r++){const f=mod(A[r][j]/b*h,q/b);for(let s=j;s<n;s++)A[r][s]=mod(A[r][s]-f*A[j][s],q);}
  out.push(best);
 }return out;
}
let count=0;
for(const W of [[0,1,3],[3,5,9],[3,3,5],[3,1,1],[1,1,1],[1,2,4],[2,4,7],[3,5,9,17],[3,3,5,5],[1,1,3,5]])for(let K=1;K<=4;K++){
 const m=W.length, V=[...C(K,m)], k=BigInt(K),Z=W.map(w=>BigInt(1-w)**k),D=BigInt(m*K*(K+1)/2-K*K);
 const prod=(skip=-1)=>Z.reduce((a,z,i)=>i===skip?a:a*z,1n);
 const delta=W.reduce((a,w,i)=>{const b=BigInt(w);return a+((k*b+b*b)*Z[i]-b*b*(-b)**k)*prod(i);},D*prod());
 const A=V.map(a=>V.map(b=>BigInt(+a.every((x,i)=>x+b[i]<=K)+a.reduce((s,x,i)=>s+W[i]*+(x+b[i]===K+1),0))));
 for(const p of [2n,3n,5n,7n,11n]){
  const L=36,bad=Z.map(z=>v(z,p,L)).filter(x=>x>0).sort((a,b)=>a-b);
  let ex=bad.slice(0,Math.max(0,bad.length-2));
  const vz=delta===0n?L:Math.min(L,v(delta,p,L*4)-ex.reduce((a,b)=>a+b,0));
  ex.push(vz);ex=ex.filter(x=>x>0);
  const want=[...Array(m*K-ex.length).fill(0),...ex,...Array(V.length-m*K).fill(L)];
  if(String(primary(A,p,L))!==String(want))throw Error([W,K,p,want]);
  count++;
 }
}
console.log(count);
```
