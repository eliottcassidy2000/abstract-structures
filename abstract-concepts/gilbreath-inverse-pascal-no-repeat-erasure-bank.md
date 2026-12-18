# Without pair rereads: the exact inverse-Pascal erasure tax

In the [independently failing repeated-query model](https://github.com/eliottcassidy2000/abstract-structures/blob/04800ac01d822f92301bbbcbcbda9ab022711024/abstract-concepts/gilbreath-inverse-pascal-coordinate-fixed-adaptive-fault-budget.md), one erased report can be handled by rereading it. The [Petersen no-repeat erasure trees](https://github.com/eliottcassidy2000/math/blob/13d9f898a47627867623bdf9f79a7657cfa99e8c/research/riemann-petersen-adaptive-erasure-full-frontier.md) suggest testing the physically distinct version of the named coefficient.

Let S be the support of a target XOR. Within each residue class there are s even target sites (ignore classes with s=0) and m≥s total sites. Query any same-class unordered pair, at most once per branch. Put d=2t+e+1 for t wrong and e known erased reports. The exact fixed cost in each class is

    max(sd/2, sd − s(s−1)/2),

provided m≥d+1. If m<d+1 in a used class recovery is impossible. Add the costs over all used classes.

## Fixed proof

Changing a lone target site alters the desired XOR. Thus each target needs degree ≥d. Each comparison contributes at most two and at most s(s−1)/2 reports can contribute two rather than one. These bounds imply the formula. A site has at most m−1 distinct incident reports, proving impossibility when m≤d.

Conversely a difference supported on an odd number of target sites in some class must cross at least d comparison edges. For d≤s−1 take d matchings from the elementary round-robin 1-factorization of K_s. Each target-odd cut crosses each matching. For d≥s−1 take the clique on S and join every target to each of d−s+1 spare sites. A cut with a targets on its smaller target shore, 1≤a≤s/2, crosses at least a(s−a)+a(d−s+1)=a(d+1−a)≥d. The constructions match the counts.

## One erasure under feedback

Write |S|=2N. If every used class has at least three sites, **exactly N+2 reports** suffice adaptively. Start with a within-class matching on S. Replace an erased pair xy by xz and zy for any third site z in the class. These are unused since all other planned comparisons form a matching disjoint from x,y. If some used class has only two sites, erasing its sole comparison makes even feedback impossible.

For the lower bound, after any transcript of correct replies and flagged erasures, the target must lie in the span over F₂ of the unerased pair masks: otherwise some word in the same affine solution set gives the other target. If exactly N masks are available, the only way to span a target of support size 2N is for all N pairs to be disjoint and match S. Against a tree allegedly of depth N+1, follow a truthful branch. If one of its first N queries first violates being a partial matching on S, answer it honestly then erase the next query. The branch cannot have stopped before that erasure with a correct verdict on every word in the affine set. After erasure there can be only N successful reads, including the offending pair, which cannot form the required matching. Otherwise the first N queries form a matching. Erase the last of them. The single remaining query must be the same missing pair to complete a matching, prohibited. The argument permits arbitrary adaptive branching.

At address 127 on the 128-site Rule 90 block with no residue splitting, these are **128 fixed versus 66 adaptive** for one erasure and no repeated pair. If the low six bits instead name the classes, each used class has only two sites, making one erasure fatal on that block. This says how an address model changes the parity reader, not that the relevant prime-gap coefficient or integer Gilbreath wall has been settled.
