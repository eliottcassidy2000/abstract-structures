# Erdős #367: almost every main split permits any fixed third-log split

[Cauchy's congruence construction](https://github.com/eliottcassidy2000/math/blob/7c63ab1bb260d19f22da8972ddb42e9c60ddf48a/research/cauchy-erdos367-prescribed-balanced-third-log-splits.md) treats ratios with odd denominator and lets the third-log split vary. Here the same lower bounds hold for **Lebesgue-almost every positive real main ratio** for each fixed third-log split. The replacement for exact rational congruences is a conditional density bound on successively refined dyadic intervals. This is unconditional as an almost-everywhere theorem, does not assert every irrational ratio, and does not settle the upper bound in #367.

Precisely fix 0≤δ≤1. For almost every λ>0 put α=3/(2(1+λ)), β=3/2−α. Infinitely many pairs satisfy

    B3(N)   ≫ N^(3/4) (log N)^α (log log log N)^δ     / (log log N)^(2α),
    B3(N+1) ≫ N^(3/4) (log N)^β (log log log N)^(1−δ) / (log log N)^(2β).

The exceptional null set may depend on δ. The same full-measure set works for any specified countable collection of δ's by intersection. Under the smooth change λ↦α this gives almost every main split in (0,3/2).

## A dyadic cylinder with a fresh residue window

Write a=2+sqrt(3). For large positive j take s=2^j, e_j=floor(log_5 j), T_j=5^(e_j+1), and κ=1−δ/(2α)=1−δ(1+λ)/3. Set

    m_j(λ)= floor(2λs + 2κ log(T_j)/log(a)).

For fixed j and δ the expression inside the floor is affine in λ and its slope is (2+o(1))2^j. Require m_j to be 3 modulo 6 and v_5(m_j)=e_j. There are four allowed integer residues modulo 6·5^(e_j+1): exact valuation permits four residues modulo 5^(e_j+1), each combines with the named residue modulo 6. The odd Pell clock L_m=a^(-(m−1)/2)(a^m−1)/(a−1) has v_5(L_m)=1+v_5(m) on this phase, since a³=26+15sqrt(3) is 1 mod 5 but not mod 25, a−1 is a unit at 5, and odd-prime lifting applies. Thus the prepromoted part is exactly T_j, comparable to j.

Choose j_k=ceil(10 k log_2(k+2)). Refine dyadic partitions to depth j_k+6. At stage k use only dyadic cells wholly contained in a successful floor bin. Inside each dyadic parent of depth j_(k−1)+6, the affine image covers an interval of length ≫2^(j_k−j_(k−1))≫ j_k² for all large k. It contains many complete residue periods of length 6·5^(e_j+1) ≤30 j. The successful complete bins have density ≫1/j_k in the parent. Moreover a floor bin has length (1/2+o(1))·2^(-j_k) in λ, whereas a new dyadic cell has length 2^(-j_k−6); discarding partial cells at its ends loses at most two new cells, less than half the bin for large k. The conditional success probability is therefore at least c/j_k in every parent (normalize Lebesgue measure on any fixed compact dyadic parameter interval in (0,∞)).

Earlier success and failure events are measurable in the parent partition. Conditional failure from stage K through L is bounded by the product over k from K to L of (1−c/j_k), which tends to zero because the sum of 1/j_k diverges. Taking the countable union over K gives infinitely many successes for almost every λ. This argument does not assume independent residue events or equidistribution for any preassigned irrational.

## Substitution into the two Pell clocks

On a successful index, take P=X_s, S=L_m and S0=S/T. Since m=2λs+2κ log(T)/log(a)+O(1), we have S comparable to P^λ T^κ. A prime of P has order 4s, so has form 4ks±1; it cannot divide S0 because primes of S have odd order. Nor can it divide m for all sufficiently large successful j if λ is irrational: m=l(4ks±1) would give 2λ=4kl+O(log(j)/s) with k,l drawn from finite sets depending only on λ. Exclude the null set of rational λ here; it is harmless for this theorem. All those order assertions are the elementary Pell-order facts in the cited rational construction.

It follows that 2sP² and mS0² are coprime, so take

    t≡1+sP² mod 2sP²,   2t+1≡0 mod mS0²

with 1+sP²≤t≤2smP²S0². The cited Pell identity produces consecutive pairs at this t with cube bases contributing a constant times N^(3/4) on each side; the remaining factors give P³ and T S0³ respectively. In particular log N is comparable to t, log t to s, and log log t to T. From t≪s²P^(2+2λ)T^(2κ−2) we get

    P³ ≫ t^α T^δ / s^(2α),       T S0³ ≫ t^β T^(1−δ) / s^(2β).

These powers use 2α(1−κ)=δ; the exponent 1−δ on the second side follows from α+β=3/2. The CRT representative tends to infinity and yields the stated lower bounds.

## Three independent archive parallels

- [Nine-state carries and cubic magic](https://github.com/eliottcassidy2000/math/blob/d7c2dfd3e681831a8192c9130a0ebdeaed10786d/05-knowledge/results/session143_magic_square_cyclic_bridges_20261103/SYNTHESIS_CHECKPOINT2.md): choosing the correct joint address requires keeping the carry. Here taking a dyadic prefix alone does not make the odd-clock residue uniform; the next address window must be longer than the entire residue period.
- [Per-component Watson estimate](https://github.com/eliottcassidy2000/math/blob/2472660ac7fe9e6dce3d37b810872b832c15dea0/01-canon/theorems/THM-1665-the-per-component-watson-lemma-and-its-gauge-invariance.md): a size bound is only useful in the same named parameter. Here both floor slope and conditional density are measured on exactly the same dyadic parent, so passing to deeper cells does not lose control.
- [Paley free-moment tail audit](https://github.com/eliottcassidy2000/math/blob/58c438a1c4b939e5ca33098b8977d7db0acb1ce7/05-knowledge/results/paley_starstar_tail_moment_watson_monad.out): more terms can make a short-window fit worse. Our corresponding finite sanity check is to measure **complete** integer residue periods inside each parent and count only full dyadic child cells, not infer a global recurrence from initial successes.

## Parallel Gilbreath replay: admissible switches need not merge early

Take the [3,904 extremal gap words](https://github.com/eliottcassidy2000/abstract-structures/blob/fbc9d68ba1f5a9386cc330a4b9fb86787f6f42c6/abstract-concepts/gilbreath-cap-seven-68-six-forced-start-phases.md) and [Hardy's adjacent-swap edges](https://github.com/eliottcassidy2000/math/blob/1c5c8d88ceb4f9e1db1776431661ca7260b39c0d/research/hardy-gilbreath-68-gap-word-switch-components.md). Their parity tapes all agree from the start, but the **integer** half-gap difference fold gives a very different switch census. Of the 8,672 undirected edges, first coincidence of the entire two rows occurs at depth 1 for 1,728, depth 3 for 1,792, depth 63 for 3,488 and depth 67 for 1,664. No other depth occurs. This is a check on admissible words only, not a consecutive-prime result.

To replay, let W be the list of admissible offset arrays produced by the referenced six-phase replay (the arrays passing the final test on Q). The following uses only those arrays.
```js
function switchCensus(W){
 const b=W.map(w=>w.slice(1).map((x,i)=>(x-w[i])/2));
 const I=new Map(b.map((a,i)=>[a.join(),i])), E=[];
 for(let i=0;i<b.length;i++){
  const a=b[i].slice();
  for(let k=0;k+1<a.length;k++){
   if(a[k]===a[k+1])continue;
   [a[k],a[k+1]]=[a[k+1],a[k]];
   const j=I.get(a.join());if(j>i)E.push([i,j]);
   [a[k],a[k+1]]=[a[k+1],a[k]];
  }
 }
 let x=b,left=E.slice(),hist={};
 for(let d=1;d<68;d++){
  x=x.map(a=>a.slice(1).map((v,i)=>Math.abs(v-a[i])));
  const text=x.map(a=>a.join());
  left=left.filter(([i,j])=>{if(text[i]!==text[j])return true;
    hist[d]=(hist[d]||0)+1;return false;});
 }
 if(E.length!==8672||left.length||JSON.stringify(hist)!=='{"1":1728,"3":1792,"63":3488,"67":1664}')throw Error("switch census");
 return hist;
}
```
