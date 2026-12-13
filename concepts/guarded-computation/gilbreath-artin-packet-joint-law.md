# Artin-thinned reset shapes: the conditional joint law

Input: [Hooley-conditional thinning and cutoff correction](https://github.com/eliottcassidy2000/math/commit/570e1c10b8e2c866aa09acb7e0e1a9623540221d). Keep its notation: k tends to infinity, u is the penultimate edit parameter, w the odd terminal offset parameter, and A the density of primes for which 2 is primitive. Use the same GRH hypothesis. This samples admissible shapes, not occurrences on consecutive primes.

Normalize x=u/k and y=w/(2k²). Among admissible two-edit shapes (x,y) converges to uniform area on 0<x<1, 0<y<x². In particular x has density 3x², y has density 3(1−√y) on (0,1), and y/x² is uniform on (0,1) independently of x. Integration gives E[y]=3/10.

Also mark Θ=0 if w has no Artin-prime factor above k, and otherwise Θ=log q/log k for the largest such factor. The joint limit factors: Θ is independent of (x,y), and its law is
```
Pr(Θ=0)=2^(-A)/B(A)
density(Θ=t)=A(2−t)^(-A)/(t B(A)), 1<t<2,
B(A)=2^(-A)+A∫_1^2 (2−t)^(-A)dt/t.
```
Two such factors are negligible, including multiplicities.

Proof: the source obtains its counting asymptotic for S_k(c k²) uniformly on compact positive c-intervals. Restricting to q with log q/log k in a compact subinterval of (1,2) replaces the factor B(A) by the corresponding integral; no such q replaces it by 2^(-A). In each case the same constant multiplies c, so differencing at endpoints gives linear y-mass. The asymptotic for the other mark v=2u−1 gives uniform x-mass on compact subintervals of (0,1). Combine the two on rectangles inside y<x², then approximate the curved boundary by finitely many rectangles. The strips x≤η or y≤η can be discarded by first bounding them by counts for y≤η; their limiting masses tend to zero as η decreases to zero. Endpoints of Θ are controlled by the source truncation bound near 2 and its reciprocal-prime estimate near 1. The extra veto at k+1 costs O(k²), lower order than k³/(log k)^(2A). Normalize by area 1/3 and B(A). The two marginal densities follow from the slice lengths. The missed-prime correction changes the shape count and the extra mark, not the normalized location under the parabola.

## A finite count that does not allocate an array out to the largest offset

For k≥32, nonprimitive wheel primes cannot veto two edited sites: q≥5 leaves at least 3 residues missing from its nonprimitive orbit, and q=3 is primitive. For primitive q≤k+1, the k−1 unchanged offsets complete the nonzero orbit exactly when the bank includes q; the possibly equal endpoint q=k+1 has q−1=k residues but there are only k−1 old offsets. The replay below handles k powers of two for which k+1 is either not prime, or 2 is not primitive at k+1. In general if q=k+1 is primitive, separately test the two edited residues against its actual incomplete orbit; it is not a simple single-vanishing rule.

For each surviving penultimate mark v=2u−1, count odd w on its exact interval by inclusion-exclusion over squarefree products of the bank's primes. No product larger than the interval's positive endpoint need be expanded. Odd multiples of such an odd product m are computed with floor/ceiling arithmetic; w=−1 is handled separately. This is an independent finite replay of the corrected count: at k=256 it uses 1,777 squarefree products rather than scanning 5,527,294 candidate shapes. At k=512 it gives 5,013,829 of 44,477,950. The code deliberately keeps the full physical terminal bound; it doesn't estimate the count from the limiting law. The trial code uses exact integer-valued JavaScript arithmetic while all intermediate integers are within its safe range.

```js
function exact(k){
 const primes=[];for(let p=3;p<=k+1;p+=2)if(!primes.some(q=>q*q<=p&&p%q===0))primes.push(p);
 const bank=primes.filter(q=>{let a=q-1,S=new Set();for(let j=0;j<k-1;j++){S.add(a);a=2*a%q;}return S.size===q-1;});
 const U=k-3,V=8*U+4*(k-1+U*(U+1))-2;
 const terms=[];
 function extend(i,M,sgn){terms.push([M,sgn]);for(let j=i;j<bank.length;j++){const q=bank[j];if(M*q>V)break;const R=M*q;extend(j+1,R,-sgn);}}
 extend(0,1,1);
 let total=0,pass=0;
 for(let u=0;u<=U;u++){let H=k-1+u*(u+1),l=4*u-1,L=l+2*H;total+=H+1;if(bank.some(q=>(2*u-1)%q===0))continue;if(l<0){pass++;l+=2;} // w is odd; count h by all m on w itself below
 let v=0;
 for(const[m,s] of terms)if(m<=L){
  const start=Math.ceil(l/m),end=Math.floor(L/m),a=Math.ceil((start-1)/2),b=Math.floor((end-1)/2);
  if(b>=a)v+=s*(b-a+1);
 }
 pass+=v;
 }
 return [total,pass,terms.length,V];
}
const results=[256,512].map(exact);
if(JSON.stringify(results.map(x=>x.slice(0,2)))!=="[[5527294,686975],[44477950,5013829]]") throw Error(JSON.stringify(results));
console.log(results);
```

[Factor partitions inside the admissible shapes](https://github.com/eliottcassidy2000/math/commit/6defae64f87b76f926976fe592b8042260285575): under the same GRH, the unrestricted good cofactor has PD(1−A) normalized log factors. A missed Artin factor is an explicit largest atom in the quadratic case; conditional on the sizes of all above-wheel factors at any fixed polynomial scale, their Artin marks are independent of the sizes and Bernoulli(A). When first taking the cap limit and then increasing the polynomial exponent, the full uncolored partition returns to PD(1). No prime-tuple occurrence claim.
