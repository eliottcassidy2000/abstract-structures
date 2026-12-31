# When a weighted cover needs a third certificate

**Object.** A family of finite sets of primes. A feasible bank meets every set, but there may be additional constraints. Compare two banks by injection: U is cheaper than V if its members can be assigned distinct members of V, each at least as large. This is equivalent to comparing the counts of primes above every threshold, by matching largest first. Hence such an injection works simultaneously for every nonnegative nondecreasing cost per prime. Conversely a failed threshold gives a separating step function. This is stronger than minimizing cardinality, sum or log-product.

**Exact example.** For the row-174 prime-gap model below the common set of 17 primes is

    11 13 17 19 23 29 37 43 71 89 131 157 569 1319 2683 3593 7757

Append one of three lists:

    A: 337,383       B: 53,107,199       D: 31,199,337.

The twenty-two tapes below reduce the unrestricted increasing-cost problem to exactly these three choices. In addition to the two complete runs in the appendix I ran the same scan on D:

    ./scan 23 11 13 17 19 23 29 37 43 337 71 89 131 157 199 569 1319 2683 3593 7757 31
    last=173 site=5418149 peak=44318 keys=72720022 edges=80749526

**Proof.** Number the clauses as in the lower certificate below. Only six pair-intersections are nonempty and each has one element. Use the first twenty, then numbers 21 and 22.

* Without 337, B is cheaper: pay each separate minimum in the first twenty.
* With 337 and 383, A is cheaper: pay 337 for 13 and 20, 383 for 14 and 21, and the separate minima of the other first-twenty clauses.
* With 337 but not 383, clause 21 needs 53, a private prime ≥61, or 31. In the first two cases B is cheaper: charge the new prime for 53, and 337 for 107.
* With 31 and 17, D is cheaper: pay 31 for 21, 17 for 19 and 22, 337 for 13 and 20, and the remaining first-twenty minima.
* With 31 but not 17, clause 22 needs a prime ≥401. A is cheaper: match its 17,29,383 into 31, a payer ≥199 for clause 14, and that ≥401, respectively. The 337 and remaining separate minima fit as before.

All matchings are injective by the intersection list. This proves the reduction even if additional constraints exist, because A,B,D each meet the full constraints by the exhaustive scanner. None of the three can be dropped. A wins by cardinality (and uniquely by product); B uniquely by sum. For D assign weights 1 through 31, 10 above 31 through 337, 100 above 337. After subtracting the common contribution, the prices are 110,30,21 for A,B,D respectively. Adding p/(1000(1+p)) makes the weights strictly increasing without changing the winner. D cannot improve on B when the cost is increasing convex in log p: the pair 337,31 has both larger maximum and larger product than 107,53, so its descending logarithms weakly majorize the other pair. The third choice is precisely what the convex restriction can conceal.

