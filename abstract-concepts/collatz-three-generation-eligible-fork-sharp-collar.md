# At three generations both signed Collatz forks approach the same unattained collar

The [plus two-generation minimum](https://github.com/eliottcassidy2000/math/blob/1fef379134e813b8796539080b8c33004210643c/research/collatz-eligible-two-generation-fork-sharp-149-over-7.md) is attained, while the [minus two-generation infimum](https://github.com/eliottcassidy2000/math/blob/825a9db9fcaa16d47df1c21f4ea87ce84828c25b/research/collatz-minus-rail-two-generation-fork-unattained-64-over-3.md) is not. At three generations that symmetry distinction changes again: **both** rails have sharp unattained ratio **1024/9**.

Here the fork is a full depth-three binary tree of 15 distinct positive odd sites, all prime to 3. Its edges are actual odd Collatz preimages on the selected rail. The ratio is the largest site divided by the smallest, including root and interior sites. The result is not a bound on a cycle or a forecast for deeper forks.

## Exact search with a proof of completeness

Let z be the root and sigma=±1, so each inverse edge of exponent a sends v to (2^a v−sigma)/3. The slope after depth d and total exponent H is s=2^H/3^d; the affine error relative to the slope has sign −sigma and magnitude at most
     
    1/2 + 3/4 + 9/8 = 19/8.
     
Indeed the normalized correction is a sum of terms 3^(j−1)/2^H_j and H_j≥j. Consequently for z≥22, a stencil with slope ratio at least 128 has ordinary ratio at least 128(1−19/(8z))>1024/9, on either sign. For the minus sign one can use 1/(1+t)≥1−t. It suffices to enumerate stencils of slope ratio <128 and to test actual roots z≤21 separately.

Measure slope in units of 1/27. Its possible values are 2^H·3^(3−d). The root contributes 27. If the slope ratio is below 128, every slope lies between 1 and 3455 in these units. At each feasible slope interval [lo,hi] and root residue modulo 81, recurse on the two distinct children needed at every node. The congruence test is exact: the three divisions by three still leave enough precision to decide nondivisibility by three at the leaf. The residue representative need not be positive or odd for this test, since shifting by 81 preserves the test and odd positive roots are picked afterwards. The unique surviving exponent stencil has slope range [18,2048], and root residue 38 mod 81 on the plus rail, 43 mod 81 on the minus rail. The bounded-root test requires no ratio estimate: for each possible odd minimum m≤z, enforce 9v≤1024m at every node. Ignoring the distinctness constraint in this exclusion makes it only stronger. No small-root candidate survives.

```python
from functools import lru_cache
@lru_cache(None)
def slopes(v,sig,lo,hi,d=0,H=0):
    if not lo <= 2**H*3**(3-d) <= hi or v%3==0:
        return ()
    if d==3: return ((),)
    kids=[]
    a=1
    while 2**(H+a)*3**(2-d)<=hi:
        n=2**a*v-sig
        if n%3==0:
            opts=slopes(n//3,sig,lo,hi,d+1,H+a)
            if opts: kids.append((a,opts))
        a+=1
    return tuple(((a,x),(b,y))
                 for i,(a,xx) in enumerate(kids)
                 for b,yy in kids[i+1:] for x in xx for y in yy)
T=((1,((4,((4,()),(6,()))),(6,((1,()),(3,()))))),
   (3,((1,((2,()),(6,()))),(3,((1,()),(5,()))))))
values={2**H*3**(3-d) for d in range(4) for H in range(d,12)}
for sig,residue in ((1,38),(-1,43)):
    found=set()
    for lo in values:
        if lo>27: continue
        for hi in values:
            if not 27<=hi<128*lo: continue
            for r in range(81):
                for shape in slopes(r,sig,lo,hi):
                    found.add((r,shape))
    assert found=={(residue,T)}

def actual(v,sig,m,d=0):
    if v<m or 9*v>1024*m or v%3==0: return False
    if d==3: return True
    viable=0
    a=1
    while 9*(2**a*v-sig)<=3*1024*m:
        n=2**a*v-sig
        if n%3==0 and actual(n//3,sig,m,d+1):
            viable+=1
            if viable==2: return True
        a+=1
    return False
assert not any(actual(z,sig,m) for sig in (1,-1)
               for z in range(1,22,2) for m in range(1,z+1,2))
```

The surviving stencil's minimum site is (2z−sigma)/3. Two leaf slopes tie for maximum (2048/27), but their integer corrections are different: 361 and 1225 in units of 1/27. The plus rail therefore uses (2048z−361)/27 as its maximum; the minus rail uses (2048z+1225)/27. Both ratios are strictly larger than 1024/9:
     
    plus:  1024/9 + 663/[9(2z−1)],
    minus: 1024/9 + 201/[9(2z+1)].
     
These extrema for the surviving root classes follow directly by comparing the fifteen affine functions; all other slopes are at most 1024/27 and at least 27/27 other than the unique minimum. On each root progression the affine functions have distinct slopes or distinct intercepts, so arbitrary large roots avoid all coincidences, and all fifteen vertices are eligible by the residue computation. The first roots in the classes, 119 and 43, already give examples; their extrema are 79 and 9013, and 29 and 3307, respectively.

The key change relative to depth two is that two different leaves tie at the top slope. The sign chooses which of those leaves is largest, but **neither** chosen numerator cancels the correction from the smallest site. This is a signed marked-tree calculation, not a radius count obtained by multiplying pair collars.
