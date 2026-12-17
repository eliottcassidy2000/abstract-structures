# Gilbreath wheel: sharp locks for two extra primes on 17# and 19#

This extends [the one-prime transfer](https://github.com/eliottcassidy2000/math/blob/5cd1e0778ccbb03d3e0f20bc475bbf20dfeb2d4a/research/littlewood-gilbreath-one-large-extra-prime-exact-transfer.md) and independently replays [the two-prime 7#, 11#, 13# result](https://github.com/eliottcassidy2000/math/blob/9a07e8b2ee9f76ab56d6426919e86acfb6a9d2b5/research/gilbreath-two-large-extra-primes-exact-transfer-and-small-wheel-obstruction.md). It does not establish a statement about consecutive primes.

Let the sequence consist of the sieve primes themselves and all integers greater than 1 coprime to their product. Take the sieve primes through p plus two distinct primes q,r, both above the listed threshold. Starting at depth 0 with the gap row, its first row with entries 0 or 2 away from the leading entry is exactly depth L. The leading entry of every gap-fold row is 1.

| p | bare circular lock | worst single edit | L, worst double edit | threshold | example (i,d) | maximizing placements |
|---:|---:|---:|---:|---:|---:|---:|
| 7 | 14 | 15 | 24 | 124 | (46,1) | 1 |
| 11 | 15 | 27 | 40 | 220 | (129,1) | 2 |
| 13 | 21 | 36 | 44 | 268 | (1812,1) | 2 |
| 17 | 36 | 46 | 52 | 330 | (10829,13) | 4 |
| 19 | 40 | 55 | 62 | 420 | (10244,15) | 14 |

Here i is a zero-based index in the old circular gap list starting at residue 1. Delete the separators between gaps i and i+1 and between gaps i+d and i+d+1. The witness printed by the parallel program may be a different maximizer. The bounds on q,r are sufficient, not claimed minimal. Adjacent deletions stop being worst at 17# and 19#: they lock by 48 and 60, respectively. The smallest maximizing separator distances are 5 and 10, respectively. The runner prints both quantities.

## Proof of transfer and exhaustive reduction

Write D(g)_j=|g_j−g_{j+1}|. Away from the dependency intervals of the merged gaps, each folded row is a shifted copy of the unedited row. In a double deletion with d≥2, the merged gap indices in the new word are 0,d−1; at depth t their individual dependency intervals are [−t,0], [d−1−t,d−1]. In the second cone one compares against the single deletion of the second separator, translated using the first deletion's index shift. If d−1 exceeds the maximum of their two separate lock times, the intervals are disjoint through that maximum time, when all entries are binary; later interaction cannot unlock them. When d=1 the two deletions produce a single triple merge. This proves the scan cutoff and the sharper per-placement skip. The runner checks the remaining coupled cones with unedited left and shifted unedited right boundary values, retaining the full integer fold. At 19# this leaves 68,016,960 double-edit scans.

An entry at row L uses L+2 successive surviving sites. Any window of L+4 old-wheel sites spans at most the reported threshold (the maximum span of L+3 successive old gaps is used); such a window has at most one multiple of each extra prime, and so contains at least L+2 surviving sites. Thus each tail test sees at most two deletions. The finite initial scan extends to the first tail site plus L+1 old gaps, with every site scanned below q,r; it checks the prefix and seam and the leading entry at each depth. Beyond depth L, the alphabet {0,2} is closed under D and |1−b|=1 for b in that alphabet.

For sharpness, take the smallest input window of a nonbinary entry at L−1 on a maximizing edited tape. Assign each deletion present in the window to one of q,r. Translating by multiples of p# solves these congruences by CRT, and the strict diameter bound prevents further deletions by the assigned primes. If a deletion is absent from the window, choose the unused prime's translation residue to miss the full window (there are fewer old sites than that prime). Choose the translate above q and r, where neither sieve prime is retained. The same bad entry then occurs on every eligible augmented bank. Since a binary tail cannot become nonbinary, this also rules out all earlier lock times.

Small-wheel contrast: on the isolated 2# tape, two adjacent deletions turn three 2s into one 6. The next row has two 4s in a sea of zeros; subsequent rows are 4 times adjacent XOR. The rightmost 4 persists at every depth. For any prescribed finite depth the same CRT realization, with both primes larger than the dependency window, embeds that obstruction. This is a failure of a uniform binary-lock bound, not a leading-1 counterexample or a result about eventual lock of any individual fixed bank.

## Archive translations used
- [Marked projective Frobenius and tournament edges](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/05-knowledge/results/cauchy_tournament_dictionary_projective_frobenius_defect_20261211.md): keep old-index marks during CRT rather than trying to identify the edited word by an unmarked phase.
- [Rule 30 integral winding versus the mod-15 shadow](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/shannon_rule30_order15_integral_winding_entropy_20261211.md): track the amplitude; the 2# obstruction disappears upon dividing by two and reducing mod two.
- [Complex Hadamard row decks and the complement Gram test](https://github.com/ascendnoosphere/Stuff/blob/80eba2dbf934d773e6c0e06b559bfb1aab9b7b06/Dec11/RowDeck.tex#L196-L244): separate individually recoverable patches from their interaction, and test the coupled cone once the single-patch boundary no longer separates the two.

## Exact replay

Compile the C++ below with `g++ -O3 -march=native -fopenmp replay.cpp -o replay`; run `./replay 19 7`. No random sampling or primality assumptions beyond the fixed base list. The proof handles the extra primes symbolically.

```cpp
#include <bits/stdc++.h>
#include <omp.h>
using namespace std; using u8=uint8_t;
int main(int argc,char **argv){
 const int maxp=argc>1?atoi(argv[1]):19; const int minp=argc>2?atoi(argv[2]):7;
 constexpr int T=95;
 vector<u8> g{2};int W=2;
 for(int p:{2,3,5,7,11,13,17,19}){if(p>maxp)break;
  if(p>2){int s=1,v=0;vector<u8> b;b.reserve(g.size()*(p-1));for(int k=0;k<p;k++)for(unsigned x:g){s=(s+x)%p;v+=x;if(s){b.push_back(v);v=0;}}g.swap(b);W*=p;}
  if(p<minp)continue;
  const int N=g.size();
  vector<vector<u8>> G(T+1,vector<u8>(N));G[0]=g;
  vector<int> H(T+1);
  for(int t=0;t<=T;t++){
   auto &x=G[t];H[t]=*max_element(x.begin(),x.end())<=2;
   if(t<T)for(int i=0;i<N;i++)G[t+1][i]=abs(int(x[i])-int(x[(i+1)%N]));
  }
  auto F=[&](int i,int d){
   alignas(64) u8 x[2*T+8],y[2*T+8];u8 *a=x,*b=y;
   int j=max(0,d-1),shift=d?2:1;
   for(int r=0;r<=j;r++)a[r]=r==0?(g[i]+g[(i+1)%N]+(d==1?g[(i+2)%N]:0)):r==j?(g[(i+d)%N]+g[(i+d+1)%N]):g[(i+r+1)%N];
   int left=(i+N-1)%N,right=(i+j+1+shift)%N;
   for(int t=0;t<=T;t++){
    int n=j+t+1;
    if(H[t]&&*max_element(a,a+n)<=2)return t;
    if(t==T)break;
    auto &z=G[t];b[0]=abs(int(z[left])-int(a[0]));
    for(int k=1;k<n;k++)b[k]=abs(int(a[k-1])-int(a[k]));
    b[n]=abs(int(a[n-1])-int(z[right]));
    swap(a,b);if(--left<0)left=N-1;
   }
   return T+1;
  };
  vector<u8> single(N);int one=0;
  #pragma omp parallel for reduction(max:one)
  for(int i=0;i<N;i++){single[i]=F(i,0);one=max(one,int(single[i]));}
  assert(one<T); int two=one,ai=-1,ad=-1;uint64_t nc=0,nn=0;int adj=0,firstgap=999;
  #pragma omp parallel for reduction(+:nn) reduction(max:adj)
  for(int i=0;i<N;i++)for(int d=1;d<=one+1;d++){
   if(d-1>max(single[i],single[(i+d)%N]))continue;
   ++nn;
   int v=F(i,d); if(d==1)adj=max(adj,v);
   #pragma omp critical
   { if(v>two){two=v;ai=i;ad=d;nc=0;firstgap=d;} if(v==two){nc++;firstgap=min(firstgap,d);} }
  }
  assert(two<T);
  int first=1,k=0;while(first<=p)first+=g[k++%N];
  vector<int> pref;for(int q=2;q<=p;q++){bool prime=true;for(int d=2;d*d<=q;d++)if(q%d==0)prime=false;if(prime)pref.push_back(q);}
  vector<int> gap;for(int i=1;i<int(pref.size());i++)gap.push_back(pref[i]-pref[i-1]);gap.push_back(first-p);
  int pre=first;for(int r=0;r<=two;r++){int u=g[(k+r)%N];pre+=u;gap.push_back(u);}
  for(int t=0;t<=two;t++){assert(gap[0]==1);if(t<two){for(int i=0;i+1<(int)gap.size();i++)gap[i]=abs(gap[i]-gap[i+1]);gap.pop_back();}}
  assert(*max_element(gap.begin()+1,gap.end())<=2);
  int roll=0,maxroll=0;for(int i=0;i<two+3;i++)roll+=g[i%N];
  for(int i=0;i<N;i++){maxroll=max(maxroll,roll);roll+=g[(i+two+3)%N]-g[i];}
  printf("%d N=%d W=%d bare=%td single=%d double=%d slot=%d dist=%d ties=%llu scans=%llu pre=%d roll=%d threshold=%d\n",p,N,W,find(H.begin(),H.end(),1)-H.begin(),one,two,ai,ad,(unsigned long long)nc,(unsigned long long)nn,pre,maxroll,max(pre,maxroll));printf("adj=%d min_max_dist=%d\n",adj,firstgap);fflush(stdout);
 }
}

```
