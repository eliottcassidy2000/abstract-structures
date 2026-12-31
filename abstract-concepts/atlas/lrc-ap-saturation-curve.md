# AP saturation curve / Farey sleeve
Source: [S1981 proof](https://github.com/eliottcassidy2000/each-problem/commit/cb55722b8a6c6ca4360f04c9c937159623dbeccb), [reviewed theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/b9846ab9d7df42bd6535dca177a0f4e8b00fc4d4).
For speeds [1,j] and exclusion radius 1/(k+1), the exact good mass is sum over coprime b,d<=j with b+d>j of (1-(b+d)/(k+1))_+/(bd).
For 2j<=k+1 this equals 1-2/(k+1) sum_{b<=j} phi(b)/b.
For j/k→alpha in (0,1), z=min(1,(1-alpha)/alpha), limit F=(12/pi²)[-ln z ln(1+z)-Li₂(-z)-alpha z(1-ln z)]. Early alpha<=1/2 gives 1-12alpha/pi². At alpha→1, epsilon=1-alpha, F=(6/pi²)epsilon² ln(1/epsilon)+(9/pi²)epsilon²+O(epsilon³ ln(1/epsilon)).
At the last sleeve mu_{k-1}=2/[k(k+1)] sum_{gcd(b,k)=1,1<=b<k} 1/b; k² mu/log k→2 along primes, →0 along primorials. Every single removed speed leaves strict witness, final weak survivors phi(k+1) clock points.
Boundary contrast: macroscopic universal curve does not homogenize its final arithmetic sleeve. This is an AP theorem, not general Lonely Runner.
