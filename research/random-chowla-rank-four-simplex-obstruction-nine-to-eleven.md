# Rank four: the simplex code forces a Gaussian threshold of at least nine

The rank-three threshold is now [exactly seven](https://github.com/eliottcassidy2000/math/blob/3086bcdf45aaa6e440069915308691bd1dc372f3/research/random-chowla-rank-three-seven-exact-gaussian-threshold.md); its integer replay returns 2541 labeled minimal types, 33 orbits, and 18 rounds. The next rank does not continue the sequence 5,6,7,8. In dimension four the uniform minimum dependency size that guarantees the independent-sign Gaussian bound is **between nine and eleven**.

## Eight fails on the 15-column simplex

Use each nonzero vector of F₂⁴ once as a generator column of the dependency code. Each of its 15 nonzero words has weight eight. Choose fair observations uniform on the dual code, all positive effective signs, and equal tilt x=atanh(5/7). Let z=5/7. Then the Gaussian log-moment surplus is exactly

    log(1+15 z^8) − 15[(atanh z)^2+log(1−z²)]/2 > 0.

For a rational lower bound, put u=15z^8 and v=u/(2+u). Bound the first logarithm below by 2(v+v³/3); bound atanh z above by its first nine terms plus z^19/[19(1−z²)]; bound −log(1−z²) below by its first eight terms. These rational substitutions give a surplus greater than 29/1000, as checked below. Thus even eight-wise-sized minimal dependencies fail, although the individual correction from any one dependency would be inexpensive.

## Eleven suffices

For arbitrary weights and fixed row signs, use the positive Fourier envelope and AM–GM as in the [rank-two charge proof](https://github.com/eliottcassidy2000/math/blob/878730a38b820becbf61c1affd0c940d2e0ee527/research/random-chowla-rank-two-overlap-six-is-sharp.md). A participating row is in eight nonzero supports. At minimum size eleven its maximum charge is (8/11)z_i^11. The cosh deficit D(z) is at least that large. Indeed with s=z², truncate 2D(z)/s² through degree 22 to P(s) with coefficient Σ_(k<j)1/(2k+1)/j at degree j−2, j=2,…,24 (the sum starts at k=1). The 64 monotone grid intervals certify P(i/64)^2≥(16/11)^2((i+1)/64)^7. This proves the sufficient bound on the full interval up to one, independently of the weights. The two thresholds nine and ten are not settled here.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const r=(a,b=1n)=>{const g=gcd(a<0n?-a:a,b);return [a/g,b/g];};
const add=([a,b],[c,d])=>r(a*d+b*c,b*d);
const neg=([a,b])=>[-a,b];
const mul=([a,b],[c,d])=>r(a*c,b*d);
const div=([a,b],[c,d])=>r(a*d,b*c);
const lt=([a,b],[c,d])=>a*d<c*b;
const pw=([a,b],j)=>[a**j,b**j];
const z=r(5n,7n),u=mul(r(15n),pw(z,8n)),v=div(u,add(r(2n),u));
const lg=mul(r(2n),add(v,div(pw(v,3n),r(3n))));
let a=r(0n),b=r(0n);
for(let k=0n;k<9n;k++)a=add(a,div(pw(z,2n*k+1n),r(2n*k+1n)));
a=add(a,div(pw(z,19n),mul(r(19n),add(r(1n),neg(pw(z,2n))))));
for(let k=1n;k<=8n;k++)b=add(b,div(pw(z,2n*k),r(k)));
if(!lt(r(29n,1000n),add(lg,neg(mul(r(15n,2n),add(pw(a,2n),neg(b)))))))throw Error('simplex');
const A=[];
for(let j=2n;j<=24n;j++){
 let c=r(0n);for(let k=1n;k<j;k++)c=add(c,r(1n,2n*k+1n));
 A.push(div(c,r(j)));
}
for(let i=0n;i<64n;i++){
 let s=r(0n);for(let j=0n;j<=22n;j++)s=add(s,mul(A[Number(j)],pw(r(i,64n),j)));
 if(lt(pw(s,2n),mul(r(256n,121n),pw(r(i+1n,64n),7n))))throw Error('eleven');
}
```

The simplex keeps every possible nonzero row label of the four-dimensional comparison register. It is the aggregate of its 15 overlapping parity corrections, not an unusually short individual relation, that breaks the independent proxy. This is an abstract random-sign result; it is not an arithmetic realization of a Chowla root bank.
