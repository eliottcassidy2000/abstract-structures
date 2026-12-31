# A uniform shortening rule for entire fixed-excess inverse fibers

An exponent list e₁,…,e_n specifies odd inverse steps y ↦ (2^e y−1)/3. At total clock E=n+r, compare all lists of length n satisfying the same root congruence. The result below shortens one reference list and simultaneously transports **all** lists sharing its root congruence, without knowing how many there are. It preserves all relative output differences. It does not preserve the absolute root, clock, or magnitude of the output.

## The certificate

Use the [affine compiler](https://github.com/eliottcassidy2000/each-problem/commit/caa692df7a2719ea9c08a0ca73e94edab39904f0) and [carry rules](https://github.com/eliottcassidy2000/each-problem/commit/412e0d256faad946db78ee7b95368d07b743522d). A blank is an exponent 1, with no spare unit. A nonblank at zero-based position q contributes e_(q+1)−1 copies of q to q₁≤…≤q_r. Its affine offset satisfies

    A = 3^n − 2^E + Σ_{j=1}^r 2^(E−j−q_j)3^q_j.

One checks this by adding the spares at decreasing positions; the change when adding spare j is 2^(E−j−q_j)(3^q_j−2^q_j). The final output is (2^E y−A)/3^n, and the guard is equality of A modulo 3^n at fixed n,E. A positive odd y in the resulting progression realizes the word: divisibility at the final step implies that at each prefix by reducing the affine identity modulo the appropriate 3-power. Each individual inverse step, when integral, stays positive and odd.

For r≥1 set

    H=2r,   K=ceil(5r/2),   G=H+K,   n₀=r+(r+1)G.

**Theorem.** In any reference run of L>G consecutive blanks, delete the blank after H positions of this run. Deletion at the very same location is a bijection from the full guard fiber of the reference to that of the shortened reference. Every output displacement relative to its reference is unchanged. This works for beginning, interior and terminal runs.

## Why all companions synchronize

Compare the reference with any companion. Each consumed spare has successive weight 2^(r−1),…,1 on its own tape. At a position put Δ equal to reference weight consumed there minus companion weight. From c=0 replace c by 2(c+Δ)/3, requiring integrality. The final carry equals (A_ref−A_comp)/3^n, exactly the companion's output minus the reference output at a common legal root. The partial-sum formula shows final integrality is equivalent to all the step tests. Always |c|≤2(2^r−1), and each carry is even.

In a blank reference run let j be the companion's number of spares already consumed globally and a its current consumption. Then

    c'=(2/3)(c−2^(r−j−a)(2^a−1)).

After H steps the carry cannot be positive: its positive part is bounded by 2(2^r−1)(2/3)^(2r)<2. It also has a large forced two-part. After t positions of this run it is divisible by 2^min(t,r−j+1), with j now the consumed count at that cut. This follows immediately by induction since division by 3 preserves divisibility by powers of 2. In particular from H onward D=−c/2^(r−j) is a nonnegative even integer.

A **negative carry cannot persist for K more blank reference positions** after this threshold. Otherwise D>0 at the cut would force all later D positive by

    D' = (2/3)(2^a(D+1)−1).

In particular D'≥2, which implies D'+1≤(3/4)2^a(D+1). Initially at this cut D+1≤3·2^j from the absolute carry bound. There are at most r−j further companion spares. Multiplying for K positions gives D_final+1≤3·2^r(3/4)^K<3, a contradiction. The strict inequality follows from 4(3/4)^5<1.

Consequently at every cut from H through L−K inclusive the carry is zero. In particular the next step after H has zero carry at both ends and consumes no spare on either tape. Removing it preserves all future states. Conversely the shortened reference still has at least G blanks there. Every shorter companion therefore has carry zero after H and admits reinsertion. This proves the bijection, including companions which have used a different number of spares at that cut.

## Consequences

1. Clip every blank run to G. At most r nonblank positions and r+1 gaps remain. Thus the largest multiplicity over **all** depths is already attained at n₀ and stays constant thereafter. Indeed prepending common blanks preserves every existing collision (not necessarily the entire fiber); clipping bounds every longer fiber by a shorter one. For r=0 the sole word is trivial.
2. For each relative output pattern, counting with a distinguished reference, the number of references with that pattern is a polynomial in n of degree at most r once n>n₀. List all clipped references. For one of length l with s≥1 gaps clipped to exactly G, the number of unshortenings is binom(n−l+s−1,s−1), by distributing the extra blanks. A pattern with s=0 in this enumeration contributes nothing beyond n₀. The exact multiplicity histogram of unmarked fibers follows by dividing each multiplicity-k reference count by k. This gives a uniform onset without constructing high-order product automata.
3. The **set** of relative patterns is already stable for n>n₀, since every clipped reference with at least one saturated gap can be extended to every greater length. If the physical root is fixed in advance instead of being allowed to range in its cylinder, the argument does not give this conclusion.

The bound is sufficient, not an optimal onset. No forward stopping conclusion follows.

## Finite checks

The following independent brute-force grouping verifies entire relative multisets before/after shortening for all applicable references of lengths G+3 and r=1,…,5. At r=5 the length-26 census gives 141,580 singleton fibers and 463 doubletons.

```python
from itertools import combinations_with_replacement
from math import comb
from collections import Counter
def records(n,r):
 out={}
 p=3**n
 for q in combinations_with_replacement(range(n),r):
  A=p-(1<<(n+r))+sum(3**j<<(n+r-i-1-j) for i,j in enumerate(q))
  out.setdefault(A%p,[]).append((q,A))
 return out
def shapes(m,p):
 return {q:tuple(sorted((B-A)//p for v,B in g)) for g in m.values() for q,A in g}
for r in range(1,6):
 h=2*r; G=h+(5*r+1)//2
 n=G+3;g=records(n,r);v=shapes(g,3**n)
 s=shapes(records(n-1,r),3**(n-1))
 tests=alias=0
 for q,u in v.items():
  a=-1
  for b in q+(n,):
   if b-a-1>G:
    q2=tuple(j-(j>a+h) for j in q)
    assert u==s[q2];tests+=1;alias+=(len(u)>1)
   a=b
 print(r,n,len(v),tests,alias,Counter(len(a) for a in g.values()))
```
