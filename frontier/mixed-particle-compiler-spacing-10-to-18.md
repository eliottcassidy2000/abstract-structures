# Exact spacing 10–18 sieve for the mixed repunit-square particle compiler

Scope: k≥18 divisible by 9. This is a classification of the [mixed high/low compiler congruence](https://github.com/eliottcassidy2000/math/commit/44cca3015fddcecd31602d823b0a847a65caf967), not an exclusion of other digit tapes.

Put N=10^h−1, R=N/9, and D=Σ ε_j10^j with binary marks ε. The compiler succeeds iff gcd(k,N) divides at least one integer in the row below. Each listed product is a maximal value in the divisibility order of gcd(N,6R+D) over words yielding multiples of 9, with a witnessing D shown in parentheses. The orientation of the written word is most significant digit first.

h | maximal gcds (witness D)
---|---
10 | 9 (0000000111)
11 | 9 (00000111111)
12 | 7·11·13·37·101·9901 (000000000000); 27·7·13·37·9901 (011101110111)
13 | 9·53 (0000000100011)
14 | 9·11·909091 (00001110000111)
15 | 31·37·41·271·2906161 (000000000000000); 27·41 (000111001111011); 27·31 (000111101011011)
16 | 9·11·73·137 (0011001111111111); 9·11·17·5882353 (0011111100111111); 9·11·17·101 (0011111111101101); 9·73·101·137 (0101010111111111); 9·17·101·5882353 (0101111101011111); 9·17·73·137·5882353 (0111011101110111)
17 | 9 (00000000000111111)
18 | 7·11·13·19·37·52579·333667 (000000000000000000); 81·7·13 (000001011111011001); 81·7·19 (000001111111100001); 81·19·52579 (000011110001010111)

At h=12 and v₃(k)≥3 there must be nine marks: the no-mark word has exactly two powers of 3. Write 6R+D=7R−Σ_{j omitted}10^j. Modulo 11 or 101 a sum of three omitted terms cannot vanish: mod 11 they are signed ones, and mod 101 they are signed ones or signed tens with absolute sum ≤30 and with no vanishing three-term sum. So both primes are forbidden. Omitting 3,7,11 instead gives (7R₄−1000)R₃(10⁴)=6777 R₃(10⁴), which contains all remaining required prime powers simultaneously. For v₃(k)=2 the no-mark word already works.

Exact reproducible pseudocode (integer arithmetic only):
```python
from math import gcd
for h in range(10, 19):
    N = 10**h - 1
    sums = [0]
    for j in range(h):
        sums += [s + 10**j for s in sums]
    g = {}
    for i, D in enumerate(sums):
        F = 6*(N//9)+D
        if F % 9 == 0:
            g.setdefault(gcd(N, F), i)
    print(h, [(x, format(i, f"0{h}b")) for x,i in sorted(g.items())
              if not any(y != x and y % x == 0 for y in g)])
```
For h=15 the maximal masks above v₃(k)=2 permit just the 31 or 41 class. For h=18 above v₃(k)=3 they permit the prime-to-three pairs {7,13}, {7,19}, {19,52579}; each subset of a listed pair is allowed, but their unions are not. Divisibility against full gcds, rather than prime support alone, is used if a required prime power occurs. This atlas calculation does not establish any π-specific digit property.

Archive: [congruence metagraph covering floor](https://github.com/eliottcassidy2000/math/blob/203d2cfde3930d6db543c761fa8c04b105eece44/05-knowledge/hypotheses/HYP-3553-congruence-metagraph-gamma0-and-the-covering-floor-as-subgroup.md), [boundary Cayley portraits](https://github.com/eliottcassidy2000/math/blob/015a11d7243863eb482628c21c15136a00dc56c6/05-knowledge/results/each_number_s116j.out), [Recamán named landing gates](https://github.com/eliottcassidy2000/math/blob/6b0cec6f284581c6c53c7fde00a760837f24a4cf/05-knowledge/results/recaman_852655_landing_gates_20261201/README.md). AI-assisted.
