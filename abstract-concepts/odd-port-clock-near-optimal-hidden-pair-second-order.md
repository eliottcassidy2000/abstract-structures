# The odd-port singleton optimum forces a complex pair residue

Start with [the sharp odd-port singleton surcharge](https://github.com/eliottcassidy2000/math/blob/96316fbeacd6f3dac2429119f43ee671f6cb6c3f/research/weil-odd-port-singleton-notch-sharp-parity-surcharge.md) and [the even-port hidden-pair law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f0592e8177040372995a438586f06f5e5e7cfa70/sources/artin-finite-character-port-budget.md). Suppose u₁,…,u_r≥0 on the fixed-total phase simplex, with t=rπ/2+ε and every singleton E exp(iu_j)=0. Let P_r be the average of the product reads E exp(i(u_j+u_k)) over distinct pairs (the common read after symmetrization).

**Theorem.** For odd r→∞ at the sharp singleton scale ε=π³/(8r)+o(1/r),
```
r(r−1) P_r = −r + (1−iπ/2)² + o(1).
```
Equivalently P_r=−1/r−(π²/4+iπ)/r²+o(r⁻²). This is forced for all laws attaining that surcharge, not only the explicit two-layer mixture. Moreover, for either parity, extinguishing the pair average as well as the singleton reads costs **at least an absolute positive constant** of additional phase beyond rπ/2, uniformly as r grows. This is a lower bound, not an exact combined optimum.

## A common observer and a global bound

Write f(u)=u+sin u−(π/2)(1−cos u), F=Σ f(u_j), Z=Σ exp(iu_j), W=Σ exp(2iu_j). The singletons give E F=ε and E Z=0, while the exact pair read is (E Z²−E W)/(r(r−1)); the square is not a Hermitian norm.

Assign each phase to the closest of 0 and π, with arbitrary ties, and let m count the π assignments. The elementary bounds below follow from the linear well at 0, the quadratic well at π, and linear growth at infinity:
```
|u−π·1_(π assignment)| ≤ C(√f(u)+f(u)),
|exp(2iu)−1+2i sin u| ≤ C f(u).
```
Thus E W=r+O(ε). State by state, put e_j=u_j−π·1_(π assignment); then |Z−(r−2m)|≤Σ|e_j| and π(r/2−m)=Σ e_j−ε. For ε≤1 we have F≤t+r=O(r). It follows by Cauchy–Schwarz that |Z|²≤C(ε²+rF). In particular |E Z²|≤C(ε²+rε). If the average pair vanishes, E Z²=E W; these two inequalities force ε≥c>0 for all sufficiently large r (ε>1 already qualifies). They also show that merely reducing ε to o(1) leaves the leading pair term −1/r unchanged.

## Sharp surcharge forces the second-order phase

Put c₀=π³/8 and fix a constant K>9c₀. In any state with F≤K/r, the low-well phases have total O(1/r). Write the m high-well phases as π+x_j. Then Σx_j²=O(1/r) and Σx_j=t−mπ+O(1/r); in particular m=r/2+O(1). The local Taylor bound and Cauchy–Schwarz give, uniformly on these states,
```
r F ≥ (π/2−o(1)) (rπ/2−mπ)².
```
Consequently rF≥c₀−o(1) in every state (the excluded states have rF>K). The hypothesis E(rF)=c₀+o(1) forces rF→c₀ in L¹. In particular the events F>K/r and |m−r/2|≥3/2 have vanishing probability, and the expectation of rF restricted to their union tends to zero.

On the surviving states, set s=r−2m∈{−1,1}. The same sums of errors give Re Z=s+O(1/r) and Im Z=−sπ/2+O(1/r): the low phases contribute O(1/r), while sin(π+x)=−x+O(x³). Thus Z²=(1−iπ/2)²+O(1/r) there, regardless of the occupancy sign. On the exceptional states the earlier bound |Z|²≤C(ε²+rF) makes their contribution o(1). This proves E Z²→(1−iπ/2)². Combined with E W=r+O(1/r), it gives the formula. Also E Z=0 forces the two surviving occupancy signs to have asymptotically equal mass.

## Three archive tests

- [Ternary Golay second moment](https://github.com/eliottcassidy2000/math/blob/96d6a863941698740632680e5f8983a7365522e5/05-knowledge/results/littlewood_ternary_golay_centroid_rank_one_second_moment_20261212.md): vanishing first moment leaves a named second moment. Here subtract the diagonal W, and keep the ordinary complex square Z² rather than losing its phase to |Z|².
- [Two tight Petersen seams](https://github.com/eliottcassidy2000/math/blob/96d6a863941698740632680e5f8983a7365522e5/research/paley-nine-two-tight-petersen-seams-tetrahedral-parity.md): exact one-coordinate parity does not decide the named joint law without the attachment rule. The occupancy sign and phase drift are the two attachment coordinates here; their sign disappears only *after* squaring.
- [Tight tetrahedral Pollock balance](https://github.com/eliottcassidy2000/math/blob/96d6a863941698740632680e5f8983a7365522e5/05-knowledge/results/pollock_tetra_tight_balance_hasse_gap_20261210.md): integral center mismatch imposes a quadratic moment before any cubic repair. Odd occupancy similarly incurs a half-integer mismatch; controlling the exceptional states is what permits a true second-order readout instead of a formal Taylor calculation.

The replay uses the inherited two-layer witness as an independent sign and normalization check. Neither the arithmetic spectrum nor any absolute-shtuka object is inferred.

```js
const p=Math.PI;
for(const r of [101,1001,10001,100001]){
 const k=(r-1)/2,l=k+1;
 const evalAt=e=>{
  const a=(p/2+e)/k,b=(p/2-e)/l;
  const VL=k*Math.sin(a),VH=l*Math.sin(b);
  const L=[1+2*k*Math.sin(a/2)**2,-VL],H=[-1+2*l*Math.sin(b/2)**2,VH];
  const mix=VH/(VL+VH);return {a,b,L,H,mix,re:mix*L[0]+(1-mix)*H[0]};
 };
 let lo=0,hi=4/r;
 for(let j=0;j<60;j++){let md=(lo+hi)/2;if(evalAt(md).re>0)lo=md;else hi=md;}
 const e=(lo+hi)/2,{a,b,L,H,mix,re}=evalAt(e);
 const R=mix*(L[0]**2-L[1]**2+2*k*Math.sin(a)**2)+(1-mix)*(H[0]**2-H[1]**2+2*l*Math.sin(b)**2);
 const I=mix*(2*L[0]*L[1]-k*Math.sin(2*a))+(1-mix)*(2*H[0]*H[1]+l*Math.sin(2*b));
 if(Math.abs(re)>1e-12||r>100000&&(Math.abs(R-(1-p*p/4))>0.001||Math.abs(I+p)>0.001))throw Error("pair correction");
 console.log({r,surcharge:r*e,pairReAfterAddingR:R,pairIm:I});
}
```
