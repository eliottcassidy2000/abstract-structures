# A uniform multiplicity bound at a physical Collatz endpoint

Let T(x)=(3x+1)/2 on odd x and x/2 on even x. Fix t≥1, 1≤q≤t, b=t−q, and a positive integer z. Write N(t,q,z) for the number of positive x arriving at z at time t with exactly q odd steps. Returns, cycles, and arbitrary initial halvings are allowed.

**Claim.** Uniformly in all the parameters,

    N(t,q,z) ≤ min(2^b, 13000 (157/100)^b).
    Σ_{q: 7q≥4t} N(t,q,z) ≤ 36000 · 2^(7t/25).

The exponential improvement concerns large b and a fixed endpoint. It does not bound the number of endpoints. The proof counts physical starts, not inverse words averaged over one residue period.

**Transfer principle.** A sum of nonnegative ordered contributions can be cut at a maximizer after a small exponential tilt. Before the cut this forces geometric decay when read backwards. After the cut interpolate the tilt with a hard bound on the remaining resource. This is useful when an interval on one side of the cut can be counted by its length, while the other side requires a weighted enumeration of paths. It differs from the [earlier tilted endpoint convolution](https://github.com/eliottcassidy2000/math/commit/03e37b81aba9a4fe70af5ce2fb12328fa9e95e42): here the maximizing index depends on the actual path, not solely the target. Without control of the remaining resource the tilt would allow growth rather than give a summable bound.

## 1. A cut at the largest tilted contribution

Number odd steps from 1. Let b_i be the number of even steps before odd step i, so it occurs at zero-based time j_i=i−1+b_i. Put d_i=2^(b_i)(2/3)^i. The affine formula is

    x = 2^t z / 3^q − (1/2) Σ_{i=1}^q d_i .

The correction is strictly between 0 and 2^b, proving the elementary bound by counting integers. Choose the first maximizer i of d_i/(10/9)^i. Put K=floor(3b/5).

**Late cut i>K.** For j≤i we have d_j≤d_i(9/10)^(i−j). Their sum is ≤10d_i. The remaining sum is ≤2·2^b(2/3)^i. All late starts, together, are in the same interval ending at 2^t z / 3^q of length at most 6·2^b(2/3)^(K+1). The number is at most 1 plus that length. There is no union cost per late index.

**Early cut i≤K.** Fix i and r=b−b_i. Write v=T^(j_i)(x), the odd integer just before that step. The suffix starts with an odd step. Applying the same affine formula to the suffix gives

    v = 2^(t−j_i) z / 3^(q−i+1) − (1/3) Σ_{k=0}^{q−i} (d_{i+k}/d_i).

Each ratio is at most both (10/9)^k and 2^r(2/3)^k. Their weighted geometric mean with weights 3/4 and 1/4 bounds it above by

    2^(r/4) · (2000/2187)^(k/4) ≤ 2^(r/4) · (49/50)^k.

So the number of possible v is at most 1+(50/3)2^(r/4) ≤ 18·2^(r/4). The tilt is why the suffix costs no factor growing with q. It is a proof parameter, not a physical assumption about the trajectory.

## 2. Charge the prefix backwards from v

The i−1 previous odd sites are obtained by taking odd predecessors (2^e y−1)/3 of the current odd site y, for legal integers e≥1. A legal choice spends e−1 even shortcut steps. All but the last predecessor must be units modulo 3; the very first odd site in forward time is allowed to be divisible by 3. After the inverse steps the initial number of halvings is determined by the known prefix budget b_i. If i=1 the initial value is just 2^(b_i)v.

Give each choice weight (5/7)^(e−1). For unit parents take V on unit classes modulo 729 with maximum/minimum ≤6, zero off the units. Section 4 verifies the following inequality for every lift y mod 2187:

    Σ_{e≥1, 2^e y ≡ 1 mod 3} (5/7)^(e−1) V((2^e y−1)/3)
       ≤ (603/500) V(y).

The modulus 2187 is necessary in this verification to read the child modulo 729. We use the worst lift, not the average lift. Iterating the inequality bounds the total weight of any j successive unit-preserving steps by 6 M^j, M=603/500. For the final unrestricted step the sum of all weights is at most 7/2. Thus for a fixed v there are at most

    21 M^(i−1) (7/5)^(b−r)

admissible prefixes. Indeed each prefix with spend ≤b−r contributes weight at least (5/7)^(b−r), and leftover initial halvings create at most one start. This also bounds the case i=1. If v is not a unit and i>1 there are no such prefixes.

## 3. Sum, without a polynomial loss

Summing the early estimate over r from 0 to b uses ratio 2^(1/4)·5/7 < 6/7. Summing over i=1,…,K gives at most M^K/(M−1). The total early cost is therefore bounded by

    [18·21·7/(M−1)] (7/5)^b M^K.

Both (7/5)M^(3/5) and 2(2/3)^(3/5) are <157/100. Combining with the late estimate gives the stated 13000 constant. For 7q≥4t, b≤3t/7. A geometric sum over b costs at most 157/57 times the maximum bound, and (157/100)^75 < 2^49 proves the second claim.

**Scope.** This strengthens the carry-interval argument on common-hit profiles. It makes no restriction to the chosen winner in a profile, in contrast to the winner-based interval count in [Plasma's endpoint analysis](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/profile_endpoints.tex#L451-L475). It does not prove descent or an asymptotic density, or transfer a rare-event estimate to all growing clocks without a count of the possible endpoints.

## 4. Exact certificate (standalone Python 3)

The first loop only proposes an integer table. All inequalities are verified by integer or rational arithmetic afterwards. For e>90 the total discarded weight is at most (7/2)(5/7)^90. The numerator adds this entire tail times max V, rounded up. The floating point ratio printed last is diagnostic only.

```python
import math
M=729
Y=[y for y in range(3*M) if y%3]
a=7/5
r=5/7
table=[[(v,r**(e-1)) for e in range(1,91) if (z:=y*pow(2,e,3*M)%(3*M))%3==1 and (v:=(z-1)//3)%3] for y in Y]
v=[int(y%3!=0) for y in range(M)]
for _ in range(90):
 w=[0]*M
 for y,L in zip(Y,table):
  w[y%M]=max(w[y%M],sum(v[j]*p for j,p in L))
 t=max(w);v=[x/t for x in w]
V=[round(x*10**8) for x in v]
Q=7**90
def num(y):
 return sum(5**(e-1)*7**(91-e)*V[(u-1)//3] for e in range(1,91)if (u:=y*pow(2,e,3*M)%(3*M))%3==1)+(5**90*7*max(V)+1)//2
from fractions import Fraction as F
assert min(V[y] for y in range(M) if y%3)*6 >= max(V) > 0
assert all(V[y]==0 for y in range(0,M,3))
assert all(500*num(y) <= 603*Q*V[y%M] for y in Y)
assert F(2000,2187) < F(49,50)**4
assert (F(7,5)**5*F(603,500)**3 < F(157,100)**5)
assert (2**5*F(2,3)**3 < F(157,100)**5)
assert F(157,100)**75 < 2**49
print(len(Y),"rows passed",max(num(y)/(Q*V[y%M]) for y in Y))
```

The check passes all 1,458 unit rows. The largest diagnostic ratio including the tail is about 1.205594, below 1.206.
