# Equal tags: the toric cone needs 4 or 13 minimal relations

This is the further binary-leading-term refinement of [the equal-tag normal cone](https://github.com/eliottcassidy2000/absolute-shtuka/blob/61a14f70fb0acc47b69950b2777ff3402b864e6c/sources/witt-conic-equal-tag-normal-cone-nine-generators.md) in the [independent-tag toric model](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/witt-marked-conic-normal-toric-associated-graded.md). Fix r>=2 distinct marked points, all with equal tags. Choose binary coordinates where all marked linear factors lead with A. The toric algebra has **seven generators and four minimal relations** for r even, and **nine generators and thirteen minimal relations** for r odd (r>=3). This concerns the refinement, not the presentation of the original equal-tag ring.

## Tokens and relations

Write A,B for free binary tokens and T for the packet of r marked factors; its leading binary monomial is A^r and its common tag is one. Boundary products must have even total binary degree. There are also three degree-two conic generators q_0,q_1,q_2, each with conic order one and its indicated common tag. Plain monomials in A,B of even degree are shorthand for boundary products.

* If r is even, the boundary generators are A², AB, B² and T. Its one relation is the binary pairing switch. Add q_1²=q_0q_2 and the two transfers
     
      T q_j = A^r q_(j+1),  j=0,1.

* If r is odd, all A,B,T tokens have odd weighted binary degree. The six boundary generators are their unordered pairs. The six quadratic switches of the second Veronese are its minimal relations. Add q_1²=q_0q_2 and the six transfers

      (AT) q_j = A^(r+1) q_(j+1),
      (BT) q_j = A^r B q_(j+1),
      (T²) q_j = (AT) A^(r−1) q_(j+1),  j=0,1.

All equalities are of refined semigroup values, including the leading A-exponent and conic order, not polynomial equalities before taking the associated graded.

## Why these generate and are minimal

For a fixed refined value let j be its conic order and h its common tag. A monomial representation chooses s boundary T tokens. If s exceeds max(0,h−2j), some conic token has tag 0 or 1. For even r transfer one boundary T directly; for odd r it was paired with A, B, or T, so use the corresponding transfer. This decreases s. Once s is minimum all remaining token inventories are fixed. Pairing switches connect the boundary choices and the standard q switch connects all distributions of the conic tags. This gives a connected fiber in every grading.

Minimality can be read in those same fibers. At conic order zero the boundary relations are the standard minimal pairing relations; at plane degree four and conic order two the q switch is the only relation at tag two and binary exponent zero. At conic order one each AT or BT transfer occurs at plane degree (r+1)/2+2, the first degree allowing its respective tagged boundary pair. Its two forms with differing boundary T-count cannot be joined by a smaller transfer, and its value is distinct from the other transfers at that plane degree. The T² transfers occur at plane degree r+2. In a representation with two boundary T tokens at that degree there are no leftover A or B tokens in the boundary. Thus no AT or BT transfer, even after multiplying by other generators and applying pairing switches, can move off that representation. The two T² transfers are needed in their respective common tags two and three. This also proves the two direct T transfers in the even case are minimal at their distinct tags. The counts are therefore 1+1+2 and 6+1+6.

This exact parity difference is for one specific toric presentation. It neither counts relations in the original Lean source nor transfers a budget between arithmetic charts.