This transfers the distinction in [the earlier CRT period example](https://github.com/eliottcassidy2000/math/commit/0084832562ebdce0062094cf7500c8222f9994aa) from particular price functions to an entire order on covers. It does not equate the prime pattern there with the position filters here. Next test: which crossing clauses are forced when the first binary depth itself changes?

---

## Appendix: exact row-174 guard frontier at 8,388,608 half-gaps

## Finite result

Write P[0]=3 and continue through consecutive odd primes up to P[2²³]=148948157. The depth-zero tape is g[i]=(P[i+1]−P[i])/2. An alternative positive integer tape preserves each parity and each dyadic ceiling (the least power of two ≥g[i]). Its cumulative positions start at 3 and advance by twice the alternative entries. A guard prime rejects a multiple of itself except the prime itself. Always impose 3,5,7. Count only extra primes. No final pin, indexed reads, displacement cap, bound on guard size, or restriction on the number of simultaneous edits is imposed.

A bank succeeds if every surviving tape has row 174 binary, iterating ordinary adjacent absolute differences. The actual tape has value 2 at row 173 with rightmost gap index 5418149; binary rows stay binary, so no earlier common row is possible.

| Extra prime set | Count | Sum | Largest |
|---|---:|---:|---:|
| A = common set plus 337,383 | 19 | 17,281 | 7,757 |
| B = common set plus 53,107,199 | 20 | 16,920 | 7,757 |

The 17 common primes are 11,13,17,19,23,29,37,43,71,89,131,157,569,1319,2683,3593,7757.

These are the **only nondominated (count,sum) pairs**. Each row's set is unique at that cost. A also uniquely minimizes the product, and both attain the least possible maximum. For sum plus λ times count, λ≥0, B wins below 361, A above 361, with a tie exactly there. This is a finite robustness theorem, not a proof for unrestricted primes or an infinite row assertion.

Building blocks: [Cauchy's depth-177 witness](https://github.com/eliottcassidy2000/each-problem/commit/9272a856f0d36c0858a2f227a2cdd468159ec373), [the forced pair](https://github.com/eliottcassidy2000/each-problem/commit/919a608b2b68e3d05dad8c1166846c0e7f906517), [the twelve-bank replay](https://github.com/eliottcassidy2000/each-problem/commit/2412342cbb413d5cd5dcb1189ba023bfefd0f82d), and [Euclid's overlap at 337](https://github.com/eliottcassidy2000/each-problem/commit/6a84f3380e8cdcd8e17c0437f64884b18543701a). The twenty-two explicit tapes below suffice for all lower bounds. The upper bounds require a separate, complete scan.

## Lower certificate

For witness i let Fᵢ be all primes dividing a replaced position properly. Unchanged primes cannot be rejected. Each tape passes the baseline yet has a recorded row-174 value >1. Hence any successful bank must meet each Fᵢ. All pairwise intersections are empty except:

    13–20: 337    13–21: 53    14–21: 383
    15–22: 401    19–21: 31    19–22: 17

Every displayed intersection is a singleton. In particular, in the first twenty sets the only overlap is 337 between 13 and 20. Their separate minima 53 and 107 cost 160, less than 337. Thus at least 19 primes are needed, with sum at least the sum of the first twenty minima, 16,920. Equality in sum forces B. Set 7 is {7757,15749}.

At count 19 the shared 337 is compulsory. Otherwise the first twenty require twenty separate primes. The cheapest transversal of the first twenty at count 19 costs 16,920−53−107+337=17,097. To meet set 21 with no spare slot, the 53 of set 13 is no longer available; one must use 383 in set 14 or 31 in set 19. Using 383 rather than 199 costs 184 more. Using 31 rather than 17 forces 401 in set 15 to meet set 22, costing at least (31−17)+(401−29)=386 more. Thus the lower bound at count 19 is 17,281 and equality forces A.

The same comparison is multiplicative. With 337, the least product for the first twenty is raised by 383/199 for A, less than (31/17)(401/29) or the factor ≥11 of an extra slot. Without 337 the first twenty alone cost at least the product of B, larger than that of A because 53·107·199 > 337·383. No small-prime cutoff is assumed.

### Python 3 replay

Each line starts with the rightmost zero-based gap index. The remaining pairs are cumulative position index and replacement value. All other positions retain the actual prime. This checks all changed gaps, the full cone for each witness, the complete intersection graph and the minima.

```python
from math import gcd,prod,isqrt
from itertools import combinations
from array import array
import sys
limit=151000000
b=bytearray(b'\1')*limit
for i in range(2,isqrt(limit)+1):
 if b[i]:b[i*i::i]=b'\0'*((limit-1-i*i)//i+1)
P=array('I',(i for i in range(3,limit,2) if b[i]))
assert P[1<<23]==148948157

cases="""1319975 1319943:20831327
6315129 6315030:110216921
1320023 1319937:20831227
6315129 6315033:110216959
6957892 6957877:122165039
6312437 6312279:110164973
6957888 6957875:122164981 6957876:122164993
6957888 6957863:122164627
1319947 1319937:20831231
5187966 5187965:89465741 5187966:89465773 5187967:89465839
1094419 1094420:17051899 1094421:17051911 1094422:17051929
7021269 7021265:123346231 7021266:123346243 7021267:123346261
5187966 5187965:89465729 5187966:89465749
7595484 7595434:134065697 7595435:134065703 7595436:134065733
6958010 6957878:122165047 6957879:122165051 6957880:122165081 6957881:122165089
7811499 7811486:138113879 7811487:138113917 7811488:138113939 7811489:138113951 7811490:138113971 7811491:138113977
7642519 7642518:134944339 7642519:134944357 7642520:134944547 7642521:134944559 7642522:134944597 7642523:134944603
1319947 1319942:20831303 1319944:20831537
2858116 2857959:47465459 2857960:47465479 2857961:47465497 2857971:47465681 2857972:47465711 2857974:47465801
5354204 5354061:92510809 5354066:92510881 5354067:92510927 5354068:92510947 5354075:92511227
1320023 1319945:20831561 1319946:20831597 1319955:20831753
1319975 1319944:20831521 1319945:20831549 1319955:20831749"""
banks=[]
def apex(r,d,k=174):
 def at(i):return d.get(i,P[i])
 v=[(at(j+1)-at(j))//2 for j in range(r-k,r+1)]
 for _ in range(k):v=[abs(x-y)for x,y in zip(v,v[1:])]
 return v[0]
print("base row 173:",apex(5418149,{},173))
def divisors(x):
 n=x;f=set()
 for p in range(2,isqrt(x)+1):
  while n%p==0:n//=p;f.add(p)
 if n>1 and n<x:f.add(n)
 return f
for line in cases.splitlines():
 r,*a=line.split();r=int(r)
 d=dict(tuple(map(int,item.split(':')))for item in a)
 assert all(0<i<(1<<23) and x!=P[i] and gcd(x,105)==1 for i,x in d.items())
 for j in set(d)|{i-1 for i in d}:
  g=(P[j+1]-P[j])//2
  h=(d.get(j+1,P[j+1])-d.get(j,P[j]))//2
  assert (g-h)%2==0 and h>0 and (h-1).bit_length()==(g-1).bit_length()
 assert apex(r,d)>1
 F=set().union(*(divisors(x) for x in d.values()))
 banks.append(F)
 print(len(banks),r,apex(r,d),min(F))
print([(i+1,j+1,banks[i]&banks[j]) for i,j in combinations(range(len(banks)),2) if banks[i]&banks[j]])
print(sorted(map(min,banks[:20])),sum(map(min,banks[:20])))

assert apex(5418149,{},173)==2
assert [(i+1,j+1,banks[i]&banks[j]) for i,j in combinations(range(22),2) if banks[i]&banks[j]]==[(13,20,{337}),(13,21,{53}),(14,21,{383}),(15,22,{401}),(19,21,{31}),(19,22,{17})]
assert sorted(map(min,banks[:20]))==[11,13,17,19,23,29,37,43,53,71,89,107,131,157,199,569,1319,2683,3593,7757]
assert banks[6]=={7757,15749}
assert [min(banks[i-1]) for i in (13,14,15,19,20)]==[53,199,29,17,107]
```

## Upper certificate

A state of the cumulative positions is the displacement z in units of four. Choosing h instead of g changes z by (h−g)/2. The backward 105-bit masks are an optional pruning: at each index retain residues coprime to 105 with a possible next residue. The first two gaps are forced, reaching 7, and the next position is already >7. The forward pass enumerates the exact allowed displacements and a backward pass removes those with no full continuation. There is no imposed final displacement.

For each such displacement keep the right edge of the absolute-difference triangle through depth 174. Its parity is fixed at each index by the original gap parities, since subtraction and absolute difference both reduce to XOR modulo 2. Retain the edge only up to and including its deepest nonbinary value. Its remaining entries are exactly the known parity bits. Thus truncation is reversible. When the incoming new value and all unused previous entries are binary, all further updated entries are binary. States with equal displacement and equal retained edge have identical continuation options and identical future edges. This proves the induction for merging states, without assuming independence or restricting the width of a disturbance.

The two full runs reached the final index and printed these final lines. A resource-cap exit or an earlier partial log is not a certificate. An edge counted under “edges” is a transition before merging, not a count of tapes.

```text
A: last=173 site=5418149 peak=96753 keys=88598466 edges=99255754
B: last=173 site=5418149 peak=36635 keys=75358828 edges=83789588
```

Save the following as scan.cpp. Run on a 64-bit system, with assertions enabled:

```sh
g++ -std=c++17 -O3 scan.cpp -o scan
./scan 23 11 13 17 19 23 29 37 43 337 71 89 131 157 383 569 1319 2683 3593 7757
./scan 23 11 13 17 19 23 29 37 43 53 71 89 131 157 199 569 1319 2683 3593 7757 107
```

The first 23 is the logarithm of the tape length. The other 23 is a prime guard. The executable is for these two specified runs. The observed largest absolute forward displacement in units of four was 45; this is measured, not imposed. Every position and edge value in these scans fits the stated storage.

```cpp
#include <string>
#include <unordered_set>
#include <array>
#include <algorithm>
#include <cassert>
#include <numeric>
#include <vector>
#include <cstring>
#include <cstdio>
#include <cstdlib>
using namespace std;
int main(int argc,char **argv){
 const int N=1<<atoi(argv[1]);
 vector<int> p;vector<bool>b(151000000,false);
 for(int x=3;(int)p.size()<=N;x+=2)if(!b.at(x)){
  p.push_back(x);if(1LL*x*x<(int)b.size())for(int j=x*x;j<(int)b.size();j+=2*x)b[j]=true;
 }
 printf("lastprime %d\n",p.back());
 vector<vector<int>> A(N+1),D(N);
 for(int i=0;i<N;i++){
  int g=(p[i+1]-p[i])/2, u=1;while(u<g)u*=2;
  assert(u<=255);for(int h=u/2+1;h<=u;h++)if((g-h)%2==0)D[i].push_back((h-g)/2);
 }
 vector<int>guards;for(int j=2;j<argc;j++)guards.push_back(atoi(argv[j]));auto ok=[&](int v){for(int z:guards)if(v!=z&&v%z==0)return false;return v<=7||gcd(v,105)==1;};
 using M=__uint128_t;
 M u=0;for(int j=0;j<105;j++)if(gcd(j,105)==1)u|=M(1)<<j;
 vector<M>s(N+1);s[N]=u;
 for(int i=N-1;i>=3;i--){
  M c=0;for(int d:D[i]){int z=(p[i+1]-p[i]+4*d)%105;c|=s[i+1]>>z|s[i+1]<<(105-z);}s[i]=c&u;
 }
 A[0]={0};long m=0,t=0,unique=0,span=0,mx=0;
 for(int i=0;i<N;i++){
  vector<int>& w=A[i+1];
  for(int a:A[i])for(int h:D[i]){
   int z=a+h,v=p[i+1]+4*z;
   if(i>=2 && !((s[i+1]>>(v%105))&1))continue;
   if(ok(v))w.push_back(z);
  }
  sort(w.begin(),w.end());w.erase(std::unique(w.begin(),w.end()),w.end());assert(!w.empty());
  m=max<long>(m,w.size());t+=w.size();unique+=w.size()==1;span=max<long>(span,w.back()-w.front());mx=max<long>(mx,max(w.back(),-w.front()));
  if(i%131072==131071)printf("%d max=%ld sum=%ld pinned=%ld span=%ld abs=%ld end=%zu\n",i,m,t,unique,span,mx,w.size());
  if(t>85000000 || w.size()>30000)return 2;
 }
 for(int i=N-1;i>=0;i--){
   auto &w=A[i],&a=A[i+1];w.erase(remove_if(w.begin(),w.end(),[&](int z){for(int d:D[i])if(binary_search(a.begin(),a.end(),z+d))return false;return true;}),w.end());
   assert(binary_search(w.begin(),w.end(),0));
 }
 int best=0,len=0,pos=0,num=0;long cnt=0;
 for(int i=1;i<=N;i++){
   if(A[i].size()==1)len=0;else{++len;++num;cnt+=A[i].size()-1;if(len>best){best=len;pos=i;}}
 }
 printf("unfixed=%d extra=%ld longest=%d end=%d\n",num,cnt,best,pos);

 const int R=174;
 array<unsigned char, R+1> par={},nxt={},v={};
 using S=unordered_set<string>;
 vector<S> P(1);P[0].insert("");
 int maxk=-1,loc=-1,peak=0;
 long long total=0,edges=0;
 for(int i=0;i<N;++i){
  int g=(p[i+1]-p[i])/2, l=min(i,R);nxt[0]=g&1;
  for(int j=0;j<l;j++)nxt[j+1]=par[j]^nxt[j];
  vector<S> B(A[i+1].size());
  for(int r=0;r<(int)A[i].size();r++){
   int z=A[i][r]; assert(!P[r].empty());
   for(int d:D[i]){
    auto a=lower_bound(A[i+1].begin(),A[i+1].end(),z+d);
    if(a==A[i+1].end()||*a!=z+d)continue;
    S &C=B[a-A[i+1].begin()];
    for(const string &s:P[r]){
     ++edges;int len=s.size();
     int val=g+2*d;v[0]=val;int high=val>=2?0:-1;
     for(int j=0;j<l;j++){
      if(j>=len&&val<2)break;
      val=abs(val-(j<len?(unsigned char)s[j]:par[j]));v[j+1]=val;
      if(val>=2)high=j+1;
     }
     if(high>=174){static int last=-1; if(i!=last)printf("bad %d at %d\n",high,i);last=i;}
     if(high>maxk){maxk=high;loc=i;if(high>=120)printf("new %d at %d offset=%d\n",maxk,loc,z+d);}
     C.emplace((const char*)v.data(),high+1);
    }
   }
  }
  int sum=0;for(auto &s:B)sum+=s.size();
  if(sum>1500000){printf("state cost cap at %d\n",i);return 3;}peak=max(peak,sum);total+=sum;P.swap(B);par=nxt;
 }
 printf("last=%d site=%d peak=%d keys=%lld edges=%lld\n",maxk,loc,peak,total,edges);
}
```
