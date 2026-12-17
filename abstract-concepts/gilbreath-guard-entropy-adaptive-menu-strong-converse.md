# The entropy converse survives feedback over a subexponential menu of guards

The [fixed-bank entropy converse](https://github.com/eliottcassidy2000/abstract-structures/blob/180c4034c7533b62c1048e1732c1c5ee85e8d0c4/abstract-concepts/gilbreath-guarded-mask-entropy-and-fixed-query-strong-converse.md) gives the threshold (log 2)/C_ent times log M for a uniform abstract mask. The same threshold holds for adaptive choice among a predetermined menu of exp(o(M/log M)) rows, including all addresses with up to o(M/log² M) named guard exclusions. The improvement uses concentration over independent large-prime lists, rather than exposing mask bits individually. It does not prove the threshold for unrestricted adaptive guards.

## A uniform exponential moment for binomial surprise

Let p_k be the mass function of Bin(k,1/2), K a variable of that law and Z=−log p_k(K). Then
```
E exp(t(Z−E Z)) ≤ exp(C t²)       (0≤t≤1/4)
```
with absolute C uniform in k≥1. To see this, let p_* be the central, maximal mass, of order (k+1)^(-1/2) by Stirling, and put Y=log(p_*/p_k(K))≥0. We claim E exp(Y/2)=O(1). Indeed the successive-mass ratio p_k(j+1)/p_k(j)=(k−j)/(j+1) implies the local Gaussian upper bound p_k(j)≤C(k+1)^(-1/2) exp(−c(j−k/2)²/(k+1)): take the product starting at a central index and use log(1−u)≤−u for each outward step. Therefore Σ_j sqrt(p_k(j))≤C(k+1)^(1/4), and multiplying by sqrt(p_*) proves the claim. It yields uniform bounded E Y and uniform E[(Y−E Y)² exp(|Y−E Y|/4)]. Taylor's formula at zero now gives the displayed centered bound. Centering Y is the same as centering Z.

## Apply it to prepared rows before any feedback

For any fixed prepared row, primes greater than sqrt(4M) occur on disjoint lists of factor sites. Under the uniform mask their exponent reads are independent binomials. There are O(M/log M) such lists by the ordinary [prime number theorem](https://terrytao.wordpress.com/2009/09/24/the-prime-number-theorem-in-arithmetic-progressions-and-dueling-conspiracies/). The sum of their surprises thus has upper tail exp(−c_η M/log M) at threshold mean plus η M/log M, for any fixed η>0; multiply their moment bounds and optimize t up to 1/4. The maximum possible mean is (C_ent+o(1))M/log M by the known fixed-row entropy calculation. Small-prime exponent choices contribute exp(o(M/log M)) further possibilities, as in that calculation. Consequently each prepared row has a typical answer set of size at most exp((C_ent+2η)M/log M).

Union-bound the bad events over the whole predetermined menu, not over the random rows picked after conditioning. Except on a set of input masks of probability exp(−Ω_η(M/log M)), **every** menu row gives a typical reply. The adaptively selected rows need not themselves see an independent mask. On this event a depth-R decision tree still has at most exp((C_ent+2η)RM/log M) admissible answer transcripts: at each node its chosen row comes from the menu. The number of masks decoded correctly is at most that transcript count; for tolerance θ, multiply by the volume of a binary radius-floor(θM) ball. Thus success tends to zero whenever R is below [(log 2−H₂(θ))/C_ent−ε]log M for fixed ε>0. This holds for randomized strategies as well by conditioning on their seed when their menus obey the same uniform size bound. Modular outputs can use the images of the same typical sets.

Every address and every guard changing at most k factor sites gives a menu of size at most O(M) Σ_(j≤k) binom(M,j); in particular k=o(M/log² M) works. The result permits feedback, but does not assume that the exact density ratio is computationally affordable or that actual prime masks are uniform.
