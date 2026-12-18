# A Collatz gap chain must pay for every in-band suffix

This strengthens the [ordered rank-gap lemma](https://github.com/eliottcassidy2000/math/blob/35ea5ed9f011535640032cead5f6d21c355ccb27/research/collatz-ordered-gap-graph-dyadic-band-exclusion.md) and [marked primitive width](https://github.com/eliottcassidy2000/math/blob/89bb1b598e59e5371f20614fb6ab222f2e5ee012/research/collatz-marked-gap-chain-exact-primitive-width.md). The difference cancels the affine intercept, but the individual endpoint still remembers a constraint from that very intercept. Combine both records instead of forgetting the endpoints after the subtraction. This is the same marks-versus-overlap distinction as the [signed multiplication-table card](./collatz-signed-table-overlap-and-return-quotient-spectrum.md).

Let m>1 be the minimum of a hypothetical positive accelerated odd cycle, k its number of sites, s its number of sites outside [m,2m), e its number of exits from this band. The cited rank lemma partitions the N=k-s-1 band gaps into at most 3e+1 gap chains. Each link applies a shared odd-map branch to two named endpoints. All gaps occur just once, and their total is less than m.

## Endpoint charge

In a chain of t gaps, write g_i for gap i, 0≤i<t. Put j=t−1−i and let A be the total halving count from g_i to the last gap. The affine map on either endpoint has the form x↦(3^j/2^A)x+b with b≥0. As both source and target endpoints remain in [m,2m), 3^j/2^A<2, so A≥floor(log₂(3^j)). On the other hand the shared branch cancels b in the difference, giving g_last=3^j g_i/2^A. Since both the first and last gaps are even, forward integrality forces 3^i|g_i and backward divisibility forces 2^(A+1)|g_i. These two divisors are coprime. This proves the exact integer lower charge

    C(t) = 2 sum_{j=0}^{t−1} 3^(t−1−j) 2^floor(log₂(3^j)).

This improves 2(3^t−2^t) for t≥3; it applies without recording the particular halving word. In particular every nonterminal gap is greater than half the final gap. The formula is a lower bound, not an assertion that minimum charges or simultaneous suffix orders are realizable.

Use C(0)=0 and C(t+1)=3 C(t)+2·2^floor(log₂(3^t)). Its integer successive differences are increasing. Pad with empty chains to B=3s+1 (or use 3e+1 if exits are known). For L=floor(N/B) and R=N mod B, convexity by balancing chain lengths implies

    (B−R) C(L) + R C(L+1) < m ≤ k/[3(h log 2−k log 3)].

The second inequality is the Collatz cycle product plus log(1+x)≤x. Larger B can only reduce the best possible charge: adding zero slots enlarges the optimization set. This also makes the charge nonincreasing in s for fixed k.

## Checked consequence: 447 candidate periods

Using the [published Banthia endpoint calculation](https://github.com/anotb/collatz-density/blob/main/cycles/README.md#calculating-the-lengths) and its stated trajectory inputs, every one of its 447 candidate periods through 200 quadrillion ordinary steps must have at least **44,667,953,371,663** odd sites outside its lowest dyadic band. The minimum of these 447 lower bounds occurs at (u,v)=(1,0). This raises the earlier bound 42,172,130,168,344 on these periods; it does not exclude any of the periods without further cycle data.

Exact replay (uses no floating point, external package, or period CSV):

```python
S = 10**75
def logs(q):
    z = sum(2*S // ((2*j+1)*q**(2*j+1)) for j in range(160))
    return z, z + 161 + 4*S // q**321
l2,u2 = logs(3)
l3,u3 = logs(2)
Q,P = 4300088629776831,6815479227973696
q,p = 483615324366283,766512153894657
cap = 200000000000000000
C = [0]
for j in range(300):
    C.append(3*C[-1] + 2*(1 << ((3**j).bit_length()-1)))
answers = []
for u in range(1,cap//(P+Q)+1):
    for v in range((cap-u*(P+Q))//(p+q)+1):
        k,h = u*Q+v*q,u*P+v*p
        if h*u2-k*l3 < 0:
            continue
        D = h*l2-k*u3
        assert D > 0
        low,high = 0,k-1
        while low < high:
            s = (low+high)//2
            B = 3*s+1
            L,R = divmod(k-s-1,B)
            if L >= 300:
                assert 3*D*C[300] >= k*S
                fail = True
            else:
                fail = 3*D*((B-R)*C[L]+R*C[L+1]) >= k*S
            if fail:
                low = s+1
            else:
                high = s
        answers.append((low,u,v))
assert len(answers) == 447
assert min(answers) == (44667953371663,1,0)
```

Here logs(q) encloses S·log((q+1)/(q−1)) by the atanh series. The omitted tail is at most 4S/q^321 and cumulative floors cost less than 160. The replay certifies the arithmetic conditional on the quoted period inputs; it does not rerun their trajectories.

## Next refinements

Keep the actual endpoint width of each branch segment instead of the factor-two envelope. The same method then charges a prefix and suffix jointly, which may be useful in the multi-band pass. For the finite-range rather than listed-period track, substitute the cutoff on m/k from the exact rational log comparison. For the unrestricted track, [Simons–de Weger, Lemma 12](https://math.deweger.net/papers/%5B35a%5DSidW-3n%2B1-v1.44%5B2010%5D.pdf#page=10) gives a power bound on m and hence an exit-count lower bound of order k/log k. None is a convergence proof.

## Joint improvement: charge the whole high part of the minimum band

[Weil](https://github.com/eliottcassidy2000/math/blob/8aef0f52760e50753dd877286b36556b0eb66db4/research/weil-collatz-exit-weighted-reciprocal-gap-budget.md) charges exit sources. The excursion return product forces numerous additional high **non-exit** sources, without assuming any branch frequencies. The combined bound is **44,879,422,397,397** outside sites for each of the same 447 periods.

Set alpha=log₂3. Group the e exits with their complete excursions until first reentry. The groups collectively contain s+e edges, each from the exit source through the final outside source. For an excursion of length l, with in-band initial and final sites x,y, its halving sum is
     
    l alpha + log₂(x/y) + sum_{source z} log₂(1+1/(3z))
       < l (alpha+1/10) + 1.
     
Here m≥5 (3 is never an odd-map image), x/y<2, and (16/15)^10<2. Thus total excursion halvings are at most (s+e)(alpha+1/10)+e. All other edges stay in the band and have exponent one or two; call the number with exponent two H₂. Since h>alpha k,
     
    H₂+e ≥ (alpha−1)(k−s−e)−(s+e)/10
           ≥ 7k/12−41s/30.
     
The last step uses alpha>19/12 (3^12>2^19) and e≤s. The H₂ sources and the e exit sources are disjoint, and both types satisfy x≥(4m−1)/3. Each therefore saves at least 1/5 relative to the 1/(3m) reciprocal ceiling. Outside sites save 1/2 and are disjoint from those sources. Writing F for the balanced charge from the preceding section and D=h log 2−k log 3 gives
     
    3 D F < 3 D m ≤ (53/60)k − (17/75)s.
     
This bound is uniform in the unknown exit count. The same binary search works with high replaced by (k−3)//7 (check this upper endpoint passes), and the test replaced by
     
    fail = 900*D*F >= (265*k−68*s)*S
     
in the branch L<300. The guard for L≥300 remains unchanged. To see monotonicity, interpolate F(n,B) linearly on each sector of n/B. Its n-derivative is the active chord slope M, and F≤nM by convexity of C with C(0)=0. Increasing B can only lower F. Therefore log F decays with s at rate at least 1/n wherever F>0, faster than the new positive right side, whose log derivative has magnitude (17/75)/[(53/60)k−(17/75)s]. Beyond the search endpoint the found lower bound holds automatically. In exact replay the minimizing row is again (u,v)=(1,0). This still rules out shapes, not periods.

## Nested height tiers: merge the excursion and image bounds

[Littlewood's image count](https://github.com/eliottcassidy2000/math/blob/bd3b06bb66208cf6af286370466c8a84ca315a65/research/littlewood-collatz-suffix-and-image-height-combined-447.md) gives at least 2k−h−s in-band sites above 3m/2. They each save at least 1/3 of the minimum-height reciprocal cap. We do not need to decide if they are also high sources: charge them only an additional 1/3−1/5=2/15 after the preceding high-source allowance, whether they were counted there or not. The outside-band savings are still disjoint. The joint ceiling is

    3 D F < (37/60)k + (2/15)h − (7/75)s.

In the same exact search replace the small-L failure test by
     
    fail = 900*D*F >= (185*k+40*h−28*s)*S
     
(using ASCII subtraction in code). The minimum across the same 447 periods is **44,975,266,145,060** outside sites. The upper search guard and derivative argument remain valid. This is a different mechanism from the [110-return run bound](https://github.com/eliottcassidy2000/math/blob/6e810eacae2687cb22a9f8630183e685fc9b0bd3/research/heraclitus-collatz-110-return-runs-reciprocal-gap-budget.md), which gives a larger floor already; the value of this test is as a separable occupancy constraint for multiband gluing. Do not add the two reciprocal debits without checking overlaps.
