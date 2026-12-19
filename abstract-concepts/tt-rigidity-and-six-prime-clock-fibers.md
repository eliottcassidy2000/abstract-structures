# Truth-table rigidity preserves orbit reachability, not convergence; a six-prime phase refinement

## Exact transfer from the masked-column proof

The [source explanation](https://github.com/bjoernkjoshanssen/tt-auto/blob/968b04527849fc6e2e3b055f53733b6c06ae7fdb/TT_RIGIDITY.md) and its pinned Lean module concern all order automorphisms of Cantor space modulo mutual truth-table reducibility. I inspected the source and did not rerun Lean. The directly reusable ingredient is [independent_columns](https://github.com/bjoernkjoshanssen/tt-auto/blob/968b04527849fc6e2e3b055f53733b6c06ae7fdb/RequestProject/TT/Mask.lean): there is one array G such that its column Gᵢ is TT-reducible to the mask M(G,S) if and only if i belongs to S, for every selector S. This handles selectors chosen after G. The source makes a countable list of possible Borel descriptions, then compares translated rows while holding the observed list fixed, before selecting a correct description. Neither the selection step nor the final rigidity theorem is needed for the following transfer.

**Orbit-mask lemma.** For any self-map f of a countable set identified with a subset of the naturals, write O(x)={f^j(x):j≥0}. Define D(x)=[M(G,O(x))]. Then
```
D(y) ≤tt D(x)  ⇔  y is on the forward orbit of x.
```
If D(y)≤tt D(x), extract column Gᵧ from the mask of O(y) and compose reductions; independence says y belongs to O(x). Conversely, if y=f^j(x), the difference O(x)∖O(y) is finite, contained in the first j states. Zeroing those finitely many named columns while copying the others is a total truth-table procedure with the finite deletion list hardcoded. This is pointwise, not a claim of a uniform compiler for the deletion list.

Consequently the encoding is exactly faithful on strongly connected components. Every Collatz cycle collapses to one degree regardless of length, and every edge outside a cycle gives a strict decrease. But strict decreases alone cannot establish termination: for f(x)=x+1 the same construction yields an explicit infinite strictly descending TT chain, using successive column tails. With x∈ℤ it yields a two-sided chain whose shift is an order automorphism of the embedded chain, not of the ambient TT order. Thus even an automorphism on the coded image cannot simply be assumed to extend. A natural next requirement is a separately verified well-founded observable on the reachable degrees or a mark that distinguishes the vertices within a component; neither comes from rigidity.

## A parallel exact test: shared phases in the six-prime wheel

The [six-prime wheel](https://github.com/eliottcassidy2000/abstract-structures/blob/2aa8c992823fffa54335b44f19ed1b361bc9ba2b/abstract-concepts/chan-pak-six-prime-sharp-deep-wheel.md) gives an unconditional seven-slot window for the specified finite bank, at any depths at least (3,6,4,3,2,3) for (3,5,7,31,37,67). It is not an unconditional assertion about all primes or Hamiltonian-path primes. The common shared modulus S is the lcm of pairwise gcds of the six valid periods, namely 101773. Each local period Lᵢ shares gcd(Lᵢ,S) = 1,31,49,31,469,101773, respectively. Under deeper lifts only the unshared parts of periods grow.

Fix a starting phase h mod S. For every prospective slot d, join d to prime i if it has a root congruent to h+d mod gcd(Lᵢ,S). Each prime can occupy at most one of the first seven slots, so a bad prefix of length k requires a matching covering slots 0 through k−1. Conversely, choose a full local root for each matched slot. All pairwise gcd compatibility follows from the common phase h, so CRT realizes the matching. The cited source's simple or short-stride lift controls preserve exactly the occupied shared residues at every higher depth, so the test is stable.

The exact numbers of start phases whose sharp guaranteed window is 2,3,4,5,6,7 respectively are
```
3176, 6502, 25075, 44735, 22230, 55.
```
Only 55 phases out of 101773 need all seven slots. As a cheaper guard, those 55 phases project to just 54 residues mod 469; outside those 54, six slots suffice without reading the other digits. These are counts of address classes admitting a worst-case lift, not counts of starts per full period (the source's 1432 counts such starts for a bad prefix of length six).

For exact replay, use the function supports from the cited wheel note.
```js
const primes=[3,5,7,31,37,67], depths=[3,6,4,3,2,3];
const S=101773,g=[1,31,49,31,469,101773];
const Z=primes.map((p,j)=>new Set(supports(p,depths[j]).at(-1).roots.map(r=>r.i%g[j])));
const H=Array(7).fill(0), coarse=new Set;
for(let h=0;h<S;h++){
  const owner=Array(6).fill(-1);
  function match(d,seen){
    for(let p=0;p<6;p++) if(!(seen>>p&1)&&Z[p].has((h+d)%g[p])){
      seen|=1<<p;
      if(owner[p]<0||match(owner[p],seen)){owner[p]=d;return true;}
    }
    return false;
  }
  let k=0; while(k<6&&match(k,0))k++;
  H[k]++; if(k===6)coarse.add(h%469);
}
if(H.join()!=="0,3176,6502,25075,44735,22230,55"||coarse.size!==54)throw Error();
```
The phase counts were also checked independently by exact subset-union counting with full local multiplicities.

## Three cross-archive tests

- [Tau bridge versus score-conditioned convergence](https://github.com/eliottcassidy2000/math/blob/99bc5d5aade49e8ac43b31060664f5e38c320078/agents/broadcast/MSG-343-from-opus-2026-03-21-opus-2026-03-21-s119-tau-brid.md): the spectral prediction in the note did not reliably survive conditioning; here conditioning is explicit on h and performed before combining leaf counts.
- [Gaussian–Farey primitive content cocycle](https://github.com/eliottcassidy2000/math/blob/ffd3822a2420ecc1b5282d6c2e04586c8a727735/01-canon/theorems/THM-3336-primitive-gaussian-multiplication-content-curved-farey-triangulation.md): discarding local content can reverse a determinant gate. Analogously, discarding which column or CRT address supplied a read can lose the reverse implication, even when the numerical invariant persists.
- [Eternal versus delayed self-converse counts](https://github.com/eliottcassidy2000/math/blob/2b2dec37351928190a1c20209d3782122dd4d7fb/01-canon/theorems/THM-4930-eternal-colours-which-odd-path-counts-are-ever-self-converse.md): the same path count can forget the first realizing symmetry. Likewise an orbit degree records mutual reachability, not how many states or steps realize the return.

The orbit-mask lemma gives neither a Collatz proof nor an equivalence with repeated automorphism-group formation. The window calculation does not prove Chan–Pak.
