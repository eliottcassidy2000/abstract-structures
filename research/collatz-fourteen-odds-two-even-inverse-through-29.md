# Second cooling at fourteen odds: two-even inverse bank through 29

[The initial chord class](https://github.com/eliottcassidy2000/abstract-structures/blob/d6a97f2f431e45d5c36839775fea794e758ac037/research/collatz-short-gadget-square-veto-and-first-long-raw-cooling.md) takes x=2^14 u−1, y=(3^14u−1)/4, and a raw square chord c²=x+y, so 4c²=Du−5 with D=4848505. [Weil](https://github.com/eliottcassidy2000/math/blob/93d5cf7a30bdaba3663eb0b770c99aef213c205e/research/collatz-cooling-joint-square-chord-odd-veto-and-even-pell.md) excluded every square rival through 18 inverse moves. Here we restrict to **at most two even inverse moves total**, but allow arbitrarily many odd moves in the structural reduction. This restricted bank is excluded through length **29**.

A fresh inverse must begin O, since the original incoming edge is even. That first inverse reaches (3^13u−1)/2 ≡1 mod 3, so E is forced next. In the shifted coordinate z+1 the state is then W=3^13u, with O:w↦2w/3 and E:w↦2w−1. A suffix of t odd moves alone gives a source 7 mod 8 if t≥3, and a source above x otherwise. One further E leaves the suffix O^t E O^a. If a≥3, any integer source is 7 mod 8; if a=2 it is 3 mod 8 (the prior shifted state before the final odds is odd). If a=0, the source is 6 mod 8 for t≥3 and too high for t≤2. Thus a=1 is mandatory. That final odd inverse is integral iff 2(2/3)^t W≡1 mod 3; in particular the valuation before the extra E has been exhausted. Put j=v₃(u), u=3^j v, 3∤v. Then t=13+j: the unique possible word is O E O^(13+j) E O, of length 17+j. Its square rival s² and raw chord satisfy
```
3s² = 2^(15+j)v − 5
4c² = 3^j D v − 5 .
```
Conversely any positive solution on an odd ternary unit v gives a genuine fresh smaller square rival: the stated word is integral and 2^(15+j)v/3 < 2^14 3^j v. This is an exact one-parameter family of arithmetic tests, not just a necessary height bound.

## Proof of the finite exclusion

At j=0, integrality forces u≡1 mod 3, giving 4c²≡2, impossible. For odd j put (X,Y,S)=(2^((17+j)/2)c,3^((j+1)/2)s,D), and N=5(3^jD−2^(15+j)). For even j use (X,Y,S)=(2^((18+j)/2)c,3^(j/2)s,6D), with N=10(3^jD−2^(15+j)). Then X²−SY²=N.

- j=1: the earlier proof excludes the norm.
- j=3,4,6,8,9,10,11: the respective primes 53,7,1483,7649,6029,67,17 are inert in the displayed quadratic equation and divide N to exactly odd valuation (in fact one). At such a prime any divisible norm has even valuation.
- j=2,5,12: N is squarefree; all primitive LMM continued-fraction classes give no generator. The numbers of modular roots are 4,2,8 respectively; no complete-quotient chain reaches |Q|=1.
- j=7: N=52997430655 is squarefree. Four modular-root classes give only negative-norm generators (two chains hit |Q|=1, both with negative sign). The period of sqrt(D) is 70, so there is no integral norm-minus-one unit to change sign.

Exact independent recheck using the [SymPy generalized-Pell routine](https://docs.sympy.org/latest/modules/solvers/diophantine.html#sympy.solvers.diophantine.diophantine.diop_DN):
```python
from sympy import factorint, legendre_symbol
from sympy.solvers.diophantine.diophantine import diop_DN
D=4848505
w={3:53,4:7,6:1483,8:7649,9:6029,10:67,11:17}
for j in range(1,13):
    S,N=(D if j%2 else 6*D),(5 if j%2 else 10)*(3**j*D-2**(15+j))
    if j in w:
        p=w[j]
        assert legendre_symbol(S,p)==-1 and N%p==0 and N%(p*p)!=0
    else:
        assert all(e==1 for e in factorint(N).values())
        assert diop_DN(S,N)==[]
```

An unbounded but partial screen: modulo 49 the two square equations are incompatible exactly when j≡4,16,22,28,34,40 mod 42. Verify on each of 42 phases by enumerating v modulo 49 and the two square sets; the phase period follows from Euler's theorem. This rules out one seventh of the valuation phases, not one seventh of all seeds. Words with three or more even inverses are not covered by the 29-step conclusion.
