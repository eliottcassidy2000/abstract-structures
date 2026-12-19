# Fair Rule 150 traces split into bounded and logarithmic discrepancy

The [fixed-seed residue decomposition](https://github.com/eliottcassidy2000/abstract-structures/blob/ebdebb4926d2ecb44e0004b1894abc2b1e587c3d/abstract-concepts/rule150-stationary-center-aperiodicity-and-exact-balance.md) gives a stronger distinction than density: even at the minimum fair radius, exactly half the fair reflection masks have bounded prefix discrepancy and half have unbounded logarithmic discrepancy.

## Exact all-seed criterion

Take a dyadic block size M larger than the seed radius. Write the center at time Mt+r as A_r XOR B_r g(t), with g(t)=v₂(t+1) mod 2, as in the residue decomposition. Put a=Σ A_r and C=Σ (1−2A_r)B_r. Each whole block contributes a+C g(t) ones, so the limiting density is ρ=(a+C/3)/M. If D(N) denotes the number of ones at times 0 through N−1 minus ρN, then

    D(MK) = (C/3)e(K),
    e(K) = 3Σ_{0≤t<K}g(t)−K.

The dyadic relations g(2t)=0 and g(2t+1)=1−g(t) give e(2K)=−e(K), e(2K+1)=−e(K)−1. Consequently, for ordinary binary digits K=Σ ε_j 2^j,

    e(K) = −Σ_j (−1)^j ε_j.

Thus D is bounded iff C=0. For C≠0 one has exactly

    limsup D(N)/log₂ N = |C|/6,
    liminf D(N)/log₂ N = −|C|/6.

Indeed the alternating digit sum has absolute value at most the ceiling of half the digit count; choosing every even or every odd position achieves the corresponding leading term with opposite signs. A partial final block changes D by at most M. Doubling M flips C, by e(2K)=−e(K), so the sharp coefficient does not depend on the dyadic block size chosen.

## The minimum fair radius

For radius five and center bit zero, encode the reflection signs as mask Σ s_j 2^(j−1). The six fair masks and their C values at M=8 are:

    mask  19  23  25  26  29  30
      C    0   3   0  −3  −3   0

In particular the original seed {1,2,5} has exactly four ones in every aligned eight-block; its prefix discrepancy lies in [−1/2,1], with both endpoints attained. The nearby seed {1,2,3,5} is equally fair in the limit, yet its discrepancy at aligned ends is the signed alternating binary digit sum, with limsup and liminf coefficients ±1/2. Both traces are aperiodic by the earlier residue proof. Adding symmetric pairs leaves these statements unchanged; flipping the center complements the trace. This is an additive comparison only, not a result about Rule 30 or prime inputs.

## Replay

~~~js
function scan(W){
 let M=1;while(M<=W)M*=2;
 const A=[],B=[];let q=1n<<BigInt(M);
 for(let r=0;r<M;r++){
  let a=0,b=0;for(let j=1;j<=W;j++){
   a|=Number((q>>BigInt(M+j))&1n)<<(j-1);
   b|=Number((q>>BigInt(2*M-j))&1n)<<(j-1);
  }
  A.push(a);B.push(b);
  q=(q<<1n)^q^(q>>1n);
 }
 return [M,A,B];
}
const par=x=>{let q=0;while(x){q^=1;x&=x-1;}return q;};

const [M,A,B]=scan(5);
function coefficients(x){
 const codes=A.map((a,r)=>par(x&a)+2*par(x&B[r]));
 return [codes.filter(c=>c&1).length,codes.reduce((s,c)=>s+((c&2)?(c&1?-1:1):0),0),codes];
}
let fair=[];
for(let x=16;x<32;x++){const [a,c]=coefficients(x);if(6*a+2*c===3*M)fair.push([x,c]);}
const expected=[[19,0],[23,3],[25,0],[26,-3],[29,-3],[30,0]];
if(JSON.stringify(fair)!==JSON.stringify(expected))throw Error(JSON.stringify(fair));
const period=coefficients(19)[2];
for(let g=0;g<=1;g++){let d=0,max=0,min=0;
 for(const c of period){d+=2*((c&1)^((c>>1)&g))-1;max=Math.max(max,d);min=Math.min(min,d);}
 if(d!==0||max!==(g?1:2)||min!==-1)throw Error("period");
}
let E=0;
for(let K=0;K<4096;K++){
 let e=0;for(let k=K,j=0;k;k>>=1,j++)e-=(j%2?-1:1)*(k&1);
 if(E!==e)throw Error("valuation clock");
 let y=K+1,g=0;while(!(y&1)){y>>=1;g^=1;}E+=3*g-1;
}
console.log(fair);
~~~
