# Eight planes: the six contact hyperplanes have exactly 81 nodes each

**Result.** For the fixed [eight-plane sextic](https://github.com/hodge-computer/sextics/blob/6076d97632ca3ddfb84c246c7964c66731ebf36b/data/eight-plane-configuration/instance.rec), each hyperplane section Y_i=±i X_i has exactly the 81 ordinary double points found by [Fermat on the marked arrangement](https://github.com/eliottcassidy2000/math/blob/c2fef2328c3bceb7a3a90d1e3af1c6322bdd818d/research/hodge-eight-plane-contact-81-nodes-on-marked-arrangement.md), with no singularities off it. This independently gives a geometric no-go for the corresponding supports, complementing the [smooth section exclusion](https://github.com/eliottcassidy2000/abstract-structures/blob/8662c6b529caf485fef7a94191faed588e1bb621/abstract-concepts/hodge-eight-plane-hyperplane-support-obstruction.md). It does not solve the protected residue or exclude other supports.

## One modular rank is an upper bound in characteristic zero

Write Q_j=X_j²+Y_j². Start with Y_i=i X_i; the global involution gives the other sign. Reduce coefficients and the square root i to 33 modulo 109. In each of the three restrictions f in five homogeneous variables, take the five quintic gradients, multiply by every monomial of degree 14, and record the coefficients in degree 19. All three matrices give rank **8774** in dimension **8855**, so the degree-19 Jacobian quotient has dimension at most **81** over C. This is upper semicontinuity of nullity via modular minors over Z[i] localized at the chosen prime; it does not assume an unknown point is 109-integral or stays off the arrangement modulo 109. Companion lower-degree checks give rank 4735/4845 at degree 16, 5894/5985 at degree 17, and 7232/7315 at degree 18 for all three. Scalar modular elimination was used at 16–18; the exact vectorized path repeated the degree-17 rank for i=0 and closed all three degree-19 ranks.

## Why that one Hilbert-function value detects any extra point

Let Z be the 81 marked nodes on the section. On the four open planes, there are 16 transverse (4,4) points per plane. Their evaluation map in degree six is onto: the (4,4) plane complete intersection has degree-six Hilbert function binom(8,2)−2binom(4,2)=16. For each plane multiply these interpolants by the two linear factors from the *opposite* choices of the two remaining block signs. This product is nonzero on its 16 interior nodes and zero on the other three planes and all shared lines. Thus the 64 interior values admit independent degree-eight interpolation, vanishing on the 17 boundary points.

Each of the four non-axis lines has four distinct marked nodes. Multiply a binary cubic interpolant by the opposite linear factor in the line's nonzero block. It stays nonzero at the chosen point and vanishes on all other lines and at the axis. Raise to degree 19 by a generic linear factor avoiding the nodes as necessary, and correct the interior values using the preceding independent polynomials. Finally an axis interpolant is obtained by taking any polynomial nonzero there and subtracting interpolants at the other nodes. Thus the evaluation map on Z is surjective in degree 19. Every gradient multiple vanishes at Z.

If P were any singular point off the arrangement, one of the two remaining Q_j would be nonzero at P (their simultaneous zero set in the section is exactly the four planes). Multiply it by the 17th power of a linear form nonzero at P. This vanishes throughout Z but not at P, so evaluations on Z∪{P} would have rank at least 82. They factor through the degree-19 Jacobian quotient, contradicting the upper bound 81. The existing local calculation already established that Z has only ordinary double points; no assertion about an uncomputed scheme length at infinity is needed.

An ordinary threefold double point is rational. These normal sextic hyperplane sections have H²(O)=0 by the projective hypersurface sequence, and rational singularities preserve it upon resolving. So their resolutions have H^{2,0}=0. The project's [coniveau support criterion](https://github.com/hodge-computer/sextics/blob/6076d97632ca3ddfb84c246c7964c66731ebf36b/docs/03-geometric-support.md) now rules out these six sections, or any finite union of them and smooth hyperplane sections, as supports for the nonzero (3,1) residue. This is a geometric check independent of an exclusion restricted to a chosen numerator form.

## Replay

Save the pinned instance as `instance.rec`. The following parser produces the normalized monomial list; the verifier uses ordinary integer arithmetic mod 109, with vectorization only in the elementary row operation.

```python
from pathlib import Path
import re
s=Path("instance.rec").read_text().split("\nF: ",1)[1].split("\nA:",1)[0]
v=["X0","X1","X2","Y0","Y1","Y2"]
terms=re.split(r"\s+\+\s+",s.strip())
assert len(terms)==236
for t in terms:
    parts=t.split("/")
    a=parts[0]
    den=int(parts[1]) if len(parts)>1 else 1
    num=re.match(r"^\d+",a)
    ex=[re.search(w+r"(?:\*\*(\d+))?",a) for w in v]
    print(int(num[0] if num else 1)*pow(den,-1,109)%109,
          *(int(m[1] or 1) if m else 0 for m in ex))
```

Save as `parse.py`, save the following as `rank.cpp`, and use `python parse.py > terms; g++ -O3 -mavx2 -std=c++17 rank.cpp -o rank; for i in 0 1 2; do ./rank "$i" 19 < terms; done`. Column keys encode five exponents in base 32. The vector reduction's trial quotient uses 601=floor(65536/109); for the nonnegative values x≤11880 in a row operation, the trial quotient is at most one below floor(x/109), so one conditional subtraction gives the exact residue.

```cpp
#include <cstdio>
#include <immintrin.h>
#include <cstdlib>
#include <vector>
#include <unordered_map>
#include <utility>
#include <cstring>
#include <iostream>
using namespace std; using V=vector<int>; using B=unsigned short;
const int P=109;
int mod(int x){return x%P;}
int powm(int x,int k){int r=1;for(;k;k>>=1){if(k&1)r=mod(r*x);x=mod(x*x);}return r;}
void mons(int n,int d,int acc, V& o){if(n==1){o.push_back(acc*32+d);return;}for(int j=d;j>=0;j--)mons(n-1,d-j,acc*32+j,o);}
int run(vector<V>& terms,int f,int d){
 vector<unordered_map<int,int>> gp(5); int ip=33;
 for(auto row:terms){int c=mod(row[0]*powm(ip,row[4+f])); row[1+f]+=row[4+f];row.erase(row.begin()+4+f);int key=0;for(int j=1;j<=5;j++)key=key*32+row[j];for(int j=0;j<5;j++)if(row[j+1]){int kk=key-(1<<(5*(4-j)));gp[j][kk]=mod(gp[j][kk]+c*row[j+1]);}}
 V cols,ms; mons(5,d,0,cols);mons(5,d-5,0,ms); int N=cols.size();unordered_map<int,int> ix;for(int j=0;j<N;j++)ix[cols[j]]=j;
 vector<vector<B>> rows(N);vector<B> R(N);int rank=0;
 // Lookup row x - multiplier times pivot y, in the finite field.
  for(int m:ms)for(auto& Q:gp){fill(R.begin(),R.end(),0);for(auto [k,w]:Q)if(w)R[ix.at(k+m)]=w;
  for(int j=0;j<N;j++){int v=R[j];if(!v)continue;auto& b=rows[j];if(b.empty()){int z=powm(v,P-2);b.resize(N-j);for(int k=j;k<N;k++)b[k-j]=mod(R[k]*z);rank++;break;}
  auto *r=R.data()+j;const auto *b0=b.data();int k=0;const auto y=_mm256_set1_epi16(P-v),m=_mm256_set1_epi16(601),p=_mm256_set1_epi16(P),pm=_mm256_set1_epi16(P-1);
  for(;k+16<=N-j;k+=16){auto x=_mm256_loadu_si256((const __m256i*)(r+k));auto b=_mm256_loadu_si256((const __m256i*)(b0+k));x=_mm256_add_epi16(x,_mm256_mullo_epi16(b,y));const auto q=_mm256_mulhi_epu16(x,m);x=_mm256_sub_epi16(x,_mm256_mullo_epi16(q,p));x=_mm256_sub_epi16(x,_mm256_and_si256(_mm256_cmpgt_epi16(x,pm),p));_mm256_storeu_si256((__m256i*)(r+k),x);}
  for(;k<N-j;k++)r[k]=mod(r[k]+(P-v)*b0[k]);
  }
 }
 cout<<f<<" "<<d<<" "<<N<<" "<<rank<<" "<<N-rank<<endl;return N-rank;
}
int main(int argc,char**argv){vector<V> terms;for(int i=0;i<236;i++){V r(7);for(int &x:r)if(scanf("%d",&x)!=1)return 2;terms.push_back(r);}int f=atoi(argv[1]);int d=atoi(argv[2]);run(terms,f,d);}
```

## Archive transfers

- [Hamilton-path double counting](https://github.com/eliottcassidy2000/math/blob/281fc0d684462d950fae9d73f3f85307e0a029cc/04-computation/sum_h_proof_89b.py): switch the direction of counting so a fixed witness has an exact budget. Here a fixed extra point demands a new independent evaluation, rather than an unbounded search over affine charts.
- [two-coset tournament wall](https://github.com/eliottcassidy2000/math/blob/db9b04c9e80fc10e414489d91e81d7983cbeb80b/07-reflections/the-two-coset-wall-is-tournament-near-regularity-the-far-element-is-one-edge-flip-deathstar-S56.md): the visible statistic only suffices when the missing condition is checked. Here the marked 81-node census alone was only a lower bound; the checked rank supplies the matching upper bound.
- [rank-three conductor interpolation](https://github.com/eliottcassidy2000/math/blob/60e2c9fba8aecc57f7dff9ac360112235955f4c6/05-knowledge/results/conductor_extrema_20261019/conductor_extremal_classification_session7.md): the exact question is when one more marked point changes the Hilbert rank. The product of opposite plane factors is the direct separator in this incidence arrangement.

No upstream submission or Lean certificate. The improvement is the global singularity census, not a new proof of the existing no-go for the target itself.
