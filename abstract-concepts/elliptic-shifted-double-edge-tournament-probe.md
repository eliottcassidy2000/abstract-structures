# A two-edge tournament probe sees two elliptic traces that a one-edge probe loses

The [single-edge Frobenius trace dictionary](https://github.com/eliottcassidy2000/abstract-structures/blob/434801bf70a9aa40e0aed7bdf0892080f7afba65/abstract-concepts/elliptic-frobenius-tournament-edge-flip.md) records only one quadratic-character sum. Joining two of those probes on the **same named field coordinate** instead gives a genus-two trace which, in an odd cubic family, is exactly the sum of two elliptic traces.

Let q be odd, let f(t)=t³+at define a nonsingular curve, and take a nonzero step h such that f(x)f(x+h) is squarefree. In one tournament on q+4 vertices, put the field elements in any base tournament and add two disjoint pairs of anchors. Use f(x) to choose the first pair's incidence at x, as in the one-edge dictionary, and f(x+h) for the second. Fix all cross-pair edges arbitrarily. For ε,δ∈{+,−}, let N_{εδ} count named x such that both anchor triangles through x are cyclic at the specified orientations (+ is the forward anchor edge). Then

    D = N_{++}−N_{+−}−N_{−+}+N_{−−}
      = Σ_x χ(f(x))χ(f(x+h)).

The sign of a cyclic read difference is −χ for each pair, so their product gives the displayed sign. Root fibers contribute zero. This is the shared-address statistic, not the product of total numbers of cyclic triangles in the two probes.

## Why it splits

Put b=h/2 and t=x+b. By oddness, f(t−b)f(t+b)=G(t²), where

    G(u)=u(u+3b²+a)²−(3bu+b³+ab)².

The squarefree assumption makes G squarefree with G(0)≠0. The genus-two curve y²=G(t²) and the quartic model E₂:y²=uG(u) each have two rational points at infinity since both polynomials are monic and even-degree. The cubic model E₁:y²=G(u) has one. Counting t by the number 1+χ(u) of square roots of u gives

    D = Σ_u χ(G(u)) + Σ_u χ(uG(u)),
    a_q(C) = −1−D = a_q(E₁)+a_q(E₂).

These identities use an exact same-carrier join, as in the [observation/gluing atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md); sharing only the two marginal trace outputs erases the join.

## A seven-element check

Use q=7, h=1 and a=1 or 2. Both base curves have trace zero, as do their individual shifted probes. For a=1 the four paired counts in the order ++,+−,−+,−− are (0,2,3,0), yielding D=−5 and split traces (4,0). For a=2 they are (2,1,0,2), yielding D=3 and split traces (−2,−2). The base curves are even isomorphic over F₇: this distinction is carried by the **marked shift**, not an unmarked curve invariant. These counts do not give Mordell–Weil rank, do not verify the BSD preprint, and do not require any global reconstruction claim.
