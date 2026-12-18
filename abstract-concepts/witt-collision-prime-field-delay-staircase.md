# Prime-field collision delay: a finite moment menu

This extends [Hardy's first-visible-jet result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0428494dbf0f89605530dcb2fab504c3f9118e89/sources/hardy-witt-collision-first-visible-jet-finite-field.md). Fix a cluster of s coincident roots of a split polynomial over F_p[[t]]. The earliest nonzero named displacement has order h. Over F3, F5 and F7 the largest possible first nonzero coefficient-change order is exactly

    h * max { d*p^b <= s : b>=0, d divides p-1 }.

In particular this is a sharp bound at *every* cluster size, not only when the full delay sh is possible.

## General reduction

Let n_u count leading displacement coefficients u in F_p^* at order h; higher-order displacements have zero leading coefficient. For any choices of the higher-order terms, the first nonconstant term of product_u (1-u Z)^(n_u), say at degree J, supplies a nonzero coefficient at t^(hJ) and bounds the delay above by hJ. Taking pure displacements u*t^h attains that delay.

Write b=min v_p(n_u) over nonzero counts, and let c_u be the lowest nonzero base-p digit at position b, including zeros. By the Frobenius product rule, the first coefficient degree is p^b*j where j is the first coefficient degree of product_u (1-uZ)^(c_u). For 1<=j<=p-1 the coefficient test equals the first nonzero moment sum c_u*u^j by Newton's identities. Some such moment is nonzero by the invertible Vandermonde matrix on the nonzero field elements. Higher digits cannot affect it, because they start at degree p^(b+1). Conversely any such nonzero digit vector c can be realized with exactly p^b sum c_u leading displacements by taking counts p^b c_u and filling with stationary roots.

Thus for any prime p, define C_p(j) as the minimum sum of the digits c_u for which the moments of orders 1,...,j-1 vanish but the order-j moment does not. The sharp delay divided by h is max of j*p^b subject to C_p(j)*p^b<=s. This is a finite integer moment problem independent of thickness or cluster size.

## Exact small prime menus

    p=3:  C(j) = 1,2
    p=5:  C(j) = 1,2,6,4
    p=7:  C(j) = 1,2,3,8,15,6

Replay:
```js
for (const p of [3,5,7]) {
  const C=Array(p-1).fill(Infinity);
  for(let k=1;k<p**(p-1);k++){
    let n=k, s=0,c=[];
    for(let i=0;i<p-1;i++){c[i]=n%p;n=(n-c[i])/p;s+=c[i];}
    const v=c.map((_,i)=>i+1);
    for(let j=0;j<p-1;j++){
      if(c.reduce((a,x,i)=>a+x*v[i],0)%p){C[j]=Math.min(C[j],s);break;}
      for(let i=0;i<p-1;i++)v[i]=v[i]*(i+1)%p;
    }
  }
  console.log(p,C);
}
```
In these three tables every nondivisor j costs at least p, so it is dominated by a single cluster at the next digit b+1. Each divisor d of p-1 costs exactly d, attained by the dth roots of unity. Thus the advertised staircase is exact. It is a scalar first-signal statement, separate from the independent-variable generator bank and from recovering labels.

## The divisor staircase fails over F11

With four slopes, the leading coefficients (1,1,2,7) have vanishing first two moments over F11, and third moment 1. This gives delay 3h, larger than the divisor-only prediction 2h. It is sharp: delay 4h would force a degree-four split polynomial with nonzero constant term and only its leading and constant coefficients nonzero, requiring fourth roots of unity over F11. Such roots do not exist. An example cannot arise from just three active slopes either, since cubic splitting into three nonzero leading coefficients with the first two symmetric changes zero would require third roots of unity. Thus 4 is the exact cost of the nondivisor order 3 in the F11 menu.
