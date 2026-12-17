# Involution norm sieve for the last two nonsplit characteristic classes

The [29-class repair theorem](https://github.com/eliottcassidy2000/math/blob/4cf12cad7a74dfbeb9c399a55dd038723eab2c3e/research/lonely-runner-64-phase-three-cubics-most-characteristics.md) leaves 1,31,63 mod 64. The last two classes now have finite exact *necessary* candidate lists for a vanishing singleton. In class 31 there are **13,300** candidates, none above **2,297,495,327**. In class 63 there are **6,274** candidates, none above **394,264,447**. Every prime in either class not on its list automatically passes the 64-phase repair test before any cubic is read. The exact sieve does not settle every prime on those lists, or the split class 1. 

## Complementary sparsity from an involution

In K=Q(z), where z is a primitive 64th root, put sigma(z)=(-1)^theta z^(-1). For p=63 mod 64 choose theta=0, and for p=31 mod 64 choose theta=1. Then sigma coincides with Frobenius after reduction at a primitive 64th root in characteristic p. Write i=z^16, so sigma(i)=-i. For the singleton F=Σ_(j=0)^31 f_j z^j, with every f_j equal to ±1, form

    A=(F+sigma F)/2,    B=(F−sigma F)/(2i).

Both are integral elements of the degree-16 fixed field. If F vanishes at the chosen root, F^p vanishes too, so A and B vanish at that root. For each j=1,…,15 the two positions j and 32−j contribute to just one of the plus and minus halves. Their coefficient magnitudes after dividing by 2 are precisely 0 and 1. The unpaired f_0 is in A, and f_16 z^16 is in the minus half. Division by i sends the latter to ±1, permutes the paired supports and changes signs but not their magnitudes. Therefore **at least one** of A,B, after a possible overall sign change, is of the form

    1+Σ_(j=1)^15 c_j (z^j − (-1)^(theta*j) z^(32−j)),
    c_j in {-1,0,1}, at most seven nonzero.

This is nonzero as a number because its degree-<32 cyclotomic expression has constant 1. Enumerate these 1,266,027 sparse words for each theta. Its fixed-field norm must be divisible by p if it vanishes. Its absolute norm is also at most 15^8 without a computation: average squared modulus over the 32 primitive roots is 1+2·support ≤15, by Parseval in Q[X]/(X^32+1). The squared moduli duplicate in pairs under sigma, so apply the geometric-mean bound on the 16 distinct embeddings.

## Exact norm computation

Repeatedly form f(z)f(−z), keep the even powers and reduce using the negative wrap relation. Stop at Q(i). The norm down to Q(i) is rational, since sigma commutes with the cyclotomic Galois action and acts on Q(i) by conjugation. Its absolute integer value is the absolute degree-16 fixed-field norm: squaring either gives the full degree-32 norm. The calculation uses exact integers in JS. Before the last stage the degree-four coefficients have absolute value at most 60^4. Indeed each conjugate is a product of eight of the original valuations, and the sum of squared moduli at all 32 originals is at most 480. Its coefficient is an average of those conjugate values with unit weights. Thus the sum of the absolute coefficients is at most 4·60^4 and its square is below 2^53, so even intermediate sums in the final convolution are exact. In the earlier stages the elementary l1 bound by successive squaring from 15 is enough.

| residue mod 64 | distinct absolute norms | largest norm | candidate primes | largest candidate |
| ---: | ---: | ---: | ---: | ---: |
| 63 | 17307 | 706840961 | 6274 | 394264447 |
| 31 | 47660 | 2297495327 | 13300 | 2297495327 |

These candidates are not proof of vanishing: the dense complementary component must vanish at the *same* root. This supplies a next finite join, rather than a reason to identify the candidate list with the obstruction set.

Archive transfers: agency of the [guarded aliquot observers](https://github.com/eliottcassidy2000/math/blob/2cdd5c12c4a3ae197c72744e195b34c15edc4879/05-knowledge/results/session84_guarded_unification_20261028/check_observers.py) comes from tracking the named fiber rather than a scalar; the [Petersen pentagon operator and carry cocycle](https://github.com/eliottcassidy2000/math/blob/2cdd5c12c4a3ae197c72744e195b34c15edc4879/04-computation/experiments/collatz_pentagon_operator_20260930.py) distinguishes transporting a mark through a quotient from just counting its size; [AMM 12592 parity rounding](https://github.com/eliottcassidy2000/math/blob/2cdd5c12c4a3ae197c72744e195b34c15edc4879/05-knowledge/results/amm12592-r128-lp-parity-rounding-boxeph.md) motivates replacing a parity pairing by integral coordinates before bounding anything.

```js
function sparseNorm(theta){
 const a=new Float64Array(32),v=[32,16,8,4,2].map(n=>new Float64Array(n));
 const norms=new Set();a[0]=1;let count=0,maximum=0;
 function norm(){v[0].set(a);
 for(let h=0;h<4;h++){
  const u=v[h],t=v[h+1],m=t.length;t.fill(0);
  for(let i=0;i<m;i++){
   const x=u[2*i],y=u[2*i+1];if(!x&&!y)continue;
   for(let j=i;j<m;j++){
    const z=u[2*j],w=u[2*j+1],c=j===i?1:2,k=i+j;
    if(x&&z)t[k&(m-1)]+=(k<m?c:-c)*x*z;
    if(y&&w)t[(k+1)&(m-1)]+=(k+1<m?-c:c)*y*w;
   }
  }
  for(const x of t)if(!Number.isSafeInteger(x))throw [theta,h,x];
 }
 const [x,y]=v[4];if(!x||y||Math.abs(x)>15**8)throw [theta,x,y];return Math.abs(x);
 }
 function gen(j,k){if(j===16){count++;const x=norm();norms.add(x);if(x>maximum)maximum=x;return}
  gen(j+1,k);
  if(k<7){for(const t of [-1,1]){a[j]=t;a[32-j]=(theta*j&1)?t:-t;gen(j+1,k+1);}
  a[j]=a[32-j]=0;}
 }
 gen(1,0);
 let primes=[];for(let p=3;p<Math.sqrt(maximum)+1;p+=2)if(primes.every(q=>q*q>p||p%q))primes.push(p);
 const good=new Set();for(let n of norms){while(n%2===0)n/=2;for(const p of primes){if(p*p>n)break;if(n%p)continue;if(p%64===(theta?31:63))good.add(p);while(n%p===0)n/=p;}if(n>1&&n%64===(theta?31:63))good.add(n)}
 return {theta,count,maximum,N:norms.size,good:[...good].sort((a,b)=>a-b)};
}
const R=[sparseNorm(0),sparseNorm(1)];
if(String(R.map(x=>[x.count,x.N,x.maximum,x.good.length,x.good.at(-1)]))!==
 "1266027,17307,706840961,6274,394264447,1266027,47660,2297495327,13300,2297495327")
  throw Error("norm sieve");
console.log(JSON.stringify(R));
```
