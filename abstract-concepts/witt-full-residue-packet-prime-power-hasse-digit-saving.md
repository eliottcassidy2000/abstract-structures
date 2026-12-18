# Prime-power digits in a complete wild Hasse packet

This extends the [one-digit saving for 2≤m≤p](https://github.com/eliottcassidy2000/math/blob/108140402a1dc559c38c67c568b38f7a5a081d4f/research/littlewood-witt-hasse-full-residue-packet-exact-one-digit-saving.md) using the [many-center inverse formula](https://github.com/eliottcassidy2000/abstract-structures/blob/35e3d7b6d8da4eeb12f8ad4ddf9bf33b76faf880/abstract-concepts/witt-many-center-hermite-worst-smith-precision.md). It concerns the largest Smith exponent of a scalar marked chart, not the full Smith spectrum or a global arithmetic comparison.

## The law

Work in the integers of a finite **unramified** extension of Q_p with residue field of order q=p^f. Take q centers b+p^v u_i at depth v≥1, with u_i representing all residues and arbitrary higher lifts. Give each center m Hasse reads, from order 0 to m−1, on polynomials of degree below qm. Define the saving D by writing the largest Smith loss as v(qm−1)−D. If p divides m, put s=v_p(m). Then:

1. Always D≥s.
2. Write j=m−1. If q−1 divides j, set ℓ=j/(q−1). If adding m to ℓ−1 is carry-free in base p, then **D=s**, attained by the last reciprocal coefficient at *every* center. For odd p this condition is also necessary for D=s; otherwise D≥s+1.
3. In particular, over Q_p, m=p^s gives exactly s saved digits for every prime p. Over the unramified extension it gives exactly s when f divides s, and at least s+1 when f does not divide s and p is odd. For example p=5, m=125, v=1 over Q_5 gives worst loss 621, not 624. Over Q_p at odd p, m=2p and v=1 gives exactly two saved digits.

## Proof

Put H_i(z)=∏_(j≠i)(1+z/(u_i−u_j)) and b_(i,r)=[z^r]H_i(z)^(−m). Here H_i≡1−z^(q−1) mod p, because the translated packet runs over the whole residue field. The inverse formula gives
```
D = min_(i,0≤r<m) ((m−1−r)v + v_p(b_(i,r))).
```
Indeed the constant inverse factor has loss vm(q−1), and rescaling z costs rv at order r.

The logarithmic derivative is integral after division by m:
```
(r/m)b_(i,r) = −[z^(r−1)] H_i'(z) H_i(z)^(−m−1)   (r≥1).
```
Thus v_p(b_(i,r))≥max(0,s−v_p(r)). For r=m−1−d, r≥1, if v_p(d+1)<s then v_p(r)=v_p(d+1)≤d. Otherwise d≥p^s−1≥s. This proves D≥s; for odd p, p^s−1>s and v_p(d+1)<d for d≥1, so every strictly lower order gives more than s. The constant coefficient has weight (m−1)v, with the same inequalities.

At j=m−1, j is a unit. Reduce the derivative formula mod p. It is zero unless (q−1)|j; when j=(q−1)ℓ, its value is (q−1) times binomial(m+ℓ−1,ℓ−1). By the base-p binomial criterion this is a unit precisely when adding m and ℓ−1 has no carry. The residue computation does not depend on i or on a higher lift. If m=p^s and (q−1)|j, then ℓ−1<m, so adding it to p^s has no carry. The divisibility condition is exactly f|s. For q=p, odd p and m=2p, the top index is not a multiple of p−1; at one index lower, r=2(p−1) is a unit and the derivative coefficient is (p−1)(2p+1), also a unit. This gives D=2 at depth one.

## Gilbreath dictionary

At p=2 and m=2^s, the same all-ones binary index m−1 gives an all-ones Pascal row modulo 2. Hence the order-(m−1) absolute-difference apex reads the XOR of *all* m inputs, since the sign disappears mod 2. In the Hasse calculation that index instead prices the worst inverse loss, and the derivative sees s saved digits. The common address comes from the digit test; it does not transfer a prime-gap estimate or make the unsigned integer difference map linear.

## Exact checks

The test below covers 588 cases over the prime fields, including higher lifts and depths one to three. As a further cross-check over the unramified quadratic extension of Q_3 using x²+1, each of two complete residue lift sets gave savings 2,2,2,3,4 at m=3,6,9,18,27, unchanged at the three depths tested. The extra digits in the cases where the carry test fails are examples, not a further universal formula.

```js
console.log((() => {
const vp=(n,p)=>{if(!n)return Infinity;let s=0;while(n%p===0n){n/=p;s++;}return s;};
function loss(p,m,u,v){
 const P=BigInt(p),mod=P**BigInt(12+vp(BigInt(m),P)), red=x=>((x%mod)+mod)%mod;
 function inv(x){let q=mod,w=red(x),a=0n,b=1n;while(w){let t=q/w;[q,w]=[w,q-t*w];[a,b]=[b,a-t*b];}if(q!==1n)throw Error("not unit");return red(a);}
 const ans=[];
 for(const a of u){
  let row=Array(m).fill(0n);row[0]=1n;
  for(const b of u)if(a!==b){
   const unit=red(-inv(BigInt(a-b)));let C=1n,pow=1n;const col=[1n];
   for(let j=1;j<m;j++){C=C*BigInt(m+j-1)/BigInt(j);pow=red(pow*unit);col.push(red(C*pow));}
   const next=[];for(let j=0;j<m;j++){let s=0n;for(let i=0;i<=j;i++)s+=col[i]*row[j-i];next.push(red(s));}row=next;
  }
  ans.push({end:vp(row[m-1],P),delta:Math.min(...row.map((c,j)=>(m-1-j)*v+vp(c,P)))});
 }
 return ans;
}
let count=0, extras=[];for(const [p,max] of [[2,16],[3,27],[5,125],[7,49]])for(let m=p;m<=max;m+=p){
 const s=vp(BigInt(m),BigInt(p));
 const j=m-1,ell=j/(p-1);
 let cert=Number.isInteger(ell);
 if(cert){let a=m,b=ell-1;while(a||b){if(a%p+b%p>=p){cert=false;break;}a=Math.floor(a/p);b=Math.floor(b/p);}}
 for(let seed=0;seed<4;seed++){
  const u=Array.from({length:p},(_,i)=>i+p*((i*i+seed*i*19+seed*seed+i*i*seed*13)%101));
  for(let v=1;v<=3;v++){
   const r=loss(p,m,u,v),d=Math.min(...r.map(x=>x.delta));if(d<s||cert&&r.some(x=>x.end!==s||x.delta!==s)||p>2&&!cert&&d<=s)throw Error(JSON.stringify({p,m,u,v,d,s,cert}));count++;
   if(seed===0&&v===1&&(m===p**s||m===2*p))extras.push([p,m,d]);
  }
 }
}
return {count,extras};
})());
```
