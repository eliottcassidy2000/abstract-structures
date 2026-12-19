# All integer collision orders for the Rule 90 strip distance

The [two-draw carry transfer](https://github.com/eliottcassidy2000/math/blob/46226a408ab132562daf423b2e3b54708b2c7a4b/research/rule90-strip-distance-marginal-carry-collision.md) generalizes to q draws with only floor(q/2)+1 states. For three draws the exact probability of the same n-bit distance address is (1/3)(7/27)^(n−1) for n≥1. The largest individual level-n cell has mass F_(n+2)/3^n, where F_1=F_2=1, so the limiting largest-cell exponent is log₂(3/φ).

## Folded carry transfer

Use the two emission matrices of the unconditioned distance digits, with their factor of 1/3 removed. For q incoming carries of which a are ones, a shared emitted zero allows b=a,…,q outgoing ones with multiplicity binom(q−a,b−a); a shared emitted one allows b=0,…,a with multiplicity binom(a,b). Reflection simultaneously flips all carries and swaps the two emissions, so fold a and q−a into a single state, named by min(a,q−a). Call the integer transfer matrix M_q in these folded states. For example,

    M_2 = [[3,2],[2,2]]
    M_3 = [[3,6],[2,4]]
    M_4 = [[3,8,6],[2,5,3],[2,4,2]].

If μ is the distance law in the half-strip, its q-th partition sum over level-n dyadic intervals is

    Z_q(n) = 3^(−qn) v_q M_q^n e_0,

where v_q[a]=binom(q,a), halved at the middle state a=q/2 when q is even. The initial independent tail carries have the fair binomial law. The end condition is all zero; half of the folded all-equal states end all-zero by reflection. Normalization by the q independent half-strip probabilities cancels the initial powers of two and gives exactly v_q. Every state reaches state zero in one step, zero reaches every state, and zero has a self-loop. Perron–Frobenius therefore gives the Rényi dimension log₂(3^q/ρ(M_q))/(q−1). In the q=3 case the rank-one matrix has nonzero eigenvalue seven, and v_3 M_3 e_0=9, giving the stated formula. In particular the third-order dimension is half log₂(27/7).

## Largest cell and large-order endpoint

For an individual word, its mass numerator is the sum of a vector produced from (1,0) by n operations that add one coordinate to the other. This follows directly from the two emission matrices and conditioning: multiply the final carry vector e_0 backward through that word and sum the two initial coordinates. After sorting, the two coordinates are bounded by consecutive Fibonacci numbers F_(n+1),F_n (take F_0=0), since one coordinate is preserved and the other is their sum. Always adding the larger to the smaller attains both bounds. The maximum sum is therefore F_(n+2), with no asymptotic approximation needed. For cell masses p with max M_n, the inequalities M_n^q≤Σp^q≤M_n^(q−1) give convergence of the integer-order dimensions to log₂(3/φ) as q tends to infinity.

This is the geometric distance projection of a public additive orbit. It is distinct from the time projection's Bernoulli law and from higher-order statistics of the Rule 150 report clock.

## Exact replay

Verifies q=2,…,8 and levels 0,…,12 both by the folded matrix and by expanding all individual dyadic cell masses.

~~~js

function transfer(q){
 const C=(n,k)=>{let a=1;for(let j=1;j<=k;j++)a=a*(n-j+1)/j;return a;};
 const M=Array.from({length:1+Math.floor(q/2)},()=>Array(1+Math.floor(q/2)).fill(0));
 for(let a=0;a<M.length;a++){
  for(let j=0;j<=q-a;j++){let b=a+j;M[a][Math.min(b,q-b)]+=C(q-a,j);}
  for(let b=0;b<=a;b++)M[a][Math.min(b,q-b)]+=C(a,b);
 }
 return M;
}

function bin(n,k){let c=1n;for(let i=1;i<=k;i++)c=c*BigInt(n-i+1)/BigInt(i);return c;}
for(let q=2;q<=8;q++){
 const M=transfer(q).map(r=>r.map(BigInt));
 let v=M.map((_,a)=>bin(q,a)/(2*a===q?2n:1n)),pairs=[[1n,0n]],f=1n,g=1n;
 for(let n=0;n<=12;n++){
  let mass=0n, high=0n;for(const [a,b] of pairs){const z=a+b;mass+=z**BigInt(q);if(z>high)high=z;}
  if(mass!==v[0]||high!==g)throw Error([q,n]);
  if(q===3&&n>=1&&mass!==9n*7n**BigInt(n-1))throw Error("third moment");
  [f,g]=[g,f+g];
  pairs=pairs.flatMap(([a,b])=>[[a+b,b],[a,a+b]]);
  v=M[0].map((_,j)=>v.reduce((z,c,i)=>z+c*M[i][j],0n));
 }
}
~~~
