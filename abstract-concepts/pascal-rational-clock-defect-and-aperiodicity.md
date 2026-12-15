# Pascal rational clock: preserve the preperiod

Carrier: binary input tape with generating function A and anchored Pascal trace Q. The map is the involution Q(z)=A(z/(1+z))/(1+z), so it preserves rationality but not the numerical period. The pole at 1 of A moves into the preperiod of Q, while the polynomial part of A becomes a pole at 1 of Q with order one greater than its degree. All other poles keep multiplicity and transform by the fractional linear map. A finite last defect at r in a purely dyadic periodic tape produces least eventual period the first power of two at least r+1.

Failure test: a purely dyadic periodic tape is exactly one with finite Pascal support; fixed normalized prime rows and their Pascal traces are never eventually periodic, by Shiu's runs and invertibility of the finite-difference recurrence. For the cap-six safe-wall certificate the infinitude part is unconditional at every fixed prime-row anchor; uniform gaps are not. Do not extrapolate any finite observed clock.

[Proof](https://github.com/eliottcassidy2000/math/blob/1cce78b2ea3b9cdaca83153e28a532c9a343a1cb/research/gilbreath-pascal-eventual-period-and-prime-aperiodicity.md).