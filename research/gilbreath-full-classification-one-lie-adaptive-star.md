# One wrong report: full adaptive parity classification of an odd set

Let f:{0,1}^n→{0,1}, n≥1, have an odd number of passing inputs. In the adaptive parity decision model with at most one adversarially wrong answer, the **exact worst-case depth is n+2**, allowing rereads. The upper bound actually holds for every Boolean f. This is full classification, not merely detection of a departure from a designated all-on tape.

## The upper bound: spend the lie, then query the sensitive directions

Read the n coordinates, obtaining y, then ask for the parity of the whole input. If the checksum agrees with y, y is the true input: a wrong coordinate or a wrong checksum would cause disagreement. Otherwise the one lie is spent and the true x is either y itself or y+e_i. The first case represents a wrong checksum, and the latter cases a wrong coordinate. Define the set of sensitive directions
`J(y)={i : f(y+e_i) ≠ f(y)}`.
On this promised set of x values,
`f(x)=f(y) XOR ⟨1_J,x+y⟩`.
Thus a **single honest parity** computes the remaining bit. In particular the verifier need never identify the wrong report. This last query can be compiled from the named decision rule and the transcript without trusting that transcript's coordinate values. The checksum only identifies the stage at which the lie is exhausted.

## The lower bound: an odd set forces a mixed last pair

Follow the candidate algorithm on honest answers only. Truncate its tree just before the first query at which the parity rank would reach n, or at an earlier terminal leaf. These stopping fibers partition the cube. An earlier terminal fiber is monochromatic and has even size, so it contains an even number of passing inputs. Each other fiber has size two. Odd total acceptance forces at least one such pair to be mixed.

The two inputs in the mixed pair agree on all prior reports and disagree on the next query. Give the answer corresponding to either of them. Now one candidate has spent the lie and the other has not. With only one more query, the latter can imitate the former, whether or not their truthful answers agree. They require opposite outputs, so two more queries are necessary on this branch. The rank-n query could not occur earlier than query n.

## No rereads: one remaining distinction

For n≥4 the same algorithm takes at most n+3 distinct queries. If the sensitive mask has already been read, replace it by the XOR of two fresh nonzero masks, querying each after the lie is spent. With n unit masks and the total parity already used, at most 2(n+2) choices of the first mask are excluded (previous masks, zero, and their translates by the sensitive mask). Since 2^n>2(n+2), a fresh pair exists. The zero sensitive mask needs no report.

For toll predicates with at least one compulsory bit, this n+3 bound is sharp **for the architecture that starts with all n direct reads and their total parity**. Take an observed y that passes every requirement except one compulsory flag. Its only sensitive neighbor is reached by flipping that flag. All n+1 points on the promised star are possible, so any single last query that separates correctly has exactly that singleton parity mask; it would repeat an earlier query. We do not assert the unrestricted no-reread lower bound n+3.

## Actual Gilbreath plateaus

The [fifteen- and eighteen-flag repair predicates](https://github.com/eliottcassidy2000/abstract-structures/blob/b8e7655880cab493f27b71c7e8b4df85ec455991/research/gilbreath-depth31-forced-toll-noisy-projection.md) have odd passing sets, since every OR block contributes 2^b−1 choices and each compulsory flag contributes one. At 6,532,073 the full adaptive cost is therefore **17** (fixed **20**). Through 6,538,487 it is **20** (fixed **23**), using [the fourteen-toll classification](https://github.com/eliottcassidy2000/math/blob/cdbc691f1bc664379bbfe9f7a2cca0f1d4d87301/research/gilbreath-fourteen-toll-noisy-readout-three-choice-blocks.md). Through the newer endpoint **6,553,903** the [reverse-wall ledger](https://github.com/eliottcassidy2000/math/blob/a52cad3bf788624c0edc6489e779e94a597efd61/research/gilbreath-five-bit-reverse-budgets-six-million-repair-jumps.md) has 24 live flags and four three/two-way groups of sizes 2,3,2,3, giving **26** adaptive versus **29** fixed. These counts never require recovering the raw prime triangle. The [actual-tape hypergraph law](https://github.com/eliottcassidy2000/abstract-structures/blob/e5cee26eef0084c9f682caf5b9ed6b9c28c598dd/abstract-concepts/monotone-hypergraph-adaptive-no-reread-law.md) applies to the cheaper, different question.

## Integer replay

```js
function par(x){let p=0;for(;x;x&=x-1)p^=1;return p}
let tests=0,functions=0;
for(let n=1;n<=4;n++){
 const N=1<<n;
 for(let T=0;T<2**N;T++)if(par(T)){
  functions++; const f=x=>(T>>x)&1;
  for(let x=0;x<N;x++)for(let lie=-1;lie<=n+1;lie++){
   const y=x^(lie>=0&&lie<n?1<<lie:0);
   const mismatch=par(y)!==(par(x)^(lie===n?1:0));
   let mask=0;
   if(mismatch)for(let i=0;i<n;i++)if(f(y^(1<<i))!==f(y))mask|=1<<i;
   if((f(y)^par(mask&(x^y)))!==f(x))throw Error("wrong decision");
   tests++;
  }
 }
}
console.log(functions,tests); // 32906 3676336
```

## Three archive moves

- [Compensated Collatz escape tiles](https://github.com/eliottcassidy2000/math/blob/b9e522a8ae867e5c0abe373d9b6792120d66136a/05-knowledge/results/guarded_ternary_collatz_reciprocity_998001_20261209/ESCAPE.md): adding a legal escape changes the address width but leaves its prescribed phase neutral. Here a wrong checksum adds the star center as a possible input; it must stay in the list even though its difference vector is zero.
- [Cyclic tensor winding](https://github.com/eliottcassidy2000/math/blob/c7a32a6f340c3e7e46d420e9c783ee04b30d242a/05-knowledge/results/littlewood_cyclic_tensor_seam_programmable_winding_torsion_20261212.md): separate fixed frames do not guarantee a common frame. Here the sensitivity mask and the checksum must refer to the same named coordinate basis; re-registering only one changes the answer. This is a finite parity comparison, not a Frobenius gluing theorem.
- [Mixed-precision entropy polygon](https://github.com/eliottcassidy2000/math/blob/239ee95387b41286953a2526352f9e2b8c93d93b/research/ulam-mixed-precision-common-prefix-subgroup-polygon.md): retain a named quotient rather than unrelated reduced marks. At the mixed pair in this proof the quotient is the full prefix row span; its codimension, not the number of reports, is what forces a final fork.
