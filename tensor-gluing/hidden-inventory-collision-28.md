# Why the hidden inventory collision occurs at 28

The [28-port collision](https://github.com/eliottcassidy2000/math/commit/1f5915af62a45bb088971e49bff84a6009b18877) sits in an exact family. At binary depths 0,1,2, let (x,y,z) count cycles of lengths 1,2,4. Put M=x+y+z and N=x+2y+4z. For y,z>0 the entire sequence of additive groups of hidden powers at all precisions is determined by C=zM and D=yM+z(N−2z). The first power mod 2 is (Z/2)^D. At precision at least two it is (Z/4)^C plus (Z/2)^(D−C). The second power mod 2 is (Z/2)^C, from the path 0→1→2; it vanishes at precision at least two, and all higher powers vanish. These follow from the [block formula](https://github.com/eliottcassidy2000/math/commit/88bf9cc9de6400a4ef86a4b2a0355b34cdf238b3): the first power at cutoff h and target d has cyclic summand length min(k,d−h); the second power requires two strictly rising steps.

**Equal-middle collision theorem.** Fix y>0. There are distinct inventories with this same y and same N sharing all reads precisely when they have N=7y and the form
```
(y−4t,y,y+t)  versus  (y+4t,y,y−t),   1≤t≤y/4.
```
Indeed let the two different final counts be z and w. At fixed N,y we have M=N−y−3z. Equality of C gives N−y=3(z+w). Equality of D gives N−2(z+w)=3y. Hence z+w=2y and N=7y, giving the family. Conversely the same equations force C and D equal. The first equal-middle collision is y=4,t=1,N=28. One fixed test port detects it immediately: the mod-2 mixed volume sees 9 versus 7 nonfixed cycles (see [test-port formula](unmarked-hidden-volume-inverse.md)).

**Finite minimality over all binary inventories.** Exact enumeration of all binary power partitions through 28 ports, using the clipped itinerary recurrence, found no smaller collision. Through 28 ports depths are at most 4. For every k≥4 the first-power type stabilizes; every power r≥2 then vanishes because its cost is at least rk−4≥k. Powers r≥5 always vanish. Code-independent replay:
```
for N in 1..28:
  seen = {}
  for x in nonnegative vectors with sum(x[d]*2^d,d=0..4)==N:
    key = []
    for k in 1..4:
      for r in 1..4:
        counts = [0]*k
        for h in 0..4:
          best = [k]*5; best[h]=0
          repeat r times:
            next = [k]*5
            for i<j with x[j]>0:
              next[j] = min(next[j], best[i]+max(0,k-j+i))
            best=next
          for j with best[j]<k:
            counts[k-1-best[j]] += x[j]*sum(x[h:])*(1 if h==0 else 2^(h-1))
        append counts to key
    check key against all previous vectors at this N
```
The recursion allows unoccupied starting cutoffs but only occupied targets. It counts cyclic summands, not just group volume. The first collision is the pair above. This compares the isolated additive groups and does not require their inter-precision reduction maps to agree.
