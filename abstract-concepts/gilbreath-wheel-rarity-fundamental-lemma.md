# Modular wheel rarity already holds in superpolynomial windows

Keep the fixed irreducible quadratic offset palette and fixed bad-prime exclusions from [Littlewood's complete-period law](https://github.com/eliottcassidy2000/math/blob/d192c7dec7dbfeed3df309f19ae23847ad55c0a1/research/littlewood-gilbreath-growing-wheel-repair-count-law.md). The exact-j survivor count has the same leading constant in **every** interval I of L consecutive indices as soon as log L / log z tends to infinity, where z is the largest sieving prime. This replaces the [full inclusion–exclusion threshold](https://github.com/eliottcassidy2000/math/blob/469abc3f06beafe9611c51fe54035e800a6c11a1/research/gilbreath-wheel-repair-rarity-in-short-windows.md) on the scale exp(constant*z/log z). It does not assert the asymptotic for a given fixed power L=z^s. However, for any fixed target relative accuracy, a sufficiently large fixed power suffices (if the leading constant is positive).

For a fixed nonempty named subset J of the palette let rho_p count the forbidden residues of the union at p. Set rho(d)=product rho_p on squarefree d. By CRT, the number of i in I in a forbidden class at every p|d is L rho(d)/d + O(rho(d)), uniformly at all interval positions. Any prime with rho_p=p gives zero survival for all z>=p and is treated separately.

Take sieve level D=L^(1/2). The [fundamental lemma of the combinatorial sieve, Friedlander–Iwaniec, Opera de Cribro §6](https://books.google.com/books/about/Opera_de_Cribro.html?id=Dz6REQAAQBAJ), supplies upper and lower weights supported on d<=D. To see its dimension hypothesis, exclude the finitely many primes <=4|J| temporarily in the estimate: for larger primes rho_p/p <= 1/2, and the logarithm of the inverse local factor is at most 2|J|/p+O_J(1/p²). The usual Mertens product bound supplies a fixed sieve dimension and multiplicative constant uniformly for every subinterval of primes; the finitely many nonsaturating small primes only modify that constant. Thus with s=log D/log z the main term follows up to a factor 1+o_s(1). Equivalently one may take fixed large s to reach any prescribed accuracy.

The inhomogeneous remainder is small without any distribution theorem for prime values:
```
sum_(d<=D, squarefree) rho(d)
 <= sum_(d<=D) tau_(2|J|)(d)
 <<_J D (1+log D)^(2|J|−1).
```
Here tau_k counts ordered factorizations into k positive integers, and the bound follows by summing over the first k−1 factors. This is o(L/(log z)^r) for fixed alphabet size r and the stated windows. Consequently for any admissible J the count of indices surviving every offset in J is asymptotic, uniformly, to
```
L prod_(p<=z) (1−rho_p/p) ~ C_J L/(log z)^|J|.
```
To count exactly j, sum the j-subset counts. At an index with k>=j+1 survivors, its overcount binom(k,j) is at most (j+1)binom(k,j+1), so the total correction is O(L/(log z)^(j+1)) by the same sieve at size j+1. For a zero leading constant, all contributing j-subsets have a local obstruction and the count is exactly zero beyond that fixed bad-prime cutoff.

Archive lenses: [named girth margins](https://github.com/eliottcassidy2000/abstract-structures/blob/e505c081a8a90b0a2d499bef9d4d4bf539e49408/abstract-concepts/gilbreath-shared-clock-bipartite-girth-margins.md) motivate keeping a named surviving subset rather than only its size; [thin shell register counts](https://github.com/eliottcassidy2000/abstract-structures/blob/fe31bc7eebc96a3fa2bb4dd762363360887981d4/abstract-concepts/gilbreath-two-prime-shell-exact-rotation-threshold.md) separate actual-window errors from complete-period density; [elasticity pressure periods](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/nemenyi-pentagon-global-pressure-and-scale-monodromy.md) suggest using only the constraints needed at the target scale. The arithmetic gain here is specifically the level truncation of the sieve. No claim on actual consecutive primes is implied.
