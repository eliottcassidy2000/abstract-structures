# The exact extremal words behind fault-tolerant Pascal reads

Start with the [weighted guard recursion](https://github.com/eliottcassidy2000/math/commit/0dd9bf658031e980f61d355836d07be76bdd2e16). It optimizes the reads; this note describes the competing words at the ultimate limit (all other coordinates available once).

Let C(P,H) be the binary evaluation code of the first H Newton columns on P=2^m points, 1<=H<=P. Fix f(0)=1. Let d(P,H) be minimum Hamming weight and A(P,H) the number of anchored words of that weight. Then
`d(P,H)=2^(m−max_(j<H) popcount(j))`.
In particular the maximum all-sites guarantee against wrong zero reads is d−2, when d>=2; if d=1 then even the zero-error guard is impossible without a second physical read at the pinned coordinate. The all-sites competing word has d−1 ones outside the pin.

**Exact enumeration and reconstruction.** At P=1, d=A=1. For q=P/2:
- If H<=q, both halves are the same anchored word. Thus d=2d(q,H), A=A(q,H).
- If H>q, let r=H−q and d'=d(q,r). The halves are (u,u+v), with u free except for u(0)=1, and v in C(q,r). The branch v=0 gives a unique weight-two word (u is the impulse at 0). In the branch v(0)=1, the minimum weight is d', and there are 2^(d'−1) choices of u per anchored minimum v: u must vanish off its support, the pinned coordinate is 1, and all other coordinates on the support are free. If v is nonzero but v(0)=0, then it contributes positive weight on its support and both halves must be 1 at coordinate zero; weight is strictly greater than two. Hence d=min(2,d') and
`A = [d=2] + [d=d'] 2^(d'−1) A(q,r)`.
Taking the corresponding branches gives every minimum word, not just their count. The popcount formula follows from the same minimum recursion, since a top digit adds one to the degree of an included monomial. Translation by XOR preserves the code (it only introduces submonomials of permitted monomials), so an arbitrary anchored site has the same physical count.

Example on P=8: H=3 gives d=4 and A=3, tolerating at most two wrong zeros; H=5 gives d=2 and A=1, tolerating at most zero. The unique worst word for H=5 is supported on {0,4}; at H=8 the only minimum anchored word is the literal impulse {0}. In contrast to just quoting the ordinary minimum distance, the anchored recursion exhibits exactly which patterns spend the ultimate protection.

This is a parity-channel statement, not a claim that the extremal competing words have an integer-height lift from primes. Compare the [independence of rank and numeric window](../cross-fold-seams/gilbreath-punctured-band-two-ledgers.md). The distance formula is consistent with the general minimum-distance theory of [decreasing monomial codes](https://arxiv.org/abs/1601.06215); the proof above uses only the one-branch Pascal split and retains the literal pin.
