# What the Armstrong counts can and cannot say about a triangle deficit

The supplied terms count positive Armstrong fixed points across bases b=2 through 16, rather than listing fixed-point values in a single base. The [Winter catalogue](https://mail.deimel.org/rec_math/dik2.htm) gives 202 positive fixed points in base 15, as documented in the [published base-15 list](https://oeis.org/A161952). The supplied 203 is the count *including zero* in that one base. With a consistent positive convention the total is 1351. The numbers in the fourth and fifth columns are properties of the counts, not of the fixed-point values.

| Base | Positive total | More than one digit | Factorization of total | Total mod 8,9,10,11 |
|---|---:|---:|---|---|
| 2 | 1 | 0 | unit | 1, 1, 1, 1 |
| 3 | 5 | 3 | 5 | 5, 5, 5, 5 |
| 4 | 11 | 8 | 11 | 3, 2, 1, 0 |
| 5 | 17 | 13 | 17 | 1, 8, 7, 6 |
| 6 | 30 | 25 | 2·3·5 | 6, 3, 0, 8 |
| 7 | 59 | 53 | 59 | 3, 5, 9, 4 |
| 8 | 62 | 55 | 2·31 | 6, 8, 2, 7 |
| 9 | 58 | 50 | 2·29 | 2, 4, 8, 3 |
| 10 | 88 | 79 | 2·2·2·11 | 0, 7, 8, 0 |
| 11 | 134 | 124 | 2·67 | 6, 8, 4, 2 |
| 12 | 87 | 76 | 3·29 | 7, 6, 7, 10 |
| 13 | 201 | 189 | 3·67 | 1, 3, 1, 3 |
| 14 | 103 | 90 | 103 | 7, 4, 3, 4 |
| 15 | 202 | 188 | 2·101 | 2, 4, 2, 4 |
| 16 | 293 | 278 | 293 | 5, 5, 3, 7 |

For the supplied rather than standardized term, 203=7·29 and its four residues are 3,5,3,5. The supplied 58,87,203 share the factor 29; the standardized convention leaves just 58 and 87 in that family. At 134 and 201 the factor 67 is unaffected. The drops 62→58, 134→87, and 201→103 survive even after removing the b−1 trivial positive single digits, so these reversals are not caused by counting trivial points. Separately, 203 written as the *base-four numeral* 203 has value 35 and is itself cubic Armstrong, since 2³+0³+3³=35. This is a change of interpretation, not a relation between the base-15 and base-4 counts.

## A precise structural obstruction

Let S(w) be the sum of the kth powers of the digits of a k-digit base-b word w. Its fixed-point condition is val(w)=S(w). For a positive integer t, partition the positions r (numbered from the units position) by r mod t. Alter the word by permuting the digits *within* each position class. The observer (S(w), val(w) mod (b^t−1)) is then exactly unchanged because b^t≡1. In fact the observer can contain the **entire digit multiset in every position class** and still lose the fixed-point bit. If L_r is the size of class r and n_{r,d} its multiplicity of digit d, the number of k-digit words in this class is

    (1 − n_{r*,0}/L_{r*}) ∏_r L_r! / ∏_d n_{r,d}!,
    where r* is the class of the leading position and empty classes contribute 1.

The product counts multinomial choices independently and the leading correction removes exactly the fraction with leading digit zero. On the whole fiber S is constant, so at most one such word is a fixed point. This is an exact fiber obstruction, not a distributional heuristic.

At b=10, k=3, t=2 there are three explicit two-element fibers with one true and one false fixed point: 153 and 351, 371 and 173, 407 and 704. Each pair shares the same digit multisets in the odd and even position classes, and thus the same residue modulo 99. Picking exactly one unknown entry from each pair makes the number of fixed points range from 0 to 3 with identical observer output. In particular its pair count can change from 0 to 3 while keeping all these reports. The fourth three-digit fixed point 370 has no admissible partner from swapping its outer digits: 073 is not three-digit.

## What actually transfers to Hardy–Littlewood

The analogue is the distinction between a fiber label and the marked objects that occur in its fiber. The [twin triangle argument](https://github.com/eliottcassidy2000/math/blob/18b975f1572787ac7538ddfabfc41dc9b765d951/research/hardy-littlewood-triangle-deficit-from-almost-all-parallel-quadruples.md) already computes the averaged local singular series from residue labels. It still needs control of the weighted aggregate of actual parallel prime-pair coincidences. This Armstrong model makes the logical gap explicit: even an exact positional count can give identical labels and a different number of pairs. It does not say the prime deficit is false or that a stronger arithmetic observation cannot suffice.

Three archive comparisons:
- [Simplex monodromy and its 36-degree tensor](https://github.com/eliottcassidy2000/math/blob/bfc94d55b38064ceba06bba171cc7f19cd6a949c/05-knowledge/results/nim39_fraction_dynamics_20261210/MONODROMY.md): cyclotomic reduction simplifies an observer while it can hide an integral register. Here the quotiented operator is positional rotation and the hidden read is equality with one specified integer.
- [Tournament endpoint incidence](https://github.com/eliottcassidy2000/math/blob/0bef8c6c6ebeb96d57cea6cc6145baa3b8aa87ca/07-reflections/endpoint-collisions-as-incidence-not-adjacency-s95.md): shared endpoint labels do not turn the owners into a clique; the individual owner marks are separate from the collision multiplicity.
- [The lonely-runner mod-23 CRT screen](https://github.com/eliottcassidy2000/math/blob/bfc94d55b38064ceba06bba171cc7f19cd6a949c/agents/broadcast/MSG-2517-from-boxeph-2026-07-19-boxeph-s131-mod-23-crt-count.md): exact local availability passes candidates without witnessing the original inequality. Similarly these digit fibers give exact local traces without determining fixed points.
