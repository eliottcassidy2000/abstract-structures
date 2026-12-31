# The exact universal root-cylinder injectivity fence is three spare ticks

For a chronological odd-inverse word (k_1,…,k_n) with each k_i≥1, put E=Σk_i and A=Σ 3^(j−1)2^(k_(j+1)+…+k_n). The root condition is 2^E y≡A mod3^n, and the physical endpoint on sufficiently large positive odd roots is (2^E y−A)/3^n. The [clock-excess interval](https://github.com/eliottcassidy2000/each-problem/commit/86e2cd0132e3fba2a72f0907680736d6cbaa9192) gives injectivity for E−n≤2. In fact it holds for E−n=3 at every length, and fails for E−n=4. This is not a descent theorem.

## The cancellation behind the third spare tick

The one-letter case is immediate. Write l=n−1, B=3^l−2^l, h(i)=2^(l−i+1)3^(i−1), and f(i)=h(i)−2^l, for 1≤i≤l. In an l-letter prefix with p spare clock units at ordered positions t_1≤…≤t_p, allowing repeats, the offset is

    B + Σ_(j=1)^p 2^(p−j) f(t_j).

Indeed the term at an original summand position i acquires 2^k−1 when k spare positions lie strictly after i. Resolve this into powers 2^(p−j) over those positions and sum the geometric prefix, yielding f. The values h increase by a factor 3/2 per position and their 2-adic valuations decrease by one.

At total excess three, aliased distinct words cannot end in the same exponent: the [shared-suffix interval test](https://github.com/eliottcassidy2000/each-problem/commit/86e2cd0132e3fba2a72f0907680736d6cbaa9192) would require 2³−1>9. If both final exponents are ≥2, both offsets lie between 3^l+4B and 3^l+16B. Their difference is a multiple of 4·3^n but has absolute value ≤12B<4·3^n. So the final exponents are 1 and b∈{2,3,4}.

Let X=B+4f(u)+2f(v)+f(w) be the prefix offset before exponent 1, with u≤v≤w. Let Y be the other prefix offset, with 4−b spare units. An alias needs 2^(b−1)Y−X=±3^n: the difference of the full offsets is twice this expression, is 2 mod4, and has absolute value less than (14/3)3^n by the interval bound.

* **b=3.** Here Y=B+f(t). The minus sign is impossible, since 4Y−X≥3B−7f(l)>−3^n. With the plus sign, cancel the common tails to obtain 4h(t)=4h(u)+2h(v)+h(w). The last term is the unique term of smallest binary valuation on the right, so w=t−2. But then the right side is at most 7h(t−2)=(28/9)h(t)<4h(t).
* **b=4.** Here Y=B and 8Y−X>0. Cancellation gives 4h(u)+2h(v)+h(w)=4·3^l. Binary valuation forces w=l−1. The left side is then at most 7h(l−1)<4·3^l. An index l−1 below 1 is itself impossible.
* **b=2.** Here Y=B+2f(t)+f(s), t≤s. Cancellation gives
  4h(t)+2h(s)−4h(u)−2h(v)−h(w) ∈ {2·3^l,−4·3^l}.
  For the positive sign binary valuation forces w=l since all other terms are divisible by four. Thus 4h(t)+2h(s)−4h(l)=4h(u)+2h(v)>0. This requires t≥l−1: t≤l−2 gives at most (16/9+2)h(l) before subtracting 4h(l). If t=s=l−1 the left is zero. If t=l−1,s=l the left is h(l−1); valuation forces v=l, making the right already bigger. If t=s=l the left is 2h(l); valuation likewise forces v=l and the additional positive term is impossible. For the negative sign, 4h(u)+2h(v)+h(w)>6h(l). If u≤l−1 it is at most (17/3)h(l), so u=v=w=l. This would give 4h(t)+2h(s)=h(l), impossible modulo four.

All cases contradict an alias.

## Sharp obstruction at the next tick

At length 3 and clock 7 the words (1,4,2) and (3,3,1) have offsets 85 and 31, differing by 2·27. Their common positive odd root cylinder is y≡11 mod54. At y=11 the literal histories are (11,7,37,49) and (11,29,77,51). The two continuations are physically different even though the whole ternary root cylinder agrees. A finite composition replay also found no excess-three collision among 230,299 words of lengths 2–47, but the proof is not a finite cutoff.

Comparisons: [precise Smith precision after matching all face reads](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd), [zero-loss arc-flip equality](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95), and [Jacobsthal path/cycle recurrences](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13). Here it is the interaction of geometric growth 3/2 and the smallest binary valuation—not either clock alone—that decides the exact fence.
