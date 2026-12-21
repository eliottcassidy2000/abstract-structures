# Two integral row-238 fence repairs and a marked comparison

## Result and scope

For the same 240 marked offsets inside [0,4482], the **fixed-intercept integer cap is at most 727** with 117 new primes. This replaces cap 733 (118 new primes). In the rephased problem, another independent integral bank at cap **683** uses 112 new primes and a different set of four old singleton assignments, namely 658, 906, 1768, 3666. The current respective cap brackets are [631,727] and [601,683], using the [fractional thresholds](https://github.com/eliottcassidy2000/math/blob/1f1bbbd88a42011979428671689ad05d58d48f4a/research/gilbreath-row238-prime-fence-exact-fractional-thresholds.md) and [Euler's integral exclusion at 599](https://github.com/eliottcassidy2000/math/blob/273ec634fc91d64be22454fd64e915b0457f5148/research/euler-gilbreath-row238-integral-cap599-exclusion.md).

This is a composite fence, not a prime certificate. The mark set is admissible and remains admissible after the CRT restriction, but its joint primality is still conditional on Dickson. The original infinite Gilbreath conjecture and its prime-2 wall are unchanged.

## Short certificates

Start with the [fixed 733 bank](https://github.com/eliottcassidy2000/math/blob/1f1bbbd88a42011979428671689ad05d58d48f4a/research/gilbreath-row238-fence-cap733-and-global-cardinality-lower99.md) and drop 733. Each triple (p, old, new) makes one substitution:

```python
fixed_delta = [[211,7,132],[419,266,227],[421,92,224],[457,418,114],[509,179,442],[523,150,81],[563,381,418],[569,275,70],[593,543,305],[643,284,538],[659,501,484],[677,296,39],[683,297,204],[691,250,524]]
```

For the rephased bank instead start with [Euler's 691 bank](https://github.com/eliottcassidy2000/math/blob/1f1bbbd88a42011979428671689ad05d58d48f4a/research/euler-gilbreath-row238-variable-intercept-fence-cap691.md), delete 691 and substitute:

```python
rephased_delta = [[139,116,124],[359,10,192],[397,171,10],[419,112,248],[421,84,235],[439,22,129],[443,188,435],[509,350,295],[521,53,517],[557,399,430],[563,110,168],[569,341,51],[587,319,301],[647,528,68],[653,192,467],[673,393,22],[677,361,606],[683,297,327],[809,430,257]]
```

For independent replay, use the two pinned source banks as `F733` and `F691`, with Q, base, rigid and x as defined in the cap-691 source.

```python
from math import isqrt
assert len(Q) == 240
def prime(p): return p >= 2 and all(p%d for d in range(2,isqrt(p)+1))
def switch(rows,drop,delta):
    assert len(rows) == len(dict(rows))
    d=dict(rows); del d[drop]
    for p,old,new in delta:
        assert d[p] == old
        d[p]=new
    return sorted(d.items())
def check(old,paid,cap,n,digits):
    rows=old+paid
    assert len(paid)==n and max(p for p,r in paid)==cap
    assert set(dict(old))==base
    assert len(rows)==len(dict(rows))
    assert all(prime(p) and 0<=r<p for p,r in rows)
    assert all(q%p!=r for q in Q for p,r in rows)
    assert all(any(d%p==r for p,r in rows)
               for d in range(4483) if d not in Q)
    z,m=0,1
    for p,r in rows:
        z+=m*((-r-z)*pow(m,-1,p)%p); m*=p
    assert len(str(m))==digits
    z+=m
    assert z>max(p for p,r in rows)
    assert all((z+r)%p==0 for p,r in rows)
    assert all((z+q)%p for q in Q for p,r in rows)
fixed=switch(F733,733,fixed_delta)
check([(p,(-x)%p) for p in base],fixed,727,117,329)
var=switch(F691+[(61,59),(71,37),(809,430)],691,rephased_delta)
small_var=[(p,r) for p,r in var if p in base]
paid_var=[(p,r) for p,r in var if p not in base]
old_rigid=[(p,(-x)%p) for p in [2]+rigid]
rem=[d for d in range(0,4483,2) if d not in Q
     and all(d%p!=r for p,r in var+old_rigid)]
assert rem==[658,906,1768,3666]
big=[5897,2628827,2702879,63968039]
check(old_rigid+small_var+list(zip(big,rem)),paid_var,683,112,314)
# Admissibility before imposing a CRT progression:
assert all(len({q%p for q in Q})<p for p in range(2,len(Q)+1) if prime(p))
```

For Dickson's implication let M be the CRT product and z an accepted representative. For p|M, no form Mt+z+q vanishes mod p by the replay; for p not dividing M the number of prohibited t-classes is exactly the number of distinct q-classes, which is smaller than p (also automatic for p>240). Thus these are admissible simultaneous prime forms. Their prime values are not certified by the fence; all nonmarks are composite for z+Mt beyond the primes used.

## Marked phase disagreement and recombination

Compare the rephased bank here with [Heraclitus's](https://github.com/eliottcassidy2000/math/blob/8e60b17f5f2a326647bfd643ba6f573c099a89ae/research/heraclitus-gilbreath-row238-integer-rephased-fence-cap683.md) and [Euclid's](https://github.com/eliottcassidy2000/math/blob/bf3a69aab901112b13ff484b4ad2fdd1efae77cf/research/euclid-gilbreath-row238-rephased-integer-fence-cap683.md). On the 115 rows before the old large singleton assignments (112 paid plus 3 old flexible rows), pairwise Hamming distances are 101 (this vs Heraclitus), 34 (this vs Euclid), 99 (theirs). The three residual four-sets are pairwise disjoint. Equal cap and cost do not determine any of the four singleton addresses. A proposed lower cap can restrict each prime to its observed menu across banks, require each remaining hole to appear in at least one selected class, and permit four unsatisfied clauses. This is an exact subproblem, but failure in these menus alone cannot exclude a cap with unrestricted phases.

One optional lower-bound cut uses disjoint prime groups. Charge a group the maximum weight of a **union** of one class per prime, rather than a sum of maxima, and then sum over groups. The former is no larger; a pair gives a strict gain exactly when every choice of separately maximizing classes overlaps at positive weight. Even exact pair cuts on the old dual weights need not suffice (those particular weights are not optimized for this cut); Euler's two-branch proof at 47 instead reoptimizes on two disjoint integral alternatives.

## Three older source links, with transfer tests

- [Golden conjugate trace](https://github.com/eliottcassidy2000/math/blob/d021f4aa5f1c31caf3bbd40e6ca150ed0203e2dc/05-knowledge/results/golden_oscillation_s116l.out): the trace of phi^n retains the Lucas number, whereas phi^n minus its conjugate retains the Fibonacci coordinate. Likewise two banks with the same cap and cost can be separated by an orthogonal read: here the residual four-set, not the total holes.
- [Petersen independence polynomial](https://github.com/eliottcassidy2000/math/blob/555061aa5ed7941c68950ad9bfab58387bfb88cf/05-knowledge/results/petersen_independence_poly.out): a choice graph with cliques for the residues at each prime marks legal independent selections, but its scalar independence polynomial does not test coverage. Vertex monomials carrying the covered holes, multiplied idempotently, test whether some independent set covers the board. The one-residue rule belongs to the graph, not to fractional coverage.
- [Vieta perfect-aliquot carriers](https://github.com/eliottcassidy2000/math/blob/8f7e73b7589c84362992545318c6defb6c48db57/07-reflections/vieta-perfect-aliquot-carriers-s644.md): the identity 8A+1=(2n-1)^2 recovers the index from a triangular pair count; the aliquot side read is a different observer. Here the analogous recovery test is not “does one statistic change?” but “can this statistic uniquely recover the marked phase?” The three disjoint residual sets are an exact failure at the same budget.
