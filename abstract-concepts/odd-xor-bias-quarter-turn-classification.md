# Odd guarded XOR: the exact bias classification for the closest split

Start with the [Gaussian-angle resonance card](./gaussian-angle-resonance-in-guarded-xor.md), Weil's [even/fair balance theorem](https://github.com/eliottcassidy2000/math/commit/4f5c28076c4edc59a6a5e5eadf38eae742615122) and [23-mark counterexample](https://github.com/eliottcassidy2000/math/commit/061562a7547d28df64212fae206ac2435243b11e), and the [fixed-short ledger](../concepts/fixed-fiber-ledger/README.md). The new register is the angle modulo a quarter-turn. It classifies **all** biases for the closest odd split, without assuming the best imbalance stays bounded.

## The statement

Let N be odd, p the common bias, q=1−p, A=q²+p² and θ=arctan(p/q). By complementing all bits, take 0<θ≤π/4. A split has positive odd imbalance d=|n−t|. Let R_N^* be the minimum optimal offline rejection probability among all splits. Write α=2θ/π∈(0,1/2].

- If α is irrational or has **odd** denominator in lowest terms, then R_N^*/A^(N/2)→1 along odd N.
- If α=a/b in lowest terms with **even** b, the limit is cos(π/(2b))+sin(π/(2b)).
- The closest odd split is optimal at **every** odd size exactly at θ=π/(4k), k≥1 (and its reflected angles, before complementing). At every other bias, a fixed odd imbalance beats it for **all sufficiently large** odd sizes.
- In particular every rational biased p≠1/2 eventually defeats the closest split. The irrational biases at θ=π/8, π/12, π/16, … still favor it at all odd sizes.

The rule underlying each split is still fair for every common bias; optimizing the split is a separate design question where a specified bias can be used. This is a reject/return-apex calculation, not the original online AMM deadline.

## The uniform lower bound

Use the [optimal shell pairing](https://github.com/eliottcassidy2000/math/commit/7ac376e08e3142e6c5c00a704add2242834fc1da). Write N=2m+d and P(z)=(q²−p²z²)^m(q+pz)^d; exchanging the banks changes z to −z and leaves its coefficient ℓ¹ norm unchanged. Split the norm into the even and odd degrees. At z=i the two channels are real and imaginary respectively, and P(i)=A^m(q+ip)^d. Applying triangle inequality **separately** to the channels gives, for every N and even when d grows with N,

    R_(N,d)/A^(N/2) ≥ f(dθ),  f(x)=|cos x|+|sin x|.

For fixed d this lower bound is asymptotically tight by the [Gaussian prefactor law](https://github.com/eliottcassidy2000/math/commit/9319db829492a728e28326cc1bb4b709a951e7fe). Equivalently, normalize each channel by A^m and absorb the alternating signs: the base coefficients form a Bin(m,p²/A) law, and each channel is a fixed finite signed convolution of that law. A fixed shift changes the binomial law by O_p(m^(−1/2)) in ℓ¹, so each channel converges to the absolute value of its signed mass. The uniform lower bound and the fixed-d upper limits therefore agree at inf_{d odd} f(dθ); no claim that actual minimizing d remains bounded is needed.

## The circle arithmetic and finite exact classification

The function f grows strictly with distance to a multiple of π/2 up to π/4. If α is irrational, odd multiples are dense mod 1; if α=a/b with odd b, take odd d=b to hit the integer orbit. For b even, a is odd and the odd multiples give exactly the odd residues modulo b, so the nearest possible residue is distance 1/b. The nearest split d=1 has exact rejection A^((N−1)/2) at every odd N (the even and odd coefficients of its linear factor never mix), i.e. normalized rejection f(θ). It meets the uniform lower bound for every N exactly when a=1 and b even; at all other angles some fixed odd d has a strictly smaller limiting constant. In the rational-p claim, e^(2iθ)=(q+ip)/(q−ip) belongs to Q(i). If θ/π were rational this would be a root of unity in Q(i), hence one of ±1,±i; at an interior, nonfair bias none of these is possible.

The mechanism is exact and uniform: a growable family of layouts cannot beat a lower bound obtained by retaining two separate signed coordinates. Collapsing them to the single complex modulus sees only 1, losing the rational even-denominator protection.
