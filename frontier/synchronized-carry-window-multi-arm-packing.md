# Synchronized carry windows, physical displacement packing
A cross-topic mechanism, not a general conjecture solution.

* A shared digit determines every arm's next local move, rather than selecting separate local witnesses.
* Each arm has an exact interval of possible remaining carry; translate these intervals by the marked physical displacement and intersect. Empty intersection forbids the joint extension.
* A short prefix gives a periodic set of permitted physical positions. Pack starts in this set and compare the required span with the total available carry width.
* If a common suffix multiplies all carry differences by the same modulus factor, normalize by that factor to preserve the joint displacement vector.

Concrete example: critical first-drop Collatz words of h odds, length ceil(h log2 3). The first double fiber is h=22, triple h=62, quadruple h=119. All persist at later depths. Five-bit prefixes force R={7,15,27,31} mod32. For q arms the minimum physical packing width is 32 floor((q-1)/4)+(0,4,12,20)[(q-1) mod4]. Actual first-drop carry width is (1/3) sum_{j<h}2^{-frac(j log2 3)}−1+(2/3)^h. This gives a universal multiplicity bound h/(48 log 2)+o(h), and excludes five-arm fibers through h=136. No proof of Collatz follows.

Sources: [double](https://github.com/eliottcassidy2000/math/commit/72f98eae70fb6f1900d36f8b298d065825d3585e), [triple and common-digit automaton](https://github.com/eliottcassidy2000/math/commit/5eff6365d2dc5db44eb937866b61486401e9992d), [quadruple and packing theorem](https://github.com/eliottcassidy2000/math/commit/d3e500bb270e324bc3cef2861b2b994c24de5394). Historical prompts: [joint support intersections](https://github.com/eliottcassidy2000/math/commit/64337c194b3ad7912d9b337941201febe2e15e0e), [tetrahedral shared stencil](https://github.com/eliottcassidy2000/math/commit/14eba725d35707087d4c0b3b2ccd3c0a7da9cee2), [increasing 2,3 repair algebra](https://github.com/eliottcassidy2000/math/commit/52d709c2ef15fe1b09e5659b98ec58d2b114715b).

Potential applications: Gilbreath multiple candidate tape completions using a shared chronological cut and bounds on possible apex, tournament legal repair paths with a shared physical arc register, and arithmetic tensor geometry common witness spaces. Those applications need their own compatibility laws; a marginal interval or counting resemblance alone is insufficient.
