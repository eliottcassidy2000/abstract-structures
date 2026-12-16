# Length 67 also excluded: the last Collatz tape fails at 13,121

Fix the same two sharp length-32 square joins and the initial repeated 110 ascent as in the [least-seed and length-66 note](https://github.com/eliottcassidy2000/abstract-structures/blob/40bb1cf949117540a422c682fe6c3cc62794117f/concepts/guarded-computation/collatz-fixed-square-joins-least-seed-and-length-66.md). No third fresh raw-square join from a smaller positive source occurs through reverse length **67**, uniformly for k≥7. Other winning pairs, later landings, and general descent are not included.

Use the [marked-prefix replay](https://github.com/eliottcassidy2000/math/blob/b5dfbe1e93754fa23791bde9b5051b7cd79b505b/research/collatz-third-square-join-exclusion-65-marked-prefix.md) with L=67 and the slope-only continuation bound from the least-seed note. Replace the terminal test with `if(l===67&&(a<D || a===D&&b<-5n*D))`. After the continuation quantities have been formed, use:
```js
if(aa>dd || aa===dd&&bb>=-5n*dd)return;
if(a>=D&&h<g+22&&mod(c+a*b27[0]*id,p3(h+1))===0n)return;
```
The second test recognizes a marked multiple of 3: its only positive inverse descendants are doubles. When a≥D those doubles have slope at least 2 and are above the starting seed by the height bound, regardless of the prefix intercept. The first test bounds a legal continuation of any length at most L−l; its affine intercept is bounded in the preceding note.

There are 27,522,933 terminal height/ternary passes at length 67, and 1,595,974 dyadic passes. Send each through the same check, test3 and exactVeto cascade with the original prime bank. Sixty-eight reach the last stage and exactly one survives that bank:
```
j=4, l=67, h=44
0011100011111110000110110110110110001111111101111101100111011010111
```
The two full ternary exponent classes from `v_classes` are 5431327159 and 1944542758 modulo 6973568802. Its cleared square expression has coefficients `a'D=286, b'D=1352` modulo 13121, where `v_classes` returns `[D,a',b',phase]`. Modulo 13121, the unit period divides 13122, which divides 6973568802. The ternary classes therefore force exponent residues 139 and 6700. The corresponding Pell v values are 5001 and 8120. Both give `286*v^2+1352 = 972 mod 13121`. But `972^6560 = -1 mod 13121`. That lone tape is impossible, not a surviving third join. To replay directly, assert `prime(13121n)`, append `primes.push(13121)` before exactVeto, and expect no open tape.

## Archive connections
- [Walsh band limitation](https://github.com/eliottcassidy2000/math/blob/ef1760adc15135a4ac144dd487bbb086c6b6d4a5/01-canon/theorems/THM-260-bandlimited-all-n.md): restriction to marked tiling variables eliminates monomials; checking the typed ternary slice likewise removes irrelevant clock states before testing the square, rather than reading all 13,122 residues.
- [Triangular tower repunit carrier](https://github.com/eliottcassidy2000/math/blob/139ad577d28ceba623d25a9e2f277e175e42a4df/05-knowledge/hypotheses/HYP-2454-triangular-tower-repunit-carrier-tournament.md): an exact endpoint match can leave a reducible carrier. In the present problem the analogous candidate passes the height and carry interfaces, but the two forced exponent classes both meet the same nonsquare.
- [Centered cusp quadrature](https://github.com/eliottcassidy2000/math/blob/41e3ca8907883fb9d4597d5311cad5e973e4738f/01-canon/theorems/THM-3981-centered-cusp-quadrature-genus-two-transcendence.md): the archive distinguishes a local normal form from an obstruction on its normalized curve. If a later tape passes the linked primes, the corresponding global check is a rational/integral point computation on the intersection of the two Pell conics, not a claim of existence from local phases.
