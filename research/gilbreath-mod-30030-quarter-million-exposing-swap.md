# A mod-30030 exposing swap after 262,144 repeated gaps

This advances [the finite wheel-through-13 construction](https://github.com/eliottcassidy2000/math/blob/ca7372139dc01789db3371d5513fb6c6adc56f82/research/gilbreath-mod-30030-finite-histogram-swap-witness.md) from 8192 to **262144 repeated gaps**, keeping its genuine prime prefix through 724721. Append n gaps of 30030, then **30008, 10838700, 60060**. The edited tape swaps the first 30030 with the terminal 60060. Both walls remain one through 30008. At 10838700 the control remains one and the edit reads **4945527**. The control remains one at the donor too. The residues of the three phases are 4001,3979,1849 modulo 30030, all units; preserving the entire histogram and restoring the endpoint are exact.

The new readout is chosen from the literal edge, not obtained by extrapolating the old exit. At depth n the header is 30030 followed by n−1 zeros on both sides; the extra edited coordinate has been included in its fixed tail from step 2. Feeding 30008 leaves a string of 22s. Then the two even-prefix sums differ. Choose the next gap to equal the larger sum or exceed it by two; once it is at least both sums there is no wrap before the final odd sentinel. The control gives one, and the edited height reads the sum difference, up to the final subtraction by one. The residue and the donor are checked separately.

```cpp
#include <bits/stdc++.h>
using namespace std;
using V=vector<int>;
void drive(V& a,int d=0){for(int& z:a){int t=abs(d-z);z=t;d=t;}}
V fold(V a,int d){drive(a,d);a.insert(a.begin(),d);return a;}
int main(){
 const int p=724721,G=30030,n=262144,g=30008,h=10838700;
 vector<bool> S(p+1);V e;int prev=2;
 for(int q=2;q<=p;q++)if(!S[q]){
  if(1LL*q*q<=p)for(int j=q*q;j<=p;j+=q)S[j]=true;
  if(q==2)continue;
  int d=q-prev;prev=q;for(int& z:e){int t=abs(d-z);z=d;d=t;}e.push_back(d);
  assert(d==1);
 }
 assert(prev==p);
 V a=fold(e,G),b=fold(e,2*G);
 assert(a.back()==1&&b.back()==1);
 a=fold(a,G);b=fold(b,G);assert(a[0]==G&&b[0]==G&&a[1]==0);
 a.erase(a.begin(),a.begin()+2);b.erase(b.begin());
 for(int j=2;j<=n;j++){
  assert(a.back()==1&&b.back()==1);
  if(j<n){drive(a);drive(b);}
 }
 V A(n,0),B(n-1,0);A[0]=B[0]=G;
 A.insert(A.end(),a.begin(),a.end());B.insert(B.end(),b.begin(),b.end());
 A=fold(A,g);B=fold(B,g);assert(A.back()==1&&B.back()==1);
 A=fold(A,h);B=fold(B,h);
 assert(A.back()==1&&B.back()==4945527&&fold(A,2*G).back()==1);
 for(int x:{p,p+g,p+g+h})assert(gcd(x,G)==1);
 cout<<n<<" "<<B.back()<<"\n";
}
```

This is a finite exposing swap, not an unbounded mod-30030 family. Comparing actual tails at dyadic checkpoints did not yield a shared return by step 524288. Point-label residues, endpoints and histograms do not force a prompt readout even when the delay exceeds a quarter million; genuine consecutiveness is not imposed.
