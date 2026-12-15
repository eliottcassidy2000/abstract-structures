# The right-edge diagonal is the minimal streaming state at every cap

[Cap-two exact count](https://github.com/eliottcassidy2000/math/commit/352f1006226578b5214557c62e7abe787976b8b2) uses one oblivious zero-continuation. [Persistent-strip horizon](gilbreath-persistent-strip-sharp-memory-horizon.md) instead concerns relations among *uncertain* inputs. Here input letters are actual supplied integers from 0 to H, H≥1, and we want each streaming depth-h output after h warmup letters, for *all possible* admitted continuations.

**Theorem.** Two length-h histories are indistinguishable exactly when their h right-edge diagonal heights agree. Any unequal pair has a distinguishing continuation of length at most **h**, using only input letters 0 and 1 (no matter how large H is). In particular the number of attainable diagonals is exactly the minimum reachable-state count. This proves minimality at any cap, without assuming the cap-two description by parity and even suffix extends to other heights.

Let s_0 be the rightmost letter, s_i the rightmost entry of fold i, through i=h−1. On appending x put t_0=x and t_i=|t_(i−1)−s_(i−1)| for 1≤i≤h. Read t_h as the new output and retain t_0,...,t_(h−1). This is the standard exact boundary update.

For the lower bound, let j be the first unequal diagonal coordinate of two states. Holding their common earlier coordinates fixed, t_j as a function of x in {0,1} takes two distinct adjacent integer values. This is because subtracting an integer and taking absolute value always maps adjacent integers to adjacent integers. A pair of unequal heights a,b has equal distance to at most one integer, their midpoint. Hence choose 0 or 1 so that the two t_(j+1) values differ. All coordinates through j still agree. The first difference has advanced one position, so repeating reaches the output at index h in at most h−j appends. The choices exhibit a single common continuation for those two initial histories, not an observer who is given the true initial state.

## Counts and why an all-zero test does not generalize

One can enumerate the attained diagonal vectors without enumerating all input histories: start with the empty vector, extend each distinct attained vector of length j by each x using the same update, and deduplicate the length-(j+1) diagonals. Distinct vectors at a fixed length cannot be merged by any exact deterministic sensor. The first h=1,…,7 counts at H=3 are **4,14,44,128,350,914,2298**, and at H=4 they are **5,21,79,269,845,2477,6851**. At h=2 this count is Σ_(b=0)^H(1+max(b,H−b)): the old rightmost b is fixed while its distance from the older letter can be anything up to that maximum.

For H≥3 the histories (1,1) and (3,1) have different diagonal states at h=2 but both give the same first two outputs 1,1 under zero padding, and then zeros. The common continuation consisting of 1 alone gives 0 versus 2. Thus the proof needs the binary probing choice, not the cap-two zero recipe.

```js
for(const H of [1,2,3,4,5]){
 let S=new Set([""]), counts=[];
 for(let j=1;j<=7;j++){
  const T=new Set();
  for(const s of S)for(let x=0;x<=H;x++){
   let v=x,t=""+x;
   for(const a of s){v=Math.abs(v-Number(a));t+=v;}
   T.add(t);
  }
  S=T;counts.push(S.size);
 }
 console.log({H,counts});
}
```

A fixed supplied-height cap is the hypothesis, not a conclusion about all prime gaps. This state describes what must be retained for **exact output on arbitrary continuations**, not what is needed merely for a one-sided bound or a chosen actual-prime prefix.
