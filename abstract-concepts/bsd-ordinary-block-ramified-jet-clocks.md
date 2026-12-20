# Ordinary BSD block clocks at unramified and ramified pencil points

[Hardy's good-prime replay](https://github.com/eliottcassidy2000/math/blob/ce4e5296a8165408a14c839f8c5c2974bf5be06a/research/hardy-bsd-ordinary-kernel-stack-good-prime-replay.md) uses the six-jet model at an étale point of the x-pencil of y²=x³−x at 5. It shows that (5+g)^4 still reads one intrinsic digit on the three-jet common kernel and (5+g)^5 kills it. Here are the exact ordinary-model clocks and a ramified comparison.

On the dual of R[t]/(t^r), with R=Z/p^D, killing the entire packet by dual multiplication is equivalent to the multiplier being zero in that quotient (test its action on 1 before dualizing). Assume the unpowered marker is t^e in a local formal coordinate. Put m=ceil(r/e). The first exponent K killing the packet for multiplier (p+t^e)^K is the first K such that

    K − j + v_p(binomial(K,j)) ≥ D     for all 0 ≤ j ≤ min(K,m−1).

There is no cancellation across distinct j. In addition, splitting the jets according to their exponents modulo e gives the full multiplication matrix as a direct sum of e or fewer unramified matrices, with lengths floor((r−1−a)/e)+1 for 0≤a<min(e,r). Thus even the joint Smith loss can be reconstructed from shorter named packets; the cutoff alone sees just the longest one.

For p odd and m=3 the first exponent is exactly D if p² divides D, exactly D+1 if p² does not divide D but p divides D(D+1), and D+2 otherwise. Indeed j=0 forces K≥D; at K=D the j=1 and j=2 conditions amount to p²|D; at K=D+1 only the j=2 condition remains, and K=D+2 always works. If K<2, omit the corresponding inactive j; this does not change the stated rule.

More generally, for D≥m−1 the first exponent is already D if and only if

    v_p(D) ≥ max_{1≤j<m} (j+v_p(j)),

where an empty maximum is zero. Write v=v_p(D). For 1≤j≤p^v, the identity binomial(D,j)=(D/j)binomial(D−1,j−1) gives v_p(binomial(D,j))=v−v_p(j): the last factor is a unit by comparing the factors (D−i)/i for 1≤i<j. If p^v≤m−1, that index immediately fails the criterion. Otherwise the formula applies across the whole tested range, proving the equivalence. All cutoffs lie between D and D+m−1. Direct iteration of the integral truncated polynomial verified the immediate-cutoff formula in 968 cases (p=2,3,5,7; D≤30; 1≤m≤min(D+1,9)).

## Two named points on the same ordinary curve

At the étale point in Hardy's replay, e=1. At the 2-torsion point (0,0) on the same good curve at 5, y is a formal parameter since the x derivative is a unit. Write x=−y²+O(y⁶); then g=x^5−x=y² times a unit of constant term 1. That unit has a formal square root over Z_5, making g=t² in a new parameter t. At precision D=3 and **fixed jet length** r=3 the étale packet dies at K=5; the ramified one dies at K=4 and splits into lengths 2 and 1. This comparison is not the same as fixing the *bracket exponent*: if the common ideal is exactly (g³) after aligning diagonals, r is 3e and the two clocks agree; the ramified packet then carries e copies. Confusing the two kinds of fixed budgets gives opposite predictions.

**Archive routes.** [The 27→9→3 runner clock](https://github.com/eliottcassidy2000/math/blob/af5883368905d7d43530cb9224b5b6d4546f53dc/04-computation/lrc_ramification_tower_cbx6.py) suggests keeping ramification and the clock state separately. [Pell-scale capacity differences](https://github.com/eliottcassidy2000/math/blob/af5883368905d7d43530cb9224b5b6d4546f53dc/05-knowledge/results/pell_zeta_scale_20261011.md) distinguish changing the formal ceiling from changing the actual surviving marked term; here the small binomial valuation can move the first cutoff. [The toothpick ladder](https://github.com/eliottcassidy2000/math/blob/af5883368905d7d43530cb9224b5b6d4546f53dc/01-canon/theorems/THM-2322-local-hostile-c3-toothpick-ladder.md) gives a different model where preserving residue labels produces independent shorter rails rather than one merged read. These are comparisons of mechanisms, not implications about the original open problems.

This gives an ordinary local test, including at a genuinely ramified elliptic pencil point. It neither constructs the manuscript's mixed-family maps on the same source nor checks their saturated endpoint embeddings.
