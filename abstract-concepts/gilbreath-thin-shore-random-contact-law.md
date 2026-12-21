# Random contacts on both shores: exact finite law and survival limit

In the [two-matching contact model](https://github.com/eliottcassidy2000/abstract-structures/blob/252ed669bf7fd399c3d728870a78e2f0b192ecad/concepts/marked-path-jet-comparison/gilbreath-thin-shore-contact-gcd.md), let H be the original torsion order and H' the order after contact. The half-cycle lengths are the cycle lengths of a uniform derangement of n. Choose u distinct named contacts uniformly on shore B and v uniformly on shore C, independently of each other and of the matching. Do not contact both thin labels.

For fixed d>=2, along multiples of d,
```
Pr(d divides H' | d divides H) ->
  [d binomial(u+v,u)−d+1] u! v! / product_{j=0}^{u+v−1}(1+dj).
```
The empty product is one. For u=v=1 the probability is one even at finite n. Two contacts on one shore have limiting survival 2/(d+1); adding one contact on the opposite shore does not change it. Two contacts on *each* shore have limit 4(5d+1)/((d+1)(2d+1)(3d+1)), or 44/105 for d=2. The interaction is not the product of two independent single-shore tests.

## Exact cycle inventory

Assume every half-cycle length j is a multiple of d, and write m=j/d. In a given cycle, all selected indices on one shore must be congruent mod d. If both shores select indices, the difference must be a *globally shared* offset h mod d. At fixed h the single-cycle polynomials for no double-contact and double-contact are respectively
```
A_j = 1 + d((1+x)^m−1) + d((1+y)^m−1),
B_j = d((1+x)^m−1)((1+y)^m−1).
```
Here the factor d in B_j chooses one residue and the fixed h determines the other. A configuration with a double-contact cycle uniquely determines h; a configuration without one works with all d values. Thus the exact joint count given the half-cycle multiset is the coefficient of x^u y^v in d product(A_j+B_j)−(d−1)product A_j. If any j is not divisible by d, the count is zero. Divide by binomial(n,u)binomial(n,v) for the probability given the matching. The direct replay below checks this cycle calculation in 393 cases.

## Averaging the count

Put N=n/d and use z to mark total half-cycle length divided by d. The weighted derangement generating function for all cycle lengths divisible by d is (1−z)^(-1/d): a cycle of length dm contributes z^m/(dm), and d>=2 means fixed points are already excluded. The contact numerator, in the same normalization, is the coefficient of z^N x^u y^v in
```
d (1−z)^(1−1/d) / (1−z(1+x)(1+y))
 − (d−1) (1−z)^(2−1/d) / ((1−z(1+x))(1−z(1+y))).
```
Indeed insert A_j+B_j or A_j in the cycle series, exponentiate, and correct for configurations with no double-contact cycle as above. This numerator divided by [z^N](1−z)^(-1/d) and by binomial(n,u)binomial(n,v) is the exact conditional probability for finite n.

For fixed u,v, the first term's x^u y^v coefficient has leading pole of order u+v+1/d with coefficient d binomial(u+v,u) at z=1. The binomial counts the choices of x versus y in the highest-order term of the geometric expansion; any use of the xy term reduces the pole order. The second coefficient has the same pole order with coefficient −(d−1). Ordinary binomial coefficient asymptotics give a numerator asymptotic to [d binomial(u+v,u)−d+1] N^(u+v+1/d−1)/Gamma(u+v+1/d). The conditioning denominator is asymptotic to N^(1/d−1)/Gamma(1/d), and the two contact subset counts to (dN)^(u+v)/(u!v!). Canceling gives the stated limit. This samples finite registers, not actual prime tapes or all physically realizable pocket contacts.

## Direct replay

```js
function* sub(n,k,j=0){if(!k){yield [];return;}for(let i=j;i<=n-k;i++)for(let a of sub(n,k-1,i+1))yield [i,...a];}
function bin(a,b){if(a<b)return 0;let t=1;for(let i=1;i<=b;i++)t=t*(a+1-i)/i;return t;}
function* types(n,d,j=d){if(n===0){yield [];return;}for(let i=j;i<=n;i+=d)for(let t of types(n-i,d,i))yield [i,...t];}
function direct(L,d,u,v){
 const n=L.reduce((a,b)=>a+b,0),C=[],I=[];
 for(let [j,l] of L.entries())for(let i=0;i<l;i++){C.push(j);I.push(i%d);}
 let ans=0;for(let X of sub(n,u))for(let Y of sub(n,v)){
  let B=[],D=[],h=null,ok=true;
  for(let [S,R] of [[X,B],[Y,D]])for(let x of S){let j=C[x],i=I[x];if(R[j]!==undefined&&R[j]!==i)ok=false;R[j]=i;}
  for(let j=0;j<L.length;j++)if(B[j]!==undefined&&D[j]!==undefined){let o=(D[j]-B[j]+d)%d;if(h!==null&&h!==o)ok=false;h=o;}
  ans+=+ok;
 }return ans;
}
function predicted(L,d,u,v){
 let dp=new Map([["0,0,0",1]]);
 for(let z of L){
  let next=new Map();
  for(let [key,x] of dp){let [a,b,h]=key.split(",").map(Number);
   for(let i=0;i<=u-a;i++)for(let j=0;j<=v-b;j++){
    let w=bin(z/d,i)*bin(z/d,j)*(i||j?d:1)*(i&&j&&!h?d:1);
    let k=[a+i,b+j,+(!!(h||i&&j))].join();next.set(k,(next.get(k)||0)+x*w);
   }
  }dp=next;
 }
 return (dp.get([u,v,0].join())||0)+(dp.get([u,v,1].join())||0);
}
let count=0;
for(let n=2;n<=9;n++)for(let d=2;d<=n;d++)if(n%d===0)for(let L of types(n,d))
 for(let u=0;u<=3;u++)for(let v=0;v<=3;v++){
  if(u>n||v>n)continue;
  if(predicted(L,d,u,v)!==direct(L,d,u,v))throw Error([L,d,u,v]);
  count++;
 }
console.log(count);
```
