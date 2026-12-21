# Dyadic persistence forces paired short marks, until a long-run threshold forbids pairs

Let D be dyadic and take a word indexed 0,…,D+R, 0≤R<D, with k≥2 equal short marks A<B at a set S containing 0, all other gaps B. Call it persistent if the prefixes are hot (apex B−A) at every depth D through D+R. The exact criterion is
     
    D ∉ S, and for all 1≤j≤R, (j∈S) iff (D+j∈S).
     
In particular this is a pairing requirement, not a requirement that all interior short gaps be outside the observed block. With cap w−1 on every long run, any paired layout needs
     
    D ≤ (k−2)w.
     
When (k−2)w<D, the exact maximum persistent horizon in the run-cap model is
     
    Rmax = min(w−2, kw−1−D, D−k),
     
provided this is nonnegative; otherwise there is no persistent layout. At a fixed long gap B and least prime q not dividing B, any all-wheel-admissible word is in this run-cap model for w=q−1. Thus this is a necessary bound on wheel persistence; no inference of wheel sufficiency or actual prime adjacency is made.

## Proof of fold test and threshold

Write a_j=1[j∈S]. After the first absolute difference there are only 0 and B−A, and all remaining differences are XOR on the two values. Lucas gives the normalized apex at depth D+r as the sum modulo two over j submask r of a_j+a_(D+j). The prefix subset matrix indexed 0,…,R is triangular with diagonal one over F₂. Its unique preimage of the all-one vector is a one at 0 and zeros elsewhere. Since a₀=1 this is exactly the pairing criterion.

For m paired marks, let early marks be x₁<…<x_m in [1,R], last marks D+x₁<…<D+x_m, and let v=k−1−2m be the number of intermediate unpaired marks in (R,D). Inside the early bank x_m−x₁≤(m−1)w. From x_m to D+x₁ the v middle marks give at most v+1 steps, each ≤w. Adding yields D≤(v+m)w=(k−1−m)w, which implies the stated lower threshold whenever m≥1.

Without pairs all k−1 noninitial shorts lie in (R,D). The last one is at most min((k−1)w,D−1), and T=D+R is at most w−1 beyond it. This gives R≤kw−1−D and R≤w−2. Having room for k−1 positions gives R≤D−k. Conversely for these three bounds the explicit positions s_i=min(iw,D−k+i), 1≤i≤k−1, are strictly increasing, start after R, end before D, and have consecutive steps at most w. Their last position satisfies D+R−s_(k−1)≤w−1. These are exactly the run-cap conditions. A prime q not dividing B forces its wheel to fill once a run reaches q−1; this is why w=q−1 gives the stated model.

For fixed k and the smallest *forced* primorial (through ceil((D+1−k)/k)+1), w∼D/k by the prime number theorem, so pairings are impossible at that scale for all sufficiently large D. This recovers the [two-short next-prime fence](https://github.com/eliottcassidy2000/abstract-structures/blob/8df31cc7d80e164e8c5166a9eba0b43a4c625c78/abstract-concepts/gilbreath-two-short-gap-persistence-and-odd-clock-volume.md)'s run-cap side and states exactly what is still needed for larger k: a wheel witness attaining that cap.

The new paired regime can really persist much farther. For k=4, w=D/2≥2, choose S={0,D/2−1,D−1,3D/2−1} through T=2D−2. Its sole pair is D/2−1 and 3D/2−1, and its longest run is w−1. This gives R=D−2, versus R=w−2 without folding. At R=D−1 the unpaired middle interval is empty, impossible with k−1 odd. Thus D−2 is exact in this run-cap case. This example is not asserted to pass every wheel.

## Finite check

```js
let result=(()=>{

let tested=0,checked=0;
for(const D of [4,8,16])for(let R=0;R<D;R++)for(let k=2;k<=5;k++){
 const T=D+R;
 function scan(S,i){
  if(S.length===k){
   const U=new Set(S);
   const hot=Array.from({length:R+1},(_,r)=>S.filter(j=>(j&(D+r))===j).length%2).every(Boolean);
   const fold=!U.has(D)&&Array.from({length:R},(_,t)=>U.has(t+1)===U.has(D+t+1)).every(Boolean);
   if(hot!==fold)throw Error('fold');tested++;
   const w=Math.max(...S.slice(1).map((s,j)=>s-S[j]),T-S.at(-1)+1);
   if(hot && (k-2)*w<D) {
    if(S.some(j=>j>D))throw Error('pair');checked++;
   }
   return;
  }
  for(let j=i;j<=T;j++)scan([...S,j],j+1);
 }
 scan([0],1);
}
return {tested,checked};
})();
if(result.tested!==242781 || result.checked!==1978) throw Error('check totals');
```

## Three archival transfers

- [Dyadic prime-phase folds](https://github.com/eliottcassidy2000/math/blob/23ede89cee36f40d247bef029b79a26f4046fb3c/research/fermat-gilbreath-dyadic-prime-phase-folds-fault-tolerant-rectangle.md): invert the folded subset matrix. Here this gives an exact integer-hot criterion because of the two-value alphabet; for actual prime gaps the corresponding result controls only parity.
- [Physical Rule 30 seam pin](https://github.com/eliottcassidy2000/math/blob/23ede89cee36f40d247bef029b79a26f4046fb3c/05-knowledge/results/shannon_rule30_square_fold_seam_pin_67_20261211.md): a front may hide a change on one wing until the physical opposite wing is included. Here the hidden changes are exactly a named pair separated by D; the cap threshold forbids genuine pairs below a stated budget.
- [Pollock endpoint quadratics](https://github.com/eliottcassidy2000/math/blob/23ede89cee36f40d247bef029b79a26f4046fb3c/05-knowledge/results/cauchy_one_endpoint_quadratic_switch_paths_pollock_separator_20261211.md): a scalar on an entire endpoint bank can see choices hidden from single components. Here an entire prefix of apex reads is invertible on the folded bank, but each individual apex may still hide both members of a cancelling pair.
