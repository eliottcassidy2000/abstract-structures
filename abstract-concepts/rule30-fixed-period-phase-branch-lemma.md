# Rule 30: only an odd zero-set distinguishes complementary phases in the next solvability test

Use the cyclic convention of [the dyadic-promotion zero-run ledger](https://github.com/eliottcassidy2000/math/commit/8df13e75ccc06c8e94d2264b01961693aacc43e6). For consecutive period-P histories a,b, write Dc(t)=c(t+1) XOR c(t)=a(t) OR b(t). A same-period next column c exists exactly when the forcing has even weight, and the two choices are c and its complement. The following step has same-period forcing b OR c. Its parity for the two complementary choices differs by

    parity(b OR c) XOR parity(b OR not c) = |{t:b(t)=0}| mod 2.

Pointwise, when b=1 both forcing bits equal 1 and cancel; when b=0 the bits are opposite. Thus an odd zero count at b means exactly one phase of c avoids the next doubling. An even zero count means both or neither do, decided by one aggregate XOR. For even P this hinge is equivalently the weight parity of b. This identity needs no period-promotion assumption.

There is also an exact condition for whichever surviving phase permits a return all the way to period two. For even P, the following column can be alternating iff its forcing row b OR c is identically 1, or equivalently c is constantly 1 on the zero set of b. With b not identically 1, at most one phase has this property. Between consecutive cyclic zeros of b the condition on c is that the XOR of a at the starting zero and the length parity of the intervening run of ones vanish, since the forcing Dc is 1 throughout the interior run. Thus this return branch is found by the same zero-run test on any current b, not only the originally promoted complementary history. If b is identically 1, both choices of c meet the alternating-return condition.

This does not prohibit higher period or establish an infinite-front classification. It gives exact immediate phase pruning, expressed in terms of a local XOR and the current zero-set mark.
