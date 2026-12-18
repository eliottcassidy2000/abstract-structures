# A one-entrance tournament extension is a finite-difference operator

Start with the [complete tournament-module compression polynomial](./tournament-module-odd-cycle-compression-complete-signature.md). Ordinal padding replaces P_U(z) by zP_U(z). A different elementary extension inserts a genuine return through the module: replace the portal of a directed triangle by U. Its exact polynomial is
```
P_new(z) = z² P_U(z) + z [P_U(z+1)−P_U(z−1)].
```

More generally attach a transitively ordered exterior a₁,…,a_l. The module points to a₁ only, and every other exterior vertex points to it. Put
```
D_s P(z) = P(z+1)−P(z−1)           if s is even,
D_s P(z) = P(z+1)+P(z−1)−2P(z)    if s is odd.
```
Then
```
P_new(z) = z^l P_U(z) + Σ_(s=2)^l binom(l−1,s−1) z^(l−s+1) D_s P_U(z).
```
This formula retains the winding through the marked entrance instead of merely appending new vertices.

**Proof.** Every cycle meeting the exterior uses a₁, so any disjoint cycle packing has at most one such crossing cycle. If it has none, the exterior contributes z^l. A crossing cycle uses s≥2 exterior vertices including a₁, in their unique increasing order, followed by a directed Hamiltonian path on a nonempty subset of U. Apply the [Rédei–Berge odd-cycle expansion](https://arxiv.org/abs/2307.05569) to that path. Combine its odd cycles with the disjoint odd cycles on the unused module vertices. In a term with h compressed atoms, the atoms selected for the crossing path can be any nonempty j-subset, and j+s must be odd because contraction removes an even number of vertices. Summing binom(h,j) z^(h−j) over those j gives D_s(z^h); the empty even selection is excluded by the −2z^h. The crossing cycle itself contributes 2z, already absorbed by the unhalved difference operator. The unchosen exterior supplies z^(l−s), proving the formula.

**Why triangle padding can't establish stable mod-64 single-pair saturation on its own.** For equal-size U,V put D=P_U−P_V, and let L(D) denote the triangle extension's difference. The probe reading at 2 is L(D)(2)=4D(2)+2(D(3)−D(1)). The coefficients of D are even and its degrees share the parity of the module size. Hence L(D)(2) is divisible by 8 for odd input size and by 32 for even input size. This loses respectively at least one and two binary digits from the unrestricted weighted evaluation at 2 (divisibility 4 or 8), so it cannot carry the whole [mod-64 difference group](https://github.com/eliottcassidy2000/math/blob/50560fbe85e70bd3b3edb7544ada13ebf80e9190/research/tournament-module-mod64-odd-difference-saturation.md) to the next size of that parity. These guarantees are sharp somewhere: D=2z and D=2z⁶ give L(D)(2)=24 and 3424. Both differences are realized by a directed triangle versus a transitive triple, padding the pair with five additional transitive vertices for the second case. This does not obstruct other extension gadgets.

**Replay.** Use `board`, `blow` and `polynomial` from the linked complete-signature card. The following checks all labeled modules through four vertices, five exterior sizes, and six evaluation points, for 2,250 comparisons.
```js
function fan(l){
 const A=Array.from({length:l+1},()=>Array(l+1).fill(0));
 A[0][1]=1;for(let i=2;i<=l;i++)A[i][0]=1;
 for(let i=1;i<=l;i++)for(let j=i+1;j<=l;j++)A[i][j]=1;return A;
}
function binom(n,j){let q=1;for(let i=0;i<j;i++)q=q*(n-i)/(i+1);return q;}
function evalP(P,z){return P.reduceRight((a,b)=>a*z+b,0);}
function predict(P,l,z){let x=z**l*evalP(P,z);
 for(let s=2;s<=l;s++){
  const A=evalP(P,z+1),B=evalP(P,z-1),C=evalP(P,z);
  x+=binom(l-1,s-1)*z**(l-s+1)*(s%2?A+B-2*C:A-B);
 }return x;
}
let checks=0;
for(let n=1;n<=4;n++)for(let t=0;t<2**(n*(n-1)/2);t++)for(let l=1;l<=5;l++){
 const U=board(n,t),P=polynomial(U),Q=polynomial(blow(fan(l),U));
 for(const z of [-2,-1,0,1,2,3]){if(evalP(Q,z)!==predict(P,l,z))throw Error([n,t,l,z]);checks++;}
}
if(checks!==2250)throw Error("coverage");
```
This is an algebraic module deformation, not another physical Rule 30 time row or a Chan–Pak density claim.
