# Six overlapping carries narrow the last Gilbreath reset to 51–59

For the genuine prime anchor **1,965,289**, retain the exact old ordered parity edge and every last address reaching each old unsigned height. Integer lifts of these marks are not other verified prime histories. Feed every lift the same actual future consecutive-prime half-gaps.

| Adjacent carries retained | Certified common edge by append | Prime | Binary frontier depth | Largest relation before pruning |
|---:|---:|---:|---:|---:|
|4|76|1,966,399|166|10,351|
|5|68|1,966,301|142|82,589|
|6|59|1,966,123|125|581,672|

The old witness still differs at append 50, so the exact reset is now in **[51,59]**. This improves the [four-carry upper bound of 76](https://github.com/eliottcassidy2000/math/blob/33674d8c8942a31429ad9945523e55ad8fce1cb6/research/littlewood-gilbreath-last-receipt-reset-four-carry-strips.md), not the Gilbreath conjecture. As a separate negative test, a bit-vector satisfiability query for a disagreement at append 51 timed out; it does not certify equality there.

## What the extra correlations buy

The input lift domains are independent parity intervals, determined by the known parity and last-height crossings. In the sweep across depths, take overlapping windows across append indices. A new window is the adjacent absolute differences of an old window and one predecessor; its left predecessor is either a domain value (first window) or the entry supplied by joining the preceding window. This is the sound outer transfer from the four-carry proof. Here it is evaluated with widths five and six. After each transfer, one forward and one backward overlap pass can safely remove tuples with no match in the neighboring relations: no actual full column can use such a tuple. The first, middle and last window geometry form a path, so these two passes yield the projection of the path join for the relations at that depth. They do not recover correlations discarded at earlier depths.

A singleton projection at every checked depth proves uniformity at the associated append. When all allowed carries and the underlying old edge are binary, further depth updates are determined by common parity, so checking may stop without truncating a surviving discrepancy. The [old edge audit](https://github.com/eliottcassidy2000/math/blob/5a1dd82248641590d03cfe46eac4f2a4b3884c95/research/hardy-gilbreath-two-register-handoff-21-prime-receipts.md) gives 77 as the last nonbinary depth of the genuine incoming edge; the replay independently rebuilds the exact first 80 heights and the parity of the remaining sites from consecutive primes. The prior lower witness is the one in the [21-anchor transfer proof](https://github.com/eliottcassidy2000/math/blob/b853ab0753fdb9ebe34d362963c98a1c1337d7bc/research/littlewood-gilbreath-receipt-synchronization-column-transfer.md). No claim is made about synchronization for arbitrary future gap words, about a finite-state prime recursion, or about the one-point behavior of the full infinite wall.

## Replay

Compile the following with a C++17 compiler and optimization. Run it as `./strip 4 76 1`, `./strip 5 76 1`, or `./strip 6 76 1`. The last argument enables the safe overlap pruning, and the second is the broadest future horizon considered. The first reported synchronization is a certificate from this outer approximation, not a matching lower bound.

```cpp
#include<bits/stdc++.h>
using namespace std;
using U=uint64_t;
int main(int argc,char**argv){
 int n=512;
 const int N=1969000, anchor=1965289;
 vector<unsigned char> sieve(N+1);
 vector<int> p;
 for(int j=2;j<=N;j++)if(!sieve[j]){
  if(j>2)p.push_back(j);
  if(1LL*j*j<=N)for(int u=j*j;u<=N;u+=j)sieve[u]=1;
 }
 int a=find(p.begin(),p.end(),anchor)-p.begin();assert(a+101<(int)p.size());
 vector<int> old(n), tmp(80);
 for(int j=1;j<=a;j++){
  tmp[0]=(p[j]-p[j-1])/2;
  for(int s=1;s<min(j,80);s++)tmp[s]=abs(tmp[s-1]-old[s-1]);
  copy(tmp.begin(),tmp.end(),old.begin());
 }
 vector<int> par(n);
 for(int j=0;j<n;j++)par[j]=((p[a-j]-p[a-j-1])/2)&1;
 for(int b=1;b<n;b*=2)for(int j=0;j<n;j++)if(j&b)par[j]^=par[j^b];
 for(int j=0;j<n;j++)if(j>=80)old[j]=par[j];else assert((old[j]&1)==par[j]);
 vector<int> L(64,-1);int hot=-1;
 for(int j=0;j<n;j++)for(int h=2;h<=old[j];h++)L[h]=j;
 assert(L[2]==77);
 vector<vector<int>> D(n);
 for(int j=0;j<n;j++)for(int v=old[j]%2;v<=20;v+=2){
  bool ok=true;
  for(int h=2;h<(int)L.size();h++){
   if((j==L[h]&&v<h)||(j>L[h]&&v>=h))ok=false;
  }
  if(ok)D[j].push_back(v);
 }
 vector<int> gap(100),pr(101);
 for(int j=0;j<101;j++)pr[j]=p[a+j];
 for(int j=0;j<100;j++)gap[j]=(pr[j+1]-pr[j])/2;
 assert(*max_element(gap.begin(),gap.end())<64);
 for(int j=0;j<n;j++)if(D[j].back()>1)hot=j;
 int w=atoi(argv[1]),K=atoi(argv[2]),k=K-w+1;
 U mask=(1ull<<(6*(w-1)))-1;
 vector<vector<U>> V(k);
 for(int j=0;j<k;j++){
   U a=0;for(int z=0;z<w;z++)a|=U(gap[j+z])<<(6*z);
   V[j].push_back(a);
 }
 vector<int> ever(K);
 unsigned long peak=1;
 for(int d=0;d<n;d++){
   bool cold=d>hot;
   for(int j=0;j<k;j++){
    U bits=0;
    for(U v:V[j]){
     bits|=V[j][0]^v;
     for(int z=0;z<w;z++)if(((v>>(6*z))&63)>1)cold=false;
    }
    for(int z=0;z<w;z++)if((bits>>(6*z))&63)ever[j+z]=1;
   }
   if(cold){int j=0;while(j<K&&ever[j])j++;
    if(j==K) cout<<"no bound depth "<<d<<" peak "<<peak<<"\n";
    else cout<<"sync "<<j+1<<" "<<pr[j+1]<<" depth "<<d<<" peak "<<peak<<"\n";
    return 0;
   }
   vector<vector<U>> W(k);
   for(int j=0;j<k;j++){
    unordered_set<U> cur;
    if(j==0){
     for(U a:V[0]){
      U b=0;for(int z=1;z<w;z++)b|=U(abs(int((a>>(6*z))&63)-int((a>>(6*(z-1)))&63)))<<(6*z);
      for(int x:D[d])cur.insert(b|U(abs(int(a&63)-x)));
     }
    }else{
     unordered_map<U,U> join;
     for(U a:V[j-1])join[a>>6]|=1ull<<(a&63);
     for(U a:V[j]){
      auto it=join.find(a&mask);if(it==join.end())continue;
      U b=0;for(int z=1;z<w;z++)b|=U(abs(int((a>>(6*z))&63)-int((a>>(6*(z-1)))&63)))<<(6*z);
      for(U f=it->second;f;f&=f-1)cur.insert(b|U(abs(int(a&63)-int(__builtin_ctzll(f)))));
     }
    }
    if(cur.empty())return 2;
    if(cur.size()>peak)peak=cur.size();
    if(peak>4000000){cout<<"cap "<<d<<" "<<j<<"\n";return 0;}
    W[j].assign(cur.begin(),cur.end());
   }
   if(argc>3){
      for(int j=1;j<k;j++){
        unordered_set<U> allow; for(U a:W[j-1])allow.insert(a>>6);
        auto &P=W[j];P.erase(remove_if(P.begin(),P.end(),[&](U a){return !allow.count(a&mask);}),P.end());
      }
      for(int j=k-2;j>=0;j--){
        unordered_set<U> allow; for(U a:W[j+1])allow.insert(a&mask);
        auto &P=W[j];P.erase(remove_if(P.begin(),P.end(),[&](U a){return !allow.count(a>>6);}),P.end());
      }
    }
    V.swap(W);
 }
 cout<<"uncertified\n";
}

```
