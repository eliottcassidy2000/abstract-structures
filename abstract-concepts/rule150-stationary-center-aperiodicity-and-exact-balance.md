# Rule 150 fixed seeds: exact center periodicity and density

Unlike [Rule 90's sparse dyadic packets](https://github.com/eliottcassidy2000/abstract-structures/blob/9d2775359005872d082688cce4c75363c4a9fe00/abstract-concepts/rule90-stationary-center-exact-dyadic-packets.md), Rule 150 can have an **aperiodic and exactly balanced stationary center**. A smallest-radius example is a seed with ones at sites **1, 2, and 5**, relative to the observed origin. This is an additive comparison for the Rule 30 prizes, not the Rule 30 impulse.

## Exact residue decomposition

Let L=1+X+X⁻¹ and k_t(j)=[X^j]L^t over F₂. The center bit from a fixed seed depends only on its center x₀ and the reflection differences s_j=x_j XOR x_(−j) for j≥1. Let W be a support radius and choose a power of two M>W. At time Mt+r with 0≤r<M, Frobenius writes L^(Mt+r)=L^t(X^M)L^r(X). Since L^r has radius r<M and j≤W<M, the only possible coarse exponents for j≥0 are 0 and 1. Reflection gives

    center(Mt+r) = A_r XOR B_r g(t)
    A_r = x₀ k_r(0) XOR Σ_(1≤j≤W) s_j k_r(j)
    B_r = Σ_(1≤j≤W) s_j k_r(M−j)
    g(t) = k_t(1).

Here k_t(0)=1 for all t: after binary factorization, the largest nonzero signed choice cannot be canceled by smaller powers. Also g(2t)=0 and g(2t+1)=1 XOR g(t), so g(t)=ν₂(t+1) mod 2. This gives the entire center trace by finitely many constants and a single valuation clock. The clock is not eventually periodic: for any proposed period p=2^a q with q odd, take t=2^k−1 with k>a and parity different from a. Then ν₂(t+1)=k but ν₂(t+p+1)=a.

If all s_j vanish, the center is the constant x₀. Otherwise let J be the largest j with s_j=1. At r=M−J, the radius excludes every term j<J in B_r, and the extreme coefficient k_r(r)=1 gives B_r=1. Thus one fixed residue subsequence retains the aperiodic clock or its complement; eventual periodicity of the full sequence would imply eventual periodicity of that subsequence. This proves the exact dichotomy.

## Density, and the smallest fair example

The clock has density 1/3 (sum the frequencies of odd valuations) and its complement has density 2/3. For 00, 10, 01, 11 in (A_r,B_r) order, the corresponding densities are 0,1,1/3,2/3. Average them over r. The number of ones up to T differs from density times T by O_x(log T): each residue subsequence has that error by counting valuations up to log₂ T. This is an exact rational density formula for every finite seed.

For the seed {1,2,5}, use M=8. Encode a residue by A_r+2B_r; the code is `0,1,1,3,0,2,2,3`. Its eight densities sum to 4, so its density is exactly 1/2, and B is nonzero. Radius 5 is minimal. Direct finite section calculation on the 2^4 reflection masks for radius 4 gives only the densities 0,1/3,2/3 when x₀=0; x₀=1 complements them. This finite minimal-radius check is exact because each section's frequency is proved, not estimated. In fact six reflection masks of exact radius five have density 1/2, before the irrelevant choices of symmetric additions and center complement.

Rules 90 and 150 therefore offer two different fixed-seed controls: the former can be aperiodic at density zero, while the latter can be aperiodic at density one half and still admit a direct digit computation. At time t the needed work is fixed residue selection plus ν₂(t+1) in the quotient clock. These match or separate the properties of the prize questions on another rule; they do not control the persistent nonlinear source in Rule 30.

## Replay

```js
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
let ans=[];
for(let W=1;W<=16;W++){
 const [M,A,B]=scan(W);let k=0,first,by=new Map();
 for(let x=1<<(W-1);x<1<<W;x++){
  let d=0,mark=[];
  for(let i=0;i<M;i++){const a=par(x&A[i]),b=par(x&B[i]);d+=3*a+(1-2*a)*b;mark.push(a+2*b);}
  by.set(d,(by.get(d)||0)+1);
  if(2*d===3*M){k++;if(first===undefined)first={x,mark};}
 }
 ans.push([W,M,k,first,[...by.entries()].slice(0,15)]);
}
console.log(ans);
```
