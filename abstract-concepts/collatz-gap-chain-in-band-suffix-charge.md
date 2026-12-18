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
