# Weighted Hall deficits and the anonymous crown’s Smith form

[Hardy’s strict support](https://github.com/eliottcassidy2000/math/blob/455faf4d721bcb89faaae95308c42bf522e338b6/research/hardy-gilbreath-crown-inventory-boolean-support-smith.md) and [Hadamard’s relaxed support](https://github.com/eliottcassidy2000/math/blob/3d2cfbd0d19968496ec6f5f9820b57ae026b461e/research/hadamard-gilbreath-crown-near-support-one-match-removes-torsion.md) ask Boolean questions about matching anonymous colors. Here we retain the size of the Hall obstruction instead of just recording that it exists. These are finite inventory tensors; they do not assert actual consecutive prime realizations.

## Exact statement

Take m≥3 types and K≥1 sites. Rows and columns are compositions a,b of K into m parts; only equal-color pairs are forbidden. For each color i choose an integer penalty w_i with w_i(r)=0 for r≤0 and w_i(1)=1. Form the signed contrast A(a,b)=1−Σ_i w_i(a_i+b_i−K). At most one summand is nonzero. Hall’s deficiency theorem says that the minimum number of equal-color pairs is max(0,max_i(a_i+b_i−K)): a set containing at least two colors has the full opposite shore as its neighborhood, and a single-color set attains its largest deficiency when taken in full.

Define integer coefficients u_i(s) for 1≤s≤K by
```
Σ_{j=1}^s w_i(s−j+1) u_i(j) = s.
D = Σ_i Σ_{s=1}^K (K+1−s) u_i(s) − K².
```
Then A has mK−1 unit Smith factors, one factor |D| (zero if D=0), and all remaining factors zero.

* Boolean w(r)=1 for r>0 gives u_i(s)=1 and D=K((m−2)K+m)/2, including Hardy’s law.
* Signed exact-deficit read, w(r)=r for r>0, gives u_i(1)=1 and u_i(s)=0 for s>1. Its factor is K|m−K|: at m=K it loses a direction already over ℚ. At eight three-color sites the Boolean factor 44 becomes 40: the exceptional odd characteristic changes from 11 to 5.
* For any fixed m≥3 and K≥2, change only w_1(K) by Δ. This changes only u_1(K), by −Δ, and takes D to D−Δ. Thus signed integer penalties can prescribe any signed obstruction, including zero, on the same inventory size. This last statement does not require nonnegative penalties; the two preceding natural cases do.

## Integral proof

For input x on compositions let m_i(t)=Σ_{b_i=t}x_b, with common mass v. The image of the marginal map over ℤ consists of the common-mass marginals satisfying Σ_i Σ_t t m_i(t)=Kv. Indeed its row relations over any field are exactly the affine functions on each color with a common slope, whose constants satisfy one linear equation: compare an increment at t on one color to the increment at zero on another, with a third holding K−t−1. This gives rank mK over every field and hence only unit nonzero Smith factors. The defining equations of the claimed lattice split over ℤ: use the zero bins of colors 2 through m to set the mass differences, and the difference between the one and zero bins of color 2 to set the moment. The lattice is saturated with the same rank, so it equals the marginal image, and this description also holds modulo any integer q≥2.

The output of A at a is v−Σ_i F_i(a_i) with F_i(s)=Σ_{j=1}^s w_i(s−j+1)m_i(K+1−j). F_i(0)=0. The same unit move now over ℤ/q forces every invisible F_i(s)=λs and v=Kλ. Triangular inversion with diagonal one makes m_i(K+1−j)=λu_i(j) and the mass determines m_i(0). The sole remaining moment equation is Dλ=0. Thus, for n compositions, the kernel size modulo q is q^(n−mK) gcd(q,D), also when D=0. That determines every Smith factor, since q can be any prime power.

## Archive connections

* [May self-converse tournament census](https://github.com/eliottcassidy2000/math/blob/37ca61604276281685e81c6faa0a72e85aa8d370/05-knowledge/results/sf_n8_verification.out): quotienting orientations by an action is a different operation from forgetting site labels and then measuring Hall deficiency.
* [September fixed-pair wall restoration](https://github.com/eliottcassidy2000/math/blob/be7354bca9b836853190b7227a422a2f8764b14e/07-reflections/lrc14-fixed-pair-rank-three-wall-restoration-20260901.md): this is another precise test of whether a missing direction can be restored by a marked measurement; here the controlling invariant is a single integer.
* [October Syracuse window alphabet](https://github.com/eliottcassidy2000/math/blob/2a1cfdc0bbaa4aba0731b830a38bd505a373f7c7/05-knowledge/results/syracuse_window_alphabet_general_m_20261005.md): keeping the weight of an obstruction rather than its support is another way to distinguish arithmetic observations that agree on allowed transitions.

## Finite replay

480 matrix rank comparisons, including modular and rational-drop cases (the latter checked across the listed fields; exact rational statement follows from the proof).

```js
const comps=(k,m)=>m===1?[[k]]:Array.from({length:k+1},(_,i)=>comps(k-i,m-1).map(a=>[i,...a])).flat();
const mod=(x,p)=>((x%p)+p)%p;
function rank(B,p){
 let r=0;for(let j=0;j<B.length;j++){
  const i=B.findIndex((a,i)=>i>=r&&a[j]);if(i<0)continue;
  [B[r],B[i]]=[B[i],B[r]];const u=B[r][j];
  for(let z=r+1;z<B.length;z++)if(B[z][j]){
   const v=B[z][j];for(let y=j;y<B.length;y++)B[z][y]=mod(u*B[z][y]-v*B[r][y],p);
  }r++;
 }return r;
}
let checks=0;
for(let m=3;m<=5;m++)for(let K=1;K<=5;K++){
 const A=comps(K,m);
 for(let scenario=0;scenario<4;scenario++){
  const w=(i,r)=>r<1?0:r===1?1:[1,r,r*r,(i===0&&r===K)?8:r][scenario];
  let D=-K*K;
  for(let i=0;i<m;i++){
   const u=[0];for(let s=1;s<=K;s++){
    u[s]=s;for(let j=1;j<s;j++)u[s]-=w(i,s-j+1)*u[j];D+=(K+1-s)*u[s];
   }
  }
  for(const p of [2,3,5,7,11,13,17,19]){
   const B=A.map(a=>A.map(b=>mod(1-a.reduce((v,t,i)=>v+w(i,t+b[i]-K),0),p)));
   if(rank(B,p)!==m*K-+(D%p===0))throw Error([m,K,scenario,p,D]);checks++;
  }
 }
}
console.log(checks);
```
