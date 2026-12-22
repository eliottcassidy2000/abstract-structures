# Vieta shared orbit index and prime-neighbor marks

[Complete quartic catalogue through 1024](https://github.com/eliottcassidy2000/math/blob/89b2be1925f37d29b71492b3c65cbfdf3eafc023/research/gauss-fermat-skew-quartic-complete-catalogue-1024.md), 22 December 2026.

Object: skew quartic D_b(T), with Vieta recurrence w_(j+2)=Iw_(j+1)-w_j-1 and marked neighboring candidate factors 1+64xy. Two distinct repairs:
1. If a positive cubic image really hits a dyadic value (b385), retain both named factors. Seven small scalar wheels force e≡9 mod10; the right factor is always divisible by3, left by11. Both composite. The scalar equation need not be impossible.
2. If a negative Vieta basin has dyadic residues locally, retain the *same orbit index* across moduli. At 2^s high dyadic values demand zero; modulo p only <2> is allowed. Match period classes modulo gcd of periods. All twelve nontrivial basins through 1024 admit one odd-prime certificate, notably b649 at 8191. Seven other basins need no odd prime.

The resulting finite-family theorem is 340/340 coprime at every n≥6 and 318/340 at every n≥2. It does not solve the five Fermat primes conjecture. The peer Hardy proof has a stronger joint exponent-neighbor wheel; Erdős independently closes the last positive coefficient by global unit phase. Riemann's unit cubing handles all positive Mersenne basins.

Historical controls: [8191 on Collatz cooling rays](https://github.com/eliottcassidy2000/math/commit/05f157b4b874a0144884ef3621fdf23ce01f4a0a), [Zeckendorf actual phase at 23-adic precision](https://github.com/eliottcassidy2000/math/commit/3e630e219e396930d370753d954bbe532c131904), [Lucas torsion clocks](https://github.com/eliottcassidy2000/math/commit/6fd269e259f20017664a092cf4c3f2fe98bc3201). Extend the finite coefficient bank with the two marks rather than redoing separate cubic-image wheels.
