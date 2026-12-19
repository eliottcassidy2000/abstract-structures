# Alternative marked returns in a binary Gilbreath wall

This concerns the public synthetic model of an already binary periodic integer bulk, at height 2c, with the odd wall toggling between two distinct values. It makes no assumption about how actual prime gaps cool. A query is a comparison of two wall times; a wrong report is one wrong comparison, not one corrupt wall cell. See the [single return lemma and its linear readout](https://github.com/eliottcassidy2000/math/blob/7397d92fe6156a3d2364e639961e5b356899daa5/research/hadamard-gilbreath-binary-wall-optimal-return-comparisons.md).

## Either of two exact returns costs the full common rank

Let V be the binary state space at width p, U the cyclic shift, and S=1+U. Let K_j=ker[S^(t_j)(S^(L_j)-1)] for two specified trigger/lag pairs. If either kernel contains the other, their union is the larger kernel and the ordinary single-return budget applies. Otherwise put K=K_1 intersect K_2 and r=p-dim K. Deciding whether at least one of the specified whole-bulk returns occurs costs exactly **r** comparisons in the worst case, even with feedback and access to *all* possible wall comparison times.

For the upper bound, stack the two exact comparison banks from the single return lemma. Their combined linear readout has kernel K. Read an independent set of r reports: it reconstructs both full banks without needing comparisons outside those two banks. Equivalently one can reconstruct the quotient using the intersection bank at trigger min(t_1,t_2), lag gcd(L_1,L_2), using the nilpotent/invertible primary split.

For the lower bound, restrict V to any complement to K. The accepted subset has odd size: 2^d1+2^d2-1 with d_j=dim K_j-dim K positive. On that complement every transcript leaf of a deterministic adaptive linear-query tree is an affine subspace; if its depth is less than r, its size is even. The accepted leaves cannot sum to an odd size. The proof works for any two incomparable linear kernels, not just wall return kernels. More generally for several alternatives the intersection rank is sufficient, and also necessary whenever the number of nonempty subfamilies attaining the full intersection is odd (inclusion-exclusion on the quotient). No necessity is claimed from this test if that count is even.

## One wrong report: exact fixed/adaptive gap already at width three

Test (t,L)=(0,3) or (1,1). Write the bulk mask as (a,b,a xor b) + c_0(1,1,1), where c_0 is the nilpotent bit, not the physical height c. The target subset is c_0=0 or (a,b)=(0,0); five of eight masks pass. The ordinary ranks of the two tests are 1 and 2, but allowing either still costs 3.

At width three there are exactly six nonzero wall-comparison forms: a,b,a xor b,c_0,a xor c_0,b xor c_0. In that order, report witnesses (time of first endpoint, lag) are (1,2),(2,1),(1,1),(0,3),(0,1),(0,2). To see completeness, time zero carries c_0 and the next state kills it; the recurrent marked sequence is period three. The three prefix sums at time zero, according to length modulo three, are c_0,a xor c_0,b xor c_0. Later comparisons give only pure recurrent forms. Each form has arbitrarily many distinct endpoint pairs, by increasing lag by multiples of three; shared endpoints are allowed but faults are on comparisons.

A fixed bank that corrects one wrong report needs Hamming distance at least three between masks of different classifications. For every nonzero difference delta some pair with that difference has different classifications: otherwise translation by delta preserves the odd accepted set and pairs it off. Thus a linear fixed bank actually needs distance three between every two masks, and the sphere bound 8(n+1)<=2^n excludes n<=5. The six available nonzero forms give a punctured length-seven binary simplex code with minimum distance three. The fixed minimum is therefore 6.

The adaptive minimum is 5 by the following complete eight-state truth-table recursion. A and B are sets of masks consistent with zero or one error so far, respectively; mask-set bits index a+2b+4c_0. The search divides by a query truth mask Q, advancing each possible transcript and accepting it iff all surviving candidates have the same classification. Its last result rejects budget 4 and accepts budget 5. It allows repeated logical forms, realized as distinct physical pairs as described above.

~~~js
const Qs=[170,204,102,240,90,60], accept=31;
function win(A,B,d){
  const U=A|B;
  if (!(U&accept) || !(U&~accept)) return true;
  if (!d) return false;
  return Qs.some(Q=>win(A&Q,(B&Q)|(A&~Q),d-1)
                 && win(A&~Q,(B&~Q)|(A&Q),d-1));
}
console.log([3,4,5,6].map(d=>win(255,0,d))); // false,false,true,true
~~~

A separate noiseless replay counts accepting masks and both kernel sizes across widths 1 through 9, trigger times 0 through 3 and lags 1 through 8. Across 4,464 unordered tests of return-pair choices and 506,912 state-and-pair checks, 158 pairs had incomparable kernels; all 158 had an odd union in the quotient. No data from prime gaps enter either calculation.

## Three archive transfers

- [March tournament swap involution](https://github.com/eliottcassidy2000/math/blob/58028fa23f45ca4dd4f98784760129c63246e469/01-canon/theorems/THM-014-swap-involution.md): a pair-off removes matched paths but leaves a separate double-blocked correction. Here the analogous unpaired overlap is exact: after quotienting, only one shared state remains, forcing odd count.
- [August bounded-poset upset facets](https://github.com/eliottcassidy2000/math/blob/e83667add17856cc8a5090743bd110a2bc340e14/01-canon/theorems/THM-3129-bounded-poset-upset-facet-irredundancy.md): proving one constraint family irredundant is not the same as requiring all measurements. Here check ranks of the stacked banks separately from odd accept-leaf counts; this explains why the full rank can be necessary even for an OR rather than an AND.
- [November symmetry-core erasure scale](https://github.com/eliottcassidy2000/math/blob/c0d4d649d0308eee7ef57ce0e0cfbab2bbe24672/05-knowledge/results/session287_padic_cores_20261112/README.md): the physical scale and measurement budget are separate. Here distinguish one erroneous *comparison* from one erroneous wall *cell*; one cell participates in multiple comparisons. A next test uses disjoint endpoints to isolate correlated cell faults rather than importing the six-versus-five budget.
