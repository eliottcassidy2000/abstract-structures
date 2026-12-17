# A second depth-31 jump, and two different noisy read budgets

**Finite prime-prefix result.** At prime **6,536,003**, the minimum fixed five-bit toll repair bank jumps from **11 to 14**, and there are exactly **12** optimal banks. I independently ran the pinned binary-tail checker at this endpoint; see below. This is not a bound on the infinite wall.

## Three more mandatory reads on the same row

Use zero-based (depth,column) and the five compulsory sites P from the [five-million certificate](https://github.com/eliottcassidy2000/math/blob/75de9cb35e02255a76257af47e48761fa2683f4f/research/gilbreath-five-bit-six-reads-through-five-million.md). Keep the earlier independent choices
- A = {(3,152064),(4,152065)};
- B = {(7,209984),(8,209983),(11,209984)};
- C = {(1,218231),(0,218232)}.

The [eleven-read classification](https://github.com/eliottcassidy2000/math/blob/d9e8da3f2784af66443dc67339eb8279aeb71e08/research/gilbreath-five-bit-eleven-read-jump-at-6532073.md) makes D = {(31,224639),(31,224640),(31,224642)} compulsory. With each of the twelve A×B×C choices, the first subsequent failure is 6,536,003. The checker returns score 2 and only one unpaid toll, (31,224638)=32. After restoring it, the first failure is still 6,536,003 with only (31,224643)=33 unpaid; after restoring that, the same endpoint has only (31,224644)=33 unpaid. All 36 failure runs gave the corresponding singleton. Each singleton is mandatory in **every** certifying bank: any bank avoiding it can be enlarged by the displayed repaired sites but still leaves the same specific path with score two. The enlarged bank remains invalid, so the original is invalid by monotonicity. The earlier P, A, B, C, D requirements remain in force. Restoring the three new sites gives exactly twelve candidates of size fourteen; all twelve certified at the endpoint.

Every compulsory toll on this stretch is between 32 and 63; one high bit is enough at each. The untouched middle cell (31,224641) has true height 31, so its five bits already pay the entire toll. A direct small-fold reconstruction gave heights (32,32,32,31,32,33,33) on columns 224638–224644. Thus the contiguous run of chart addresses is not a contiguous run of missing flags. There is no claim here beyond 6,536,003.

## Reading the actual tape is cheaper than accepting every valid repair

Extend [Weil's actual-tape model](https://github.com/eliottcassidy2000/math/blob/f90ce1b946d75d4cef34d0bc7eae1f2c9484e7f2/research/weil-gilbreath-six-toll-bank-binary-read-fault-budgets.md) and [Hardy's full-classification model](https://github.com/eliottcassidy2000/math/blob/7cfd1f52cfea8e45a2a792be1a08bad236a144df/research/hardy-gilbreath-six-toll-full-classification-fault-budget.md) to **any disjoint collection of positive OR clauses** and fixed singleton flags. These are fault budgets for queries about the named extra flags on the trusted tape, not for computing the true row or the directional ascent budget.

Write k for the number of compulsory flags plus the number of alternative clauses; write n for the total number of flags that still occur in the predicate, omitting absorbed clauses. For a single wrong reply:

| Prefix bank minimum | k | n | Actual all-on vs failure: arbitrary / two-local | All valid vs invalid: arbitrary / two-local |
|---:|---:|---:|---:|---:|
| 9, just before 6,532,073 | 9 | 15 | 13 / 15 | 20 / 24 |
| 11, at 6,532,073 | 11 | 15 | 15 / 18 | 20 / 24 |
| 14, at 6,536,003 | 14 | 18 | 19 / 23 | 23 / 29 |

The first jump is invisible to full classification. Three physical flags become compulsory, but their set contains a representative of the former three-way clause, so two former alternatives disappear from the live universe while two new flags enter. The **number of valid assignments** actually falls from 441 to 63, despite the unchanged dimension fifteen. At the second jump the number of valid assignments is again 63, now in dimension eighteen.

**Proof.** In the actual-tape model identify all differences within each clause. The resulting k-dimensional subspace has every nonzero difference bad. Conversely keep one representative per clause plus all singleton flags; any bad assignment changes that projection. Thus the sharp cost is the shortest binary linear code of dimension k at distance three. In the full model the number of valid assignments is the odd product of (2^b−1) over clause sizes b. A nonzero translation consists of disjoint pairs and so cannot preserve an odd set. Consequently every nonzero difference on the n live flags crosses the decision boundary somewhere. In a fixed linear bank the output difference is independent of the base input, so the sharp cost is that of a dimension-n code. The same odd-set argument shows n clean queries are needed even with feedback: otherwise every accepting leaf has even cardinality. Reading the n inputs attains this.

For dimension m, the one-error cost is m+r, where r is least with 2^r≥m+r+1. The sphere bound gives necessity and a parity-check matrix with distinct nonzero columns gives sufficiency. An additional known erasure increases this exact arbitrary-XOR cost by one: puncture for the lower bound and extend by total parity for the upper bound.

For two-local queries contract each clause in the first lower bound, or take all live flags in the second. Each query becomes an edge, with singleton queries joined to a known zero vertex. A response difference counts edges in a cut, so distance three requires at least ceil(3(m+1)/2) edges. On an even cycle add the antipodal matching. On an odd cycle delete one vertex from the cyclic order, add the antipodal matching among the remaining even set, and add one noncycle edge at the deleted vertex. A two-edge cycle cut is a proper interval, which the matching crosses unless it isolates the deleted vertex (or its complement); the added edge handles that case. All other cuts already have at least four cycle edges. These attain the bound with no repeated query.

For comparison with [Ramanujan's three-local bank](https://github.com/eliottcassidy2000/math/blob/ab77b2c8aace02b8bf5632a4c65ad8c3627ed436/research/ramanujan-gilbreath-three-local-systematic-toll-budgets.md), insisting on these m direct reads and at most one error plus one erasure costs exactly 2m three-local queries here. Each input needs at least three parity incidences by the one-bit test, so at least m parity queries. The m cyclic triples suffice: the incidence columns have odd weight three and are distinct, so input weights 1, 2 and 3 produce at least 3, 2 and 1 parity hits, respectively. This is systematic only. The [raw dyadic edge](https://github.com/eliottcassidy2000/math/blob/29f79802977b6e6e78b3c4ee343768850236190d/research/gilbreath-dyadic-edge-noisy-parity-codes.md) has its own fifteen-bit obstruction even before selecting these named tolls.

## Exact replay

Compile [the pinned C checker](https://github.com/eliottcassidy2000/math/blob/40b3e212813d0974d1926a563197d4934d07600a/research/code/gilbreath-five-bit-binary-tail.c) to `./toll`. Run:

```python
from itertools import product, chain
from subprocess import check_output
P = [(3,77276),(3,77275),(3,96682),(3,96683),(1,112703)]
A = [(3,152064),(4,152065)]
B = [(7,209984),(8,209983),(11,209984)]
C = [(1,218231),(0,218232)]
D = [(31,224639),(31,224640),(31,224642)]
H = [(31,224638,32),(31,224643,33),(31,224644,33)]
def run(bound, bank):
    return check_output(['./toll', str(bound), *map(str,chain.from_iterable(bank))],
                        text=True).splitlines()
for a,b,c in product(A,B,C):
    bank = P+[a,b,c]+D
    for r,j,h in H:
        out = run(7000000, bank)
        assert out == ['FAIL 6536003 447051 2 224578 130 13 1', f'MISSING {r} {j} {h}']
        bank.append((r,j))
    assert run(6536003, bank) == ['CERT 6536003 6536003 130 12 446897']
```

## Three fresh atlas comparisons

- [Petersen's six direct and three return contacts](https://github.com/eliottcassidy2000/math/blob/31b2eb1caf1e510da80d2477b06b557cd2888118/05-knowledge/results/petersen_frieze_345_20261206/README.md): suppressing vertices preserves the 3×3 incidence square but loses which three meetings took a return. Likewise, same output row does not preserve which alternative toll supplied a certificate.
- [Elliptic powered spectra](https://github.com/eliottcassidy2000/math/blob/6481d640689569016526169fd4a3ba8917cdc72b/05-knowledge/results/hardy_elliptic_frobenius_full_power_degree_classification_20261212.md): opposite exceptional traces in characteristic three agree on a genuine union of two divisibility classes. The shared move is to keep the disjunction rather than demand a common witness. The arithmetic spectrum condition does not yield a prime-tail bound.
- [Hall gain alphabets](https://github.com/eliottcassidy2000/math/blob/e1c22fd6c290eaecf8f6e4d1d3c385a7c96e92e9/research/erdos600_hall_gain_alphabets_factorial_menu_lower_bound_20261214.md): one gain-only graph can have factorially many optimal menus when row scales change; a probe budget for one fixed menu is not a budget for evaluating every menu. Here the exact loss is the difference between n and k.
