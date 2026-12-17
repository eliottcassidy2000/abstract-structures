# The exact reverse denominator for two unequal Project 03 jets

This extends the [leading-digit Pascal test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1a211b29cecc6c8da130f6869828899698ba5f48/research/project03-reverse-wild-jet-leading-digit-pascal-test.md) from deciding whether the reverse budget is sharp to computing *every* reverse denominator in the two-branch case. Use its assumptions and notation: p-residue DVR R, wild stride deficit δ=s−k>0, distinct residues of α_i^ℓ, and unit common powered root β. Put λ=ℓ/d, ρ=v_R(p), N≥M with jet lengths N+1,M+1, and W(q)=ρ(δq+v_p(q!)).

In the split y coordinates, the block of the inverse reading map from column grade l to output grade h>M, with l≤M, has exact denominator

    W(h−l) − ρ v_p binom(h−l−1,M−l).

All blocks with h,l≤M have denominator at most W(M), attained on that subbank. Above M only the single constant column survives and the subbank there is identity. Consequently the entire reverse denominator is the maximum of W(M) and the displayed values on M<h≤N, 0≤l≤M. This describes the marked map, not just its Smith factors.

**Proof.** Write x=y/β, and let V have columns 1 and α_i^ℓ at the two branches. This is an integral invertible Vandermonde. Up through grade M the offset map is multiplication by V·diag(1,(1+x)^λ) on truncated series. Its inverse there is diag(1,(1+x)^(-λ))·V^(-1). On the one remaining long branch, only offset 0 survives in degrees h>M, so the h-th inverse row is the negative contribution of the second coordinate already assigned at grades at most M, plus the input in degree h. For a source in grade l≤M, the nontrivial coefficient is therefore a unit factor times the primitive second row of V^(-1), times the negative of

    S = Σ_{j=0}^t binom(−λ,j) binom(λ,q−j),   q=h−l, t=M−l<q.

The x-to-y change multiplies by powers of the unit β only. If B_j denotes the j-th summand and R_j=(λ+j)(q−j)/(λq), the summand ratio gives B_j R_j−B_(j−1) R_(j−1)=B_j, with the negative index interpreted as zero. Thus S=B_t R_t exactly in characteristic zero. Since v_R(λ)<0, adding any nonnegative integer to ±λ does not change valuation, and the factors (λ+t)/λ are units. This gives

    −v_R(S) = W(t)+W(q−t)+ρ[v_p(q)−v_p(q−t)]
             = W(q)−ρ v_p binom(q−1,t).

At least one entry of the primitive row has this denominator, so there is no masking by the Vandermonde.

**A different block can control the answer.** For M=1 and N≥2 the result simplifies to W(N)−ρ min{δ,v_p(N−1)}. The (N,0) block loses ρv_p(N−1), whereas the (N,1) block has denominator W(N−1) and every block other than (N,0) is bounded by W(N−1). If p divides N−1 then v_p(N)=0; otherwise (N,0) attains W(N). For p=3, δ=1, lengths (11,2), the top (10,0) block needs 12 p-digits, but the full inverse needs 13 rather than the common bound 14. More generally N=p^a+1 makes the top block save a digits while the full inverse saves just 1 when δ=1.

Archive draws: [tournament tiling carrier audit](https://github.com/eliottcassidy2000/math/blob/a74092be20d86e6e53c3b02c40e4d778f8cbeaa5/05-knowledge/results/lrc_binomial_proof_burnside_klein_S170.out) shows why to keep physical coordinates when changing score convention, [elliptic Singer return](https://github.com/eliottcassidy2000/math/blob/9a247edd4c51d205c5ce90d0fed53737e8ecb34f/05-knowledge/results/elliptic_singer_trefoil_collatz_tower_20261208/README.md) has a true operator return versus a change of group on every third rung, and [Lonely Runner harmonic shell audit](https://github.com/eliottcassidy2000/math/blob/0c1f7a271b34865fa7d14eec88cb7536902e72a4/05-knowledge/results/lrc_theta_shells_selberg_macmini_S22.out) shows why a single conspicuous term's cancellation does not control the entire bank. Here the exact maximum supplies the missing all-block check.

**Replay.** Use the source's rational `compare(p,d,l,m)` implementation, then append this fixture (810 comparisons). No global Frobenius descent or Lean build is asserted.

```js
function token(p,s,k,N,M){const P=BigInt(p);const F=q=>{let x=0;while(q){q=Math.floor(q/p);x+=q}return x};const W=x=>(s-k)*x+F(x);let best=W(M);for(let h=M+1;h<=N;h++)for(let l=0;l<=M;l++){const q=h-l,t=M-l;best=Math.max(best,W(q)-F(q-1)+F(t)+F(q-1-t))}return best}
let count=0; for(const p of [3,5,7])for(const s of [1,2])for(let k=0;k<s;k++)for(let N=1;N<=12;N++)for(let M=0;M<=N;M++){const b=compare(p,2*p**s,p**k,[N+1,M+1])[1];const z=token(p,s,k,N,M);if(b!==z)throw Error([p,s,k,N,M,b,z]);count++}console.log({count,example:token(3,1,0,10,1)});
```
