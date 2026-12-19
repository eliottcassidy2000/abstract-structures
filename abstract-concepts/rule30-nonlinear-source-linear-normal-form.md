# The universal linear normal form for Rule 30 forcing

The [injective incomplete-cut ray](https://github.com/eliottcassidy2000/abstract-structures/blob/16b2ea52a68258e7ec77e1fc7e4f8c3fbef0b134/abstract-concepts/rule30-incomplete-lucas-two-state-and-injective-ray.md) treats the forcing cells as symbols. Does imposing Rule 30's dynamics provide extra universal linear relations among them? **No.** As Boolean functions of arbitrary finite initial rows, the forcing bits at distinct space-time cells are linearly independent, even modulo affine functions of the input. For the family of both state and source bits, the ordinary update equations generate every universal affine identity. This result is about varying inputs, **not** the stationary center of the single fixed impulse.

## The endpoint derivative

Write u_t(i) for a state bit. With Rule 90 as the linear part, the forcing is `V_t(i)=u_t(i)(1+u_t(i+1))`. Its input interval is [a,b]=[i−t,i+t+1]. Differentiating in a flips u_t(i) exactly, by left permutivity, and leaves u_t(i+1) unchanged. Thus as a Boolean function,

    ∂_a ∂_b V_t(i) = ∂_b u_t(i+1).

At the all-zero row, a single bit at b reaches i+1 at time t along the left edge of its light cone. The right side is therefore 1, including t=0. For any other forcing cell with interval no wider than [a,b], the same mixed derivative vanishes unless its interval equals [a,b]. The endpoints identify (t,i) uniquely.

In a proposed finite linear relation, pick a widest remaining forcing interval and apply this mixed derivative. All smaller or different equal-width intervals, and all affine input terms, vanish. Its own coefficient is forced to zero. Descending proves independence. Equivalently, define one four-input differential report per named pair of endpoints; ordered by width the resulting matrix is triangular with diagonal 1. For Rule 30 all reports may use the zero background.

On an n-cell input interval, the allowed pairs have odd separation. They are exactly the edges of the complete bipartite graph between the even and odd input positions. Hence forcing-only rank is **floor(n²/4)**; including all n input bits and 1 gives **1+n+floor(n²/4)**. This is a labeled edge dictionary, not a statement about tournament isomorphism classes. A triangular rank calculation is insufficient if endpoints are forgotten.

## Completeness of the update identities

In the vector space of finite formal affine combinations of the state and forcing symbols, eliminate each positive-time state by the update equation `u_(t+1)(i) = u_t(i−1)+u_t(i+1)+V_t(i)`. What remains is a finite sum of initial bits, forcing bits and a constant. If it is universally zero, the derivative argument kills every forcing coefficient and then the affine input coefficients are zero. The same proof works for the Rule 150 split with source `u_t(i)u_t(i+1)`. The two splits separately have this normal form; they should not be declared jointly independent, since their sources differ by u_t(i).

## The nonlinear permutive control class

The endpoint argument extends to the eight nonlinear left-permutive elementary rules **30, 45, 75, 120, 135, 180, 210, 225**, and their eight distinct reflections. Indeed a nonlinear left-permutive rule has the unique form

    f(l,c,r) = l + g₀ + g₁c + g₂r + cr.

With the affine part removed use source cr. The endpoint mixed derivative is again the rightmost derivative of u_t(i+1). The rightmost input passes through one gate per step, and a gate is open just when its center bit equals 1+g₂. At stage s, the center is the state at site i+t−s at time s; its leftmost input is i+t−2s. Set these descending input positions in order. Left permutivity makes the required center value attainable exactly once at each step; previously set gates do not depend on later, smaller positions. Hence all gates can be open at once and the endpoint mixed derivative is nonzero at the resulting base row. Because the positions are distinct and determine the gate vector triangularly, the open path has exact proportion 2^(−t) among uniform initial rows. This proportion and the tuned base are not needed for Rule 30's zero-background argument. No claim is made that these sixteen are the only elementary rules with source independence.

For the fixed-seed prize, a linear cancellation using the actual forces must now use a property specific to the seed or to a strictly smaller set of reachable configurations. The theorem allows universal **nonlinear** relations; for example two adjacent Rule 90 split markers cannot both be 1, since they are oriented 10 occurrences. This is a useful next distinction from the binary Gilbreath tail, where there is no forcing term once the reset is attained.

The derivative method builds on the [earlier moving-frame two-input obstruction](https://github.com/eliottcassidy2000/abstract-structures/blob/c8edd5973af5c97d57f51df8b975e64bb9468cac/abstract-concepts/wolfram-256-rule30-gilbreath-decimation-controls.md). Here both endpoints are marked at the source level, making the widest-interval independence argument possible.

## Replay

The following verifies the constructive gate witness for all eight left rules through depth 16 and identifies the reflected class.

```js
function bit(r,l,c,q){return (r>>(4*l+2*c+q))&1;}
function left(r){return (r&15)^((r>>4)&15);}
function reflect(r){
 let v=0;for(let n=0;n<8;n++)v|=((r>>n)&1)<<(((n&1)<<2)|(n&2)|(n>>2));return v;
}
function evolve(r,a,t){
 while(t--){
  const b=new Uint8Array(a.length);
  for(let i=1;i<a.length-1;i++)b[i]=bit(r,a[i-1],a[i],a[i+1]);
  a=b;
 }return a;
}
let tested=0,rules=[];
for(let r=0;r<256;r++){
 if(left(r)!==15)continue;
 const g=[0,1,2,3].map(i=>(r>>i)&1);
 if((g[0]^g[1]^g[2]^g[3])!==1)continue;
 rules.push(r);
 for(let t=0;t<=16;t++){
  const z=3*t+5,b=new Uint8Array(2*z+5), gate=1^g[0]^g[1];
  for(let s=0;s<t;s++){
   const d=z+t-2*s;
   if(evolve(r,b,s)[z+t-s]!==gate)b[d]^=1;
  }
  let mixed=0;
  for(let p=0;p<4;p++){
   const a=b.slice();a[z-t]^=p&1;a[z+t+1]^=p>>1;
   const u=evolve(r,a,t);
   mixed^=u[z]&u[z+1];
  }
  if(mixed!==1)throw Error([r,t]);tested++;
 }
}
console.log({tested,rules,reflected:rules.map(reflect).sort((a,b)=>a-b)});
```
