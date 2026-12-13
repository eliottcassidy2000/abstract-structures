# A certified ceiling for the additive seam divisible-length iteration

The [recursive code-length bound](https://github.com/eliottcassidy2000/math/blob/539957d2a8d8d565c566bf8672338591bf9b9bc6/research/additive_seam_64_divisible_lengths_216_floor.md) improves the density floor beyond order 4,096, but indefinitely repeating this particular test cannot close the gap to 1/8. Its limiting output rho satisfies
```
0.10802192658968980469094 < rho < 0.10802192658968980469104 .
```
This is a ceiling for the **numerical certificate sequence**, not an upper bound for the true minimum number of errors.

## Tail bound

At order q=2^d put r=d−2 and D=2^r=q/4. The binary S-adic criterion of [Kiermaier and Kurz](https://arxiv.org/abs/1707.00650) uses generators 2D−2^i, 0<=i<=r, with the first r coefficients binary and only the final coefficient unrestricted. The sum of the first r generators is T=(2r−1)D+1. Thus every integer at least T has an allowed effective length, regardless of its first r digits.

If the previous error bound was H, let M₀=2H(q−1)/(q/2−1) be its unrounded average lift. The unadjusted excess length is A=(q/2−1)(M−M₀)/2. An even M with A>=T exists below M₀+2T/(q/2−1)+2. For d>=7, this difference is less than 2r+2=2d−2, since 2T/(2D−1)=2r−1+(2r+1)/(2D−1)<2r. Therefore the next normalized bound increases by less than (2d−2)/C(2^d,2). The unrounded M₀ preserves the preceding density exactly. The total tail past exponent d₀ is thus smaller than
```
sum_(d>d₀) 8(d−1)/4^d = 8(3d₀+1)/(9·4^d₀).
```
In particular the iteration is monotone and converges, and every further repetition after d₀=40 changes the density by less than 9·10^(−23).

## Exact replay

```js
function allowed(n,r){
 for(let i=0;i<r;i++){
  if(n&1n)n-=(1n<<BigInt(r+1-i))-1n;
  n>>=1n;
 }
 return n>=0n;
}
let H=216n;
for(let d=7;d<=40;d++){
 const q=1n<<BigInt(d),m=q/2n-1n,N=2n*H*(q-1n);
 let M=(N+m-1n)/m; M+=M&1n;
 for(;;M+=2n){
  const A=(m*M-N)/2n;
  if(allowed(A,d-2)||allowed(A+q/8n,d-2))break;
 }
 H=M;
}
if(H!==65295248069336640158800n)throw Error(String(H));
const q=1n<<40n,C=q*(q-1n)/2n;
const lo=10802192658968980469094n,hi=10802192658968980469104n,scale=10n**23n;
const n=8n*121n,d=9n*(1n<<80n);
if(lo*C>=H*scale||(H*d+n*C)*scale>=hi*d*C)throw Error("enclosure");
```

This does not forbid stronger certificates using more than the allowed length of the excess code. Direction incidence, weights, actual affine-flat decompositions, and the nonlinear physical lifting constraints may all carry information which this recurrence discards.
