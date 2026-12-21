# Burns curvature is negative already at a=1/2

For [Burns's word-complexity family](https://www.linkedin.com/posts/marvin-ray-burns-27a39329_cmrb-the-min-of-a-natural-family-of-complexity-activity-7510017935902404608-XDCM), the formula extends naturally to a>0. **C''(a)<0 for a≥1/2.** This extends the domain of the [original exact certificate](https://github.com/eliottcassidy2000/math/blob/4e4360b4a5412b2da072258eb20a1263aee72573/research/euclid-burns-mrb-concavity-exact-certificate.md). The earlier positive sign near zero is compatible; uniqueness or location of the inflection is not shown.

Use the differentiated magnitudes h_n from that proof. Write r_n=h_n/h_2, q_n=h_(n+1)/h_n. Since
`−∂a log h_n=(2−1/n)(n−1)/(1+a(n−1))`
is strictly increasing in n, r_n (n>2) and q_n strictly decrease in a. Thus for any u≤a≤v the signed pair r_n(a)(1−q_n(a)) has lower bound r_n(v)g if g=1−q_n(u)≥0, and r_n(u)g if g<0. Normalize the entire curvature by h_2 before applying this. This keeps the adjacent-term cancellation inside each enclosure rather than rounding positive and negative terms independently.

For x≥6 and a≥1/2, put c=1/a−1≤1. In the logarithmic index derivative use a/(1+a(x−1))=1/(x+c)≥1/x−c/x², and 1+a(x−1)≥ax. Multiplying the resulting upper bound by x² gives at most `−x+4+3/(x−1)+2−log(x/2)<0`. The last inequality is clear at x=6 and only improves. Thus each odd truncation used here is an upper bound. For a≥5 the two-term bound from the linked proof applies. For the remainder, the normalized expression `−1+r_3−Σ_(even n=4 to N−1) r_n(1−q_n)` is certified below zero on **seven intervals in [1/2,1] and three in [1,5]**. All root enclosures and divisions are outward.

```js
function certify(){
 const S=10n**9n,D=100n, ends=[50,52,55,59,64,71,82,100,125,190,500];
 const ceil=(a,b)=>(a+b-1n)/b;
 function B(j,n){const k=BigInt(n),t=k-1n,v=D+BigInt(j)*t;const g=S**k*v;let l=S,r=2n*S;while(r**k*D<=g)r*=2n;while(r-l>1n){let m=(r+l)>>1n;if(m**k*D<=g)l=m;else r=m;}const a=t**3n*D**2n,b=k*k*v*v;return [a*l/b,ceil(a*r,b)];}
 const bounds={};for(const j of ends)bounds[j]=Array.from({length:(j<=100?251:61)+1},(_,n)=>n<2?null:B(j,n));
 const lo=(i,j)=>S*i[0]/j[1],hi=(i,j)=>ceil(S*i[1],j[0]);
 return ends.slice(1).map((b,i)=>{const a=ends[i],L=bounds[a],R=bounds[b],N=b<=100?251:61;let u=-S+hi(L[3],L[2]);for(let n=4;n<N;n+=2){const g=S-hi(L[n+1],L[n]);u-=g>=0n?lo(R[n],R[2])*g/S:-ceil(hi(L[n],L[2])*(-g),S);}return String(u);});
}
const want=["-21269728","-9351932","-8175013","-16682455","-18191874","-13303926","-16867551","-11350789","-8789490","-31985554"];
if (JSON.stringify(certify())!==JSON.stringify(want)) throw Error("curvature certificate");
```

## Three archive comparisons
- [Reciprocal tribonacci traces and the eight census](https://github.com/eliottcassidy2000/math/blob/ec73d3ff5fa0332072506a165fa0375d50ddf097/05-knowledge/results/the_number_8_s90l.out): the archival trace read separates the forward carrier from reciprocal data. Here the useful carrier is the adjacent *ratio*, rather than individual cube-edge magnitudes; it keeps a cancellation visible under rescaling. No period is asserted for curvature.
- [Legendre frieze strip signs](https://github.com/eliottcassidy2000/math/blob/096df1601dbeb58f09e5453c0204d38eb822a64b/01-canon/theorems/THM-4602-tournaments-as-chirotopes-pfaffian-criterion-and-legendre-frieze-strips.md): the four-point Pfaffian test keeps its signed terms together. The sign enclosure here also keeps a local alternating packet intact, but its certification is order-monotonic, not a finite-field Pfaffian identity.
- [Zeckendorf independent-path recursion](https://github.com/eliottcassidy2000/math/blob/5466c209e2ae298bd31deab02b4abd5325ca26dc/05-knowledge/results/zeckendorf_tournament.out): case-splitting on the first occupied site organizes the exact count. The analogue here is separating the first pair from a tail of one-sided pair costs; each tail cost is controlled before summing.
