# Seven is the sharp rank-three Gaussian threshold

[The rank-two charge bound](https://github.com/eliottcassidy2000/math/blob/878730a38b820becbf61c1affd0c940d2e0ee527/research/random-chowla-rank-two-overlap-six-is-sharp.md) guarantees the independent-sign Gaussian bound once every nonzero dependency has size six. For dependency dimension three the exact uniform threshold is **seven**. This is an abstract binary random-sign result, not a construction with actual primes.

Let C≤F₂^n be the space of dependencies among fair sign characters, allowing fixed row sign factors. With z_i=|tanh(tw_i)|, the correction to the independent log moment is at most Σ_(c≠0) ∏_(i∈supp c) z_i. Each participating row belongs to exactly four of the seven nonzero supports. If the minimum size is seven, AM–GM gives a row charge ≤4/7 against z_i^7. This is paid for by the scalar cosh deficit

    D(z)=(atanh z)^2/2+log(1−z²)/2 ≥ z^8/2, and D(z)≥(4/7) z^7.

Only the **second** inequality is needed here. A short finite rational certificate for it is provided below. It follows that for all real weights and all tilts the exponential moment is at most exp(t² Σw_i²/2). The variance equals Σw_i² because weight-one and weight-two dependencies are absent.

## Rational certificate

Set s=z². In the positive Taylor expansion of 2D(z)/s² let P(s) be its truncation through degree 14, with coefficient at degree j−2 equal to (Σ_(k=1)^(j−1) 1/(2k+1))/j. On all 64 intervals [i/64,(i+1)/64], direct rational calculation gives

    P(i/64)^2 ≥ (64/49) ((i+1)/64)^3.

Since P is increasing, P(s)≥(8/7)s^(3/2) throughout. A separate check P(i/64)≥((i+1)/64)^2 implies the optional first inequality. Replay:

```js
const g=(a,b)=>b?g(b,a%b):a;
const add=([a,b],[c,d])=>{let x=a*d+b*c,y=b*d,k=g(x,y);return [x/k,y/k];};
let A=[];
for(let j=2n;j<=16n;j++){
 let s=[0n,1n];for(let k=1n;k<j;k++)s=add(s,[1n,2n*k+1n]);
 A.push([s[0],j*s[1]]);
}
for(let i=0n;i<64n;i++){
 let s=[0n,1n];for(let j=0n;j<=14n;j++){
  const [a,b]=A[Number(j)];s=add(s,[a*i**j,b*64n**j]);
 }
 const [a,b]=s;
 if(a*a*49n*64n**3n < 64n*b*b*(i+1n)**3n)throw Error('seven');
 if(a*64n**2n < b*(i+1n)**2n)throw Error('eight');
}
```

## Sharpness at six

Take the seven nonzero columns of F₂³ with multiplicities (1,2,2,2,2,1,1) in ordinary binary-integer order. The row span of this 3×11 matrix is a dependency code whose nonzero word lengths are 6,6,6,6,6,8,6, by dot products. Uniform fair words on the dual code implement the corresponding sign model. Take all effective weights equal and t=log 2. The log moment is

    11 log(5/4)+log(1+6(3/5)^6+(3/5)^8).

The latter increment has argument 1+u with 29/100<u<1, so log(1+u)>29/100−(29/100)^2/2. With log(5/4)≥7/32 the total exceeds 2.654; the independent Gaussian exponent is less than (11/2)(347/500)^2<2.649, by the elementary series bound on log 2 from the rank-two note. Thus minimum size six does not suffice for dimension three.
