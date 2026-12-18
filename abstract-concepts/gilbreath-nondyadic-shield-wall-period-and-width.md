# Nondyadic Gilbreath shields: exact wall periods and two new minimal widths

A width-m shield for cap M is a fixed integer prefix in [0,M] whose left wall under absolute differences stays in {0,1} for **every** infinite suffix in {0,M}. This is not an assumption on actual prime half-gaps.

The [nondyadic shield census](https://github.com/eliottcassidy2000/abstract-structures/blob/cbc01b33cb7928e1d44d015d20d96ad302da4a3f/abstract-concepts/gilbreath-nondyadic-universal-shields-exact-small-widths.md) finds widths at caps 6,10,12. Here are exact new widths at 14 and 20, and the wall's least period at each tested minimum. Column zero is the initial entry.

| Cap | Minimum width | All shields at that width | Least period of every such wall | One initial prefix | Its repeated wall block |
|---:|---:|---:|---:|:---|:---|
| 6 | 4 | 11 | 4 | (1,1,0,3) | 1011 |
| 10 | 6 | 224 | 8 | (1,0,1,2,0,5) | 11001001 |
| 14 | 6 | 133 | 8 | (1,1,2,2,0,7) | 10101111 |
| 20 | 6 | 4 | 4 | (1,2,3,3,0,10) | 1101 |

## Why the wall is exact and periodic before any periodicity check

For even M the suffix is zero modulo 2. The wall at depth t, if safe, is consequently **equal as an integer** to the XOR of the fixed input bits indexed by binary submasks of t. Only the low `ceil(log2(m))` bits of t matter. No state convergence or probabilistic assertion is needed; the wall is periodic from tick zero, independent of the tail. This separates the true wall, which is fully known, from the magnitudes in the interior, which are not.

There is a useful reduction for constant-one walls. Their inverse Pascal tape has a single odd input, at index zero. Thus every such shield has the form `(1,2b)` with b a shield for cap M/2. Conversely the leftmost value stays at one whenever its neighboring value is twice a safe wall bit, since both |1−0| and |1−2| equal one. Therefore the shortest constant-one width at even M is exactly one plus the shortest unrestricted safe width at M/2, with infinity allowed. Constant zero forces every input to be zero by the left predecessor recursion. An alternating safe wall forces the adjacent column to be constantly one, as that column is a nonnegative integer at distance one from zero and sending one to zero in the alternating steps. More explicitly, |u−0|=1 and |v−1|=0 force u=v=1. Removing the first column would then give a constant-one shield at the same cap.

In particular, at M=6 or M=14 there is no period one or two at any width, because M/2 is odd and [odd caps have no finite universal shield](https://github.com/eliottcassidy2000/abstract-structures/blob/0919150a5077055853d981ea0e40f129117faaaa/abstract-concepts/gilbreath-odd-cap-extremal-suffix-no-finite-shield.md). The M=14 row above has least period eight **at shortest width**; the calculation does not exclude period four at some larger width.

## Exact finite replay

A safe strip state has x_i≤2^i: write x_i as the endpoint of a strip of width i+1 and use x_(t,i+1)≤x_(t,i)+x_(t+1,i) repeatedly starting from x_(t,0)≤1. Right drives are independently 0 or M because the Pascal transform of the extreme suffix is triangular and bijective. Start with all states within the indicated bound. Remove a state if either drive exits the surviving set. The greatest remaining set is exactly the universal shields. Count at the proposed width and one less: any shorter shield could be padded with zeros, which are legal suffix letters.

```python
from itertools import product

def census(M,m):
    good=set(product(*(range(min(M,2**i)+1) for i in range(m))))
    def move(x,b):
        return tuple(abs(u-v) for u,v in zip(x,x[1:]+(b,)))
    while True:
        remaining={x for x in good if move(x,0) in good and move(x,M) in good}
        if remaining==good: break
        good=remaining
    periods={}
    P=1<<(m-1).bit_length()
    for x in good:
        w=[sum(v for j,v in enumerate(x) if j&t==j)%2 for t in range(P)]
        d=next(1<<b for b in range(P.bit_length())
               if all(v==w[i%(1<<b)] for i,v in enumerate(w)))
        periods[d]=periods.get(d,0)+1
    return periods

for M,m,p,k in [(6,4,4,11),(10,6,8,224),(14,6,8,133),(20,6,4,4)]:
    assert census(M,m-1)=={}
    assert census(M,m)=={p:k}
```

As in the dyadic construction, choose a tail with isolated M pulses followed by increasingly long gaps of zeros. For every fixed depth, some pulse is leftmost within a fully extreme window, with all other entries zero, so an M survives in that window. In particular, one fixed safe wall can coexist with nonextinction of the *actual* maximum, not only a possible maximum on another row consistent with the same parity data.

## Three distinct archive transfers

- [March complete-system “shadow” experiments](https://github.com/eliottcassidy2000/math/blob/1a38a3db9790ddc1469be1901c9dfaa63ee634f2/05-knowledge/results/shadow_revolution_s102.out): ask whether a read is complete by demanding two compatible objects with different hidden states. A single shield gives such a pair here: zero suffix and isolated-pulse suffix, with exactly the same wall and dramatically different extinction.
- [July degree-22 coprime-weight ramification plane](https://github.com/eliottcassidy2000/math/blob/a1dd9eccadd3a153fe1b3e7930abd6c80093e2aa/01-canon/theorems/THM-2469-degree-twenty-two-CD-plane-coprime-weight-ramification-closure.md): that proof works on a reduced observable and explicitly checks what survives the reduction. Our analogue is the exact quotient onto a power-of-two wall period; an eight-cycle of the observable is not eight-state control of the integer strip.
- [November toothpick symmetry correction](https://github.com/eliottcassidy2000/math/blob/e30c89e9fcdcec937dd5d2a816491254a266edec/05-knowledge/results/session149_tournament_spectrum_20261103/toothpick/CORRECTION.md): pairing under an involution does not identify the two state spaces. The two right drives become indistinguishable under the midpoint map q ↦ |q−drive| at M=2q, but distinct suffixes can still carry different maxima. The map is an observer, not a bijection.
