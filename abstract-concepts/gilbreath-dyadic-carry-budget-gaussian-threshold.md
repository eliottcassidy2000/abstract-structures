# The dyadic fold budget has a Gaussian precision threshold
The [all-precision carry ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/b638116764979e64add20f383ce564b33104e749/abstract-concepts/gilbreath-dyadic-all-precision-carry-ledger.md) and [carry-run formula](https://github.com/eliottcassidy2000/abstract-structures/blob/8236aec99000798debe0465ca044e0a5fa676ff1/abstract-concepts/gilbreath-dyadic-all-precision-carry-budget.md) also describe the regime where precision grows with depth. A uniformly sampled fold slot at depth 2^k−1 has carry count J with
```
(J−k/2)/sqrt(3k/4)  =>  N(0,1).
```
Hence for modulus 2^s with (s−1−k/2)/sqrt(3k/4)→t, the fraction of slots used by the literal ledger tends to Φ(t). Its total bit count, divided by the number of slots and by sqrt(3k/4), tends to t Φ(t)+φ(t). This is not a lower bound for information needed from actual primes.

Proof. Normalize the carry transition matrix at z=1 by four: each state stays put with probability 3/4 and switches with probability 1/4. Uniform slots correspond to the length-k chain started at zero, conditioned to end at zero, with the top Pascal row deleted. The deleted proportion is O(2^−k). The moment generating function before deletion is the ratio of (0,0) entries of M(e^θ)^k and M(1)^k. The dominant eigenvalue is
```
λ(z)=[3(1+z)+sqrt(9(1−z)^2+4z)]/2.
```
It has log λ(e^θ)=log 4+θ/2+3θ²/8+O(θ³). The leading spectral-projector entry is positive and analytic near zero and the second eigenvalue is uniformly separated there. Substituting θ scaled by sqrt(3k/4) gives the stated Gaussian limit by convergence of moment generating functions. The same expansion, differentiated twice near zero, gives bounded normalized second moments; deletion does not change this because the removed mass is exponentially small and 0≤J≤k. Every slot needs (s−1−J)_+ bits, so uniform integrability gives the integrated Gaussian limit. Fixed precision is a different regime, governed instead by the low carry layers.
