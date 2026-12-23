# Shared latent marks in a Chinese-remainder limit

[Historical S15 extension](https://github.com/eliottcassidy2000/each-problem/commit/358e6c6f1a85f1528ee6d6ca695edec2aeb66f9e). The archived two-root-change local factors have a provably nonmultiplicative joint law. Three shared phase values r=0,1,2 with weights 9:6:1 suffice. Conditional on r, prime factors multiply. The zero factor loses r(p−1)/p² and a nonzero factor gains r/p². Thus distinct zero-coordinate covariance is exactly 3(p−1)(q−1)/(8p²q²).

Reusable construction: split active CRT primes by which state coordinate is a unit. A single bit mixes the forward and reverse scalar registers jointly because they live in disjoint CRT slots. Then equal-length words with identical other coordinates supply an independent unit translation to the missing register. Retain the boundary flags that survive when both coordinates vanish. Average conditional product laws only after gluing them.

Applies to fixed squarefree odd moduli in the letter-count model; not the height-weighted word census or prime-power limit. Related S83 equal-length switch bank and S210 nested-gate integral receiver.