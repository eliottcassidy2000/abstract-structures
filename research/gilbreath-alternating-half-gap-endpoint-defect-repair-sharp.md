# Sharp endpoint-preserving repair of alternating half-gap bits

[Parmenides’s contraction](https://github.com/eliottcassidy2000/abstract-structures/blob/6815dfddd89c26d37d52da1b187b521b133c9353/concepts/exact-vs-noisy-traces/weighted-four-phase-wheel-matcher.md) keeps both endpoints of an odd-integer strip with 2n half-gaps and E mismatches against a fixed alternating parity pattern. If E<n, at least 2(n−E) perfectly alternating half-gaps remain. This note shows the bound is optimal for every E<n, gives an exact linear-time endpoint test, and improves the guarantee when errors cluster. None of these claims concerns the integer difference apex.

## A sharp family at every defect count

Choose the first E target ones and replace all of them by zeros. Nothing else is changed. If the target starts with zero, the resulting first 2E+1 gaps are all zero. Hence the beginning has 2E+2 endpoints of one residue mod 4. A repaired strip keeps its first endpoint and can select at most one further endpoint from that constant block: the first selected gap may have half-gap bit zero, but the second must be one. This forces at least 2E omissions. If the target starts with one, the first 2E gaps become zero, giving 2E+1 endpoints of one residue; the repair can retain only the first, again forcing 2E omissions. Combining with the contraction bound proves sharpness. Every finite residue strip in either family can be chosen on any fixed prime wheel, even as an increasing sequence of primes by Dirichlet’s theorem in the two mod-4 classes. This does not give a *consecutive* prime witness or equality in the wheel's span bound.

## Greedy test with the last endpoint reserved

Turn endpoint residues into bits z_i=(x_i−x_0)/2 mod 2, so z_0=0. Let t_i be the integrated target, with t_0=0; it is the appropriate rotation of the four-periodic word 0011. Start after the fixed first endpoint and greedily match t_1,t_2,… using only interior endpoints. Let M be the number matched. A subsequence with k positive even gaps exists iff k−1≤M and t_k=z_(2n). Necessity is the usual earliest-match exchange; sufficiency uses the first k−1 greedy matches and appends the reserved endpoint. In particular k≡2n−2E mod 4, since the endpoint parity of k even target gaps is k/2 mod 2. The optimum is the largest positive k of this congruence class at most min(2n,M+1), or zero when there is none. This is an exact endpoint constraint, not a claim that a greedy matcher on unrestricted endpoints reaches the prescribed last one.

## No endpoint penalty for the sharp burst tariffs

[Euler's sharp burst tariffs](https://github.com/eliottcassidy2000/abstract-structures/blob/25be1ca6a51282f425686b441dde4c9a5bb5c034/abstract-concepts/alternating-half-gap-exact-burst-tariffs.md) actually preserve both endpoints, without increasing any tariff. Let d be the number lost by the ordinary greedy matcher **starting with the first endpoint fixed** but allowed to use the last endpoint naturally. The exact minimum number lost with both endpoints fixed and an even number of retained gaps is the smallest integer D≥d with D≡2E mod 4, provided D<2n. If no such D is below 2n, no positive even-length repair exists.

For proof, put k=2n−D. The greedy count is the maximum number of target matches after the first endpoint; hence k cannot exceed it. Conversely if at least k target vertices were matched after the first endpoint, keep the earliest k−1 of them, and replace the kth with the actual last endpoint. That last endpoint is no earlier than the original kth, and its bit is the required t_k precisely by the stated congruence. This proves the exact rounding rule.

If the maximal mismatch-run lengths are L_i, the summed tariff T=Σ c(L_i) is already congruent to 2E mod 4: an even burst pays 4, while an odd burst pays 2 or 6. Euler's comparison bound for greedy matching starts at the same fixed phase and yields d≤T; the rounding rule therefore gives D≤T as long as T<2n. The one-burst sharp examples stay sharp for the pinned problem, since pinning cannot improve the ordinary optimum. For several bursts use the smaller of this tariff bound and the all-bad-triple contraction bound below. The endpoint penalty is generically a rounding of at most three, but it is zero for this particular bound.

The same reasoning gives a finite exact rule for any periodic half-gap target of period m on N=mn gaps. Require the ending phase to be preserved. For odd period XOR the exact deletion count is the least D≥d congruent to mE mod 2m with D<N. For even period XOR it is the least multiple of m above or equal to d with D<N if E is even, and repair is impossible if E is odd. Take d from the ordinary greedy scan of the **entire** tape with the first endpoint fixed. Thus the [two-defect asymptotic speed](https://github.com/eliottcassidy2000/math/blob/39c55b664b66201426f9fe27e15d6a992fe19d6a/research/gilbreath-even-xor-two-defects-exact-greedy-deletion-rate.md) can be converted into an exact finite cost by tracking its finite-state orbit (plus clean prefix and suffix) and applying one congruence, instead of optimizing intermediate phases.

A second 174,760-tape audit through sixteen gaps confirmed that this endpoint rounding never exceeds the summed tariffs when the bound is nontrivial. The [prime-ending flow card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/prime-ending-circulation/README.md) suggests distinguishing a truly closed path from a long prefix. Three independent archive draws explain why the distinction matters: [Gilbreath collars](https://github.com/eliottcassidy2000/math/commit/d49a906fdd542396d63e357063b036cf643b8d05) need an actual boundary read, [Collatz motif decks](https://github.com/eliottcassidy2000/math/commit/1e00d6534e84d5edab0aeac204ed7ba383e938ec) can agree locally while disagreeing about first descent, and [named torus reads](https://github.com/eliottcassidy2000/math/commit/56bdcc0c9cd80d23f78ac5fa09f53c810746e70e) separate the actual translated position from the spectral summary.

## A better span bound when defects cluster

Let B be the maximum number of disjoint three-gap blocks all of whose gaps are mismatches. Equivalently sum floor(r/3) over the consecutive error-run lengths r. Each such block contracts to a correct gap, erasing three errors at the cost of one pair. Contract these disjoint blocks first, then apply the usual one-error repair. This gives at least 2(n−E+2B) gaps whenever E<n. More generally the proof works whenever E−3B<n−B and n>B. Each first contraction deletes an even number of gaps, so the expected phase on the remaining original gaps is unchanged.

Thus any lower bound S≥a n−b for perfectly alternating strips of primes in a given range gives S≥a(n−E+2B)−b for these defective strips, with the same additive constant. In particular the [23-wheel certificate](https://github.com/eliottcassidy2000/math/blob/a7cd04c6ea0e5e9df79cbb755cae60e1b5a72306/research/hardy-gilbreath-alternating-half-gap-wheel-through-23-streaming.md) replaces n−E by n−E+2B. The [short exact span table](https://github.com/eliottcassidy2000/math/blob/3b7621ec53bea239bdd6af7f413f893edf127125/research/weil-gilbreath-short-alternating-gap-exact-span-table.md) can use the exact greedy value k/2 instead, in its certified range. Surviving primes need not be consecutive, so this transfer is valid only for bounds that apply to arbitrary increasing strips in the wheel. One cannot transfer a census of consecutive prime strips.

The following replay checked both phases on every binary tape through sixteen gaps: 174,760 cases, including all 72 sharp parameter/phase witnesses in that range.

```js
function best(g,a) {
  const z=[0], t=[0];
  for(let i=0;i<g.length;i++) {
    z.push(z.at(-1)^g[i]); t.push(t.at(-1)^(a^(i&1)));
  }
  let M=0;
  for(let i=1;i<g.length;i++) if(z[i]===t[M+1]) M++;
  for(let k=Math.min(g.length,M+1)&~1;k>=2;k-=2)
    if(t[k]===z.at(-1)) return k;
  return 0;
}
let cases=0, sharp=0;
for(let n=1;n<=8;n++) for(let a=0;a<2;a++) {
  for(let b=0;b<1<<(2*n);b++) {
    const g=Array.from({length:2*n},(_,i)=>(b>>i)&1);
    let e=0,B=0,tail=0;
    for(let i=0;i<g.length;i++) if(g[i]^(a^(i&1))) {
      e++; if(++tail===3) {B++;tail=0;}
    } else tail=0;
    if(e<n && best(g,a)<2*(n-e+2*B)) throw Error("packing");
    cases++;
  }
  for(let e=0;e<n;e++) {
    const g=Array.from({length:2*n},(_,i)=>a^(i&1));
    for(let j=0;j<e;j++) g[2*j+1-a]=0;
    if(best(g,a)!==2*(n-e)) throw Error("sharpness");
    sharp++;
  }
}
if(cases!==174760 || sharp!==72) throw Error("audit size");
```

## Archive transfers

The [square-sum endpoint card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/square-sum-endpoints/README.md) suggested reserving the terminal physical index rather than letting it drift with a phase. Three archival comparisons: the [two unequal Rule 90 endpoints](https://github.com/eliottcassidy2000/math/commit/2450c9a4ba91feb07265a15f709cacc68d77121d) show why two named boundary states need not be interchangeable; the [moving-tolerance puncturing certificate](https://github.com/eliottcassidy2000/math/commit/a74f03e5e2eb8953cb5e3428b470c252dd6d1bc7) cautions that an optimal deletion count need not preserve which sites survived; the [bipartite square-sum parity carrier](https://github.com/eliottcassidy2000/math/commit/d616add5c2390ae3100868bd484fe92df40547a7) separates the parity that decides eligibility from actual label size. Here the residue code settles deletion eligibility but never estimates the size of the repaired gaps or the integer apex.
