# Gilbreath: a complete dyadic strip lift and the first wheel-105 exclusions

Two independent exact results. The first is in a coherent signed-difference chart; the second is for the exact unit-difference half-gap branch. Neither controls general consecutive-prime signs.

## The coherent four-strip bank has only unit, twice-unit and four-times-unit Smith factors

Start with the [binary atomic strips](https://github.com/eliottcassidy2000/math/blob/6d4be7a6a344a1abd15d3deb73e750c0b3dd2386/research/gilbreath-atomic-four-strip-exact-width-rank.md) and the [square-width odd-prime test](https://github.com/eliottcassidy2000/abstract-structures/blob/07c15cde19b8b03ca024e30af5624be241c00f7d/concepts/guarded-computation/witt-dyadic-weighted-recourse-and-gilbreath-odd-strip-determinants.md). For a dyadic q, use all shifts 0 through w-1 of the four polynomials
`1, x^(3q), x^q(1+x)^q, (1+x)^(3q)`
after factoring the common depth and fixing the coherent difference sign. The bank matrix has w+3q rows and 4w columns. Its transpose is the report map. Over Z_2 the complete Smith valuations are as follows; missing entries of a rectangular matrix are not counted as factors.

* For q>=4, put h=q/4. Split by the exponent residue modulo h. Each residue has ell equal to floor(w/h) or ceil(w/h) (with exactly w mod h of the latter). Add the Smith multiplicities in the q=4 table for each ell.
* For w>=2q the map on the w+3q input coordinates is saturated, by the known mod-2 rank. The finite q=4 table can therefore stop at ell=8.
* At square width w=q>=2 the Smith diagonal consists of 3q units and q entries of valuation 2. In particular all q parity-deficient directions are also invisible mod 4. Mod 8 they each expose precisely one new bit.

```
q    width    units   v=1   v=2
4       0        0     0     0
4       1        3     1     0
4       2        6     2     0
4       3        9     1     2
4       4       12     0     4
4       5       14     0     3
4       6       16     0     2
4       7       18     0     1
4       8       20     0     0
2       1        3     1     0
2       2        6     0     2
2       3        8     0     1
2       4       10     0     0
```
For q=1,w=1 the exact relation is (1+x)^3=1+x^3+3x(1+x), leaving three units and one zero. For q=1,w>=2 all w+3 factors are units.

**Why the finite base proves every dyadic width.** For a power-of-two m>=4, `(1+x)^(2m)=(1+x²+2x)^m ≡ (1+x²)^m (mod 8)`. In fact for precision 2^s this congruence holds for m>=2^(s−1): the i-th term for i>=1 has valuation at least log2(m)+i−v2(i)>=log2(m)+1, since i binom(m,i)=m binom(m−1,i−1). Therefore mod 8 the q generators are the q=4 ones under x -> x^h. Column shifts split by residues mod h. The finite base computations below exhaust min(rows,columns) at all positive widths shown, so no higher valuation can remain hidden.

```python
from math import comb
def b(n,j): return comb(n,j) if 0 <= j <= n else 0
def smith8(q,w):
    A = [[c%8 for c in
          [int(r==j) for j in range(w)] +
          [int(r==3*q+j) for j in range(w)] +
          [b(q,r-q-j) for j in range(w)] +
          [b(3*q,r-j) for j in range(w)]]
         for r in range(w+3*q)]
    m,d,i = 8,0,0
    hist = [0,0,0]
    for _ in range(3+min(len(A),4*w)):
        if i==min(len(A),4*w) or m==1: break
        pivot = next(((r,c) for r in range(i,len(A)) for c in range(i,4*w)
                      if A[r][c]%2),None)
        if pivot is None:
            m//=2; d+=1
            for r in range(i,len(A)):
                for c in range(i,4*w): A[r][c]//=2
            continue
        r,c=pivot
        A[i],A[r]=A[r],A[i]
        for row in A: row[i],row[c]=row[c],row[i]
        f=pow(A[i][i],-1,m)
        for r in range(i+1,len(A)):
            t=A[r][i]*f%m
            for c in range(i+1,4*w): A[r][c]=(A[r][c]-t*A[i][c])%m
        hist[d]+=1; i+=1
    return tuple(hist)
assert [smith8(4,w) for w in range(1,9)] == [
    (3,1,0),(6,2,0),(9,1,2),(12,0,4),(14,0,3),(16,0,2),(18,0,1),(20,0,0)]
assert [smith8(2,w) for w in range(1,5)] == [(3,1,0),(6,0,2),(8,0,1),(10,0,0)]
```

## Unit half-gap differences: the first new wheel-105 obstruction is at 19 primes

In the [height-one branch](https://github.com/eliottcassidy2000/math/blob/9a5902e29f44bf44a6848cf8a63994138be37d3f/research/gilbreath-unit-half-gap-differences-wheel-15-first-exclusions.md), the mod-3 word w has letters 1,2 and no constant triple. It determines signed second differences d_i in {-2,2}, hence correction c with c0=c1=0 and c(i+2)=2c(i+1)-c(i)+d_i. At each odd prime ell>3, a local lift exists iff some g mod ell makes the set of 2ig+c_i modulo ell omit a residue. Different ell may choose different phase pairs (x0,g); CRT combines them for any fixed finite wheel. This is a local admissibility check, not a construction of consecutive primes.

Every wheel-15 survivor of length at most 18 passes every other prime separately. Among the 9,604 survivors of length 19, exactly four fail at 7, leaving 9,600 on wheel 105. The exceptions are the reversal/letter-swap orbit of 1121212112122112122. At length 19 none of the wheel-15 survivors fail at 11,13,17,19. A prime larger than the word length cannot exclude it. Thus the first *new* obstruction after wheel 15 is already detected by wheel 105, and no hidden higher prime excludes a shorter word.

```python
def words(n,w=()):
    if len(w)==n:
        yield w; return
    for a in (1,2):
        if w[-2:]!=(a,a): yield from words(n,w+(a,))
def lift(w,p):
    c=[0,0]
    for i in range(2,len(w)):
        d=2 if sum(w[i-2:i+1])%3==2 else -2
        c.append((2*c[-1]-c[-2]+d)%p)
    return any(len({(x+2*i*g)%p for i,x in enumerate(c)})<p for g in range(p))
for n in range(3,20):
    ok=[w for w in words(n) if lift(w,5)]
    bad={p:sum(not lift(w,p) for w in ok) for p in (7,11,13,17,19) if p<=n}
    assert all(m==(4 if (n,p)==(19,7) else 0) for p,m in bad.items())
    if n==19:
        assert len(ok)==9604
        u=tuple(map(int,'1121212112122112122'))
        assert {w for w in ok if not lift(w,7)}=={u,u[::-1],tuple(3-x for x in u),tuple(3-x for x in u[::-1])}
```

An independent sieve through 20,000,000 found no consecutive-prime run longer than eight unit half-gap differences, and exactly three runs of length eight, starting at 55,793, 1,107,751 and 4,160,347 (scan starts at prime 7). This does not bound the infinite branch. The wheel condition applies only to windows with all primes larger than the relevant wheel factors.

## Archive transfers

- [Truncated Radon toothpick tomography](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/01-canon/theorems/THM-2507-truncated-radon-toothpick-tomography-and-nonaffine-root-boundary.md) needs one slope to survive the whole named array. The wheel test is its elementary cousin: keep one affine slope for each full word, not an independent choice per location.
- [Carmichael fixed-cardinality transfer](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/05-knowledge/results/carmichael_affine_transfer_20261019/FIXED_CARDINALITY_TRANSFER.md) replaces an unconditioned energy by one respecting a common phase. The unit-difference condition likewise fixes the sign word before varying the two initial phase coordinates; mixing signs after conditioning would test a different branch.
- [Disjoint tournament module reversals](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/05-knowledge/results/simultaneous_module_reversal_20261104/PROOF.md) isolate one changed block by a named query. In the dyadic strip proof block isolation is literal only after the mod-8 Frobenius substitution and keeping the named exponent residues; over the integers the same split is not available.
