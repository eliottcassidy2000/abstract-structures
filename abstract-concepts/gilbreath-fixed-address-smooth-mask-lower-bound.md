# Changing the palette length is necessary for a polylogarithmic bank

The [log-squared guarded bank](https://github.com/eliottcassidy2000/abstract-structures/blob/1c5fc4dc6f216ff3b09bac6bf2e67a25efa81a94/abstract-concepts/gilbreath-guarded-prime-shift-mask-log-squared.md) varies the palette address from row to row. This freedom is essential. If **the same length is used in every report**, then unrestricted recovery of M bits requires at least
```
M exp(−O(sqrt(log M · log log M)))
```
reports in the worst case. This holds even with exact outputs, adaptive guards, and no wrong reports. A fortiori it holds when exact outputs are reduced modulo any chosen modulus. Singleton guards give the trivial upper bound M, so the optimal fixed-length exponent is 1+o(1).

## A large submask whose factors use few primes

The [one-ratio collision result](https://github.com/eliottcassidy2000/math/blob/377dd4f56f6cf19ce3d89850facc8eebb5833dad/research/gilbreath-one-ratio-capacity-eight-bit-threshold.md) identifies the only three full addresses: the available factors in increasing order are (2,6,…,4M−2), (3,7,…,4M−1) or (4,8,…,4M). At any other address a clipped coordinate is invisible to every guard.

Write L=log M, U=sqrt(L log L), Y=exp(U), and k=floor(log(M/10)/log Y) for large M. Choose k distinct primes p≤Y with p≡1 mod 4, and form their product d. Then d≤M/10 and d≡1 mod 4. The factors 2d, 3d, and 4d are legal in the three respective addresses. In each address these choices identify distinct sites by unique factorization. The [fixed-modulus prime number theorem](https://terrytao.wordpress.com/2009/09/24/the-prime-number-theorem-in-arithmetic-progressions-and-dueling-conspiracies/) supplies J≫Y/log Y possible primes, so the number K of these sites satisfies
```
log K = log binom(J,k)
      ≥ k log(J/k)
      ≥ L − O(U).
```
Indeed k log Y differs from L by at most U+O(1), and k log(log Y·k)=O(U). Every chosen factor uses only the J marked primes and possibly 2 and 3.

## Even a changing guard reads a small alphabet on that submask

Fix every other mask coordinate at zero. For each possible guard, every exact response on the remaining K bits is a product of some of the corresponding factors. Each of its at most J+2 prime exponents is at most K log₂(4M). Thus the number of possible outputs, uniformly over the guard, is at most
```
(1+K log₂(4M))^(J+2).
```
The logarithm of this alphabet is exp(O(U)), whereas the K free mask bits have K≥M exp(−O(U)). Any decision tree of worst-case depth R has at most the R-th power of the displayed alphabet size in leaves, even if it designs its guards adaptively. It must distinguish 2^K masks. This gives the claimed bound. Guards that erase extra factors can only reduce the alphabet, so the argument does not need a model for how hard it is to construct a guard.

This separates two resource bounds: allowing address shifts gives a polylogarithmic bank, while repeatedly changing guards at one address cannot replace those shifts. The mask is abstract; none of the chosen bits is asserted to be independently realizable by prime values or prime runs.
