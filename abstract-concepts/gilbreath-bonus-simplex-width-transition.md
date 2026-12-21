# Bonus simplices: the crown width split jumps at a sharp threshold

The [integral seam atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/3c1c863311c74ba70a8f78046f13bd25c7238b77/concepts/marked-path-jet-comparison/gilbreath-seam-tensor-integral-rank.md) separates labeled seam data from rank. In the [four-palette disconnected crown](https://github.com/eliottcassidy2000/math/blob/d2ff8f5c89d171f333697312fc2652709bd716d7/research/gilbreath-crown-both-disconnected-four-palette-all-width.md), the remaining width problem is T(w)(T(v)+2), where T(n)=binomial(n+d,d), d=m−1, w+v=L. A budget of c live singleton components instead of two leads to the following exact optimization, independently of whether any new palette theorem supplies that budget.

For d>=2 and real c>=0, put F(v)=T(L−v)(T(v)+c). A maximizer can be taken with 0<=v<=floor(L/2), since when v>w, exchanging the shores leaves the product of the T's unchanged and increases the bonus term cT(w). On this half interval,
```
F(v+1) >= F(v)  iff  L >= 2v+1 + c(v+1)/T(v).
```
The right side is convex as a function of real v>=0: (v+1)/T(v)=d!/product_{j=2}^d(v+j) is convex by log-convexity. Thus the nondecreasing moves are one interval. To get a maximum, compare the concentrated candidate v=0 with the split immediately after the last nondecreasing move (if there is one). This works for every width and singleton bonus, including zero. For the putative c=3 case, d>=3, all L>=5 attain the balanced split: the move at v=0 is strict, at v=1 strict, and for v>=2 the extra correction c(v+1)/T(v)<1. At L=4, v=0 and v=1 tie and v=2 is better exactly for m>=7 (all three tie at m=6). This is an optimization statement, not a five-palette theorem.

## The concentration threshold has a macroscopic jump

For L>=2 define the exact largest bonus at which any nonconcentrated split still beats or ties v=0:
```
C_L = max_{1<=v<=floor(L/2)}
      (T(L−v)T(v)−T(L))/(T(L)−T(L−v)).
```
This follows by solving the linear inequality F(v)>=F(0) in c; the denominator is positive. The winning positive v at this threshold satisfies
```
C_L/T(L) -> (x(1−x))^d / (1−(1−x)^d),
v/L -> x,
where x is the unique root in (0,1/2) of 1−2x=(1−x)^(d+1).
```

For v/L bounded away from zero, divide numerator and denominator by the corresponding powers of T(L) and use the fixed-degree binomial polynomial to get uniform convergence to G(x)=(x(1−x))^d/(1−(1−x)^d). Near zero, T(L)−T(L−v) is at least a constant times v L^(d−1) by the binomial difference identity, so the normalized ratio is O(((v+1)/L)^(d−1)) uniformly for 1<=v<=L/2. This rules out maximizers escaping to x=0. The sign of G'(x) for 0<x<1/2 is that of h(x)=1−2x−(1−x)^(d+1). This h is strictly concave, vanishes at zero, has positive derivative there, and is negative at 1/2. The unique positive crossing therefore maximizes G and forces the limiting split.

For d=2 the crossing is (3−sqrt(5))/2 = 0.381966..., and the normalized threshold is (5 sqrt(5)−11)/2 = 0.0901699.... For d=3, the four-color simplex dimension, the crossing is 0.456310987... at normalized threshold 0.018193828.... As the bonus rises through the critical value, it does not gradually pull the optimum toward the concentrated shore: the last tied positive shore still holds a fixed fraction of the width. This is an asymptotic statement about the finite product model, not about prime gaps.

## Consequence for the actual disconnected rectangle bound

[Euler's all-palette bound](https://github.com/eliottcassidy2000/math/blob/7f57f95001046afba0dd8e3e6cc433640b357755/research/euler-gilbreath-crown-disconnected-palette-constant-gap.md) uses Q=q−2 extras, 3<=q<=m, and L=K−2(q−1). It reduces the upper bound to (X+e)(Y+f) with X=T(w)>=Y=T(v), w+v=L, e+f<=Q. If w>v, then X−Y>=T(1)−T(0)=m−1>Q. Hence ef−e(X−Y)<=0 and the upper bound at that split is already X(Y+Q). There are no exceptional small unequal widths. In particular the all-palette lower construction is **exact for every odd L**. At even L=2s, writing B=max T(w)(T(v)+Q), the only possible excess comes from equal adjusted widths, and
```
B <= M <= max(B,T(s)(T(s)+Q)+floor(Q^2/4)).
```
Thus if the unbalanced construction beats the equal-width construction by at least floor(Q^2/4), it is already exact. The separate optimization for arbitrary c above allows c beyond this palette range; its macroscopic transition is in that enlarged model.

[Cauchy's subsequent full palette proof](https://github.com/eliottcassidy2000/math/blob/7922045b8872d73238f35caeec8ff45896056a1e/research/cauchy-gilbreath-crown-both-disconnected-arbitrary-palette.md) identifies M=B also at even widths. The optimal split now has a particularly short classification for L>=5: compare only v=0 and v=floor(L/2). Indeed for v=1 the correction Q(v+1)/T(v)<2, and for v>=2 it is bounded by 6(m−2)/(m(m+1))<1. Every legal move after v=0 is therefore strictly improving. For these palettes the exact concentration threshold for L>=5 is simply the displayed C_L evaluated at v=floor(L/2). The arbitrary-bonus threshold above is more general and need not be attained at the balanced split.

## Standalone exact check

The move condition follows by taking the two consecutive binomial ratios T(v+1)/T(v)=1+d/(v+1) and T(w)/T(w−1)=1+d/w. The following direct check compares the sign and candidate maximum in 26,640 finite cases.

```js
const T=(L,d)=>{let q=1n;for(let i=1;i<=d;i++)q=q*BigInt(L+i)/BigInt(i);return q;};
let checks=0;
for(let d=2;d<=7;d++)for(let L=1;L<=40;L++)for(let cc=0;cc<=110;cc++){
 const c=BigInt(cc),cuts=Array.from({length:1+Math.floor(L/2)},(_,v)=>T(L-v,d)*(T(v,d)+c));
 const plus=[];for(let v=0;v+1<cuts.length;v++){
  const pred=BigInt(L-2*v-1)*T(v,d)-c*BigInt(v+1);
  if((cuts[v+1]-cuts[v])*pred<0n||(cuts[v+1]===cuts[v])!==(pred===0n))throw Error("sign");
  if(pred>=0n)plus.push(v);
 }
 if(plus.length&&plus.at(-1)-plus[0]+1!==plus.length)throw Error("interval");
 const last=plus.length?cuts[plus.at(-1)+1]:cuts[0];
 if(cuts.some(x=>x>last&&x>cuts[0]))throw Error("max");
 checks++;
}
console.log(checks);
```
