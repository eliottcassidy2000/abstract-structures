# Hexagonal Farey cycle peaks: factor the root gap, not the height

Start from the [maximum-ray quartic](https://github.com/eliottcassidy2000/math/blob/51b3e2dda5ca1a0438cf8bc34035ff036994661c/research/littlewood-hexagonal-farey-cycle-maxima-quartic-cutoff.md). A cycle peak of norm A with two smaller marked neighbors has roots k≤l for the two square edge sums, both even and neither divisible by 3. The earlier discriminant is H²=12k²l²−4k⁴−4l⁴−15, with H>0 and A=(k²+l²+H)/5.

Put d=l−k and J=2(k²+kd−2d²). Since the discriminant is positive we have l<2k, hence J=2(k+2d)(k−d)>0. Completing a different square gives

    (J−H)(J+H)=20d⁴+15.

Thus at any fixed **root gap** d there are finitely many possible cycle peaks, with no norm cutoff. Given an odd factor pair p<q of 20d⁴+15, set J=(p+q)/2 and H=(q−p)/2. Recover k by requiring 9d²+2J=(2k+d)², with k positive even and l=k+d<2k. Also k²+l²=J+5d², so A=d²+q/5. It is the **larger** factor q that has to be divisible by five. Finally test 0<k²−A≤l²−A<A and apply the original determinant-3 Gram reconstruction. This classifies candidate two-lower-neighbor configurations at a fixed gap, not just necessary local residues.

Since J≤(20d⁴+16)/2, we have k²+kd≤5d⁴+2d²+4. As A<k², every qualifying peak has A≤5d⁴+2d²+3. At d=0 the only qualifying peak is A=3 with neighbors 1 and 1; equal totals never occur at any other peak.

The exact census of all even gaps through 2048 produces just three candidates after the square and mod-3 filters: (d,k,l,H)=(0,2,2,7), (6,10,16,71), (1686,2770,4456,3962951). The latter require larger factors 247 and 17278807, neither divisible by five. Thus every noncentral cycle, at any norm, must have a peak whose two incident square roots differ by **at least 2050**. The condition does not assert that any such cycle exists, or replace the bounded-norm search.

```js
function scan(cap){
 const rows=[], discard=[], both=[]; const lim=Math.floor(Math.sqrt(20*cap**4+15)), sieve=new Uint8Array(lim+1), primes=[];for(let i=2;i<=lim;i++)if(!sieve[i]){primes.push(i);if(i*i<=lim)for(let j=i*i;j<=lim;j+=i)sieve[j]=1;}
 for(let d=0;d<=cap;d+=2){
  const N=20*d**4+15;
  let n=N, divisors=[1];for(const p of primes){if(p*p>n)break;if(n%p)continue;let z=1,L=divisors.length;while(n%p===0){n/=p;z*=p;for(let j=0;j<L;j++)divisors.push(z*divisors[j]);}}if(n>1)divisors.push(...divisors.map(x=>n*x));
  for(const p of divisors){if(p*p>=N)continue;
   const q=N/p,J=(p+q)/2,H=(q-p)/2,S=9*d*d+2*J,z=Math.round(Math.sqrt(S));
   if(z*z!==S||(z-d)%4)continue;
   const k=(z-d)/2,l=k+d;
   if(k<=0||l>=2*k||k%3===0||l%3===0)continue;
   both.push([d,k,l,H,p,q]);
   if(q%5){discard.push([d,k,l,H]);continue;}
   const A=q/5+d*d,B=k*k-A,C=l*l-A;
   if(0<B&&B<=C&&C<A)rows.push([d,A,B,C,k,l,H,p,q]);
  }
 }
 return {rows,discard,both};
}
const a=scan(2048);
if(JSON.stringify(a.rows)!=="[[0,3,1,1,2,2,7,1,15]]"||JSON.stringify(a.discard)!=="[[6,10,16,71],[1686,2770,4456,3962951]]")throw Error("factor replay");
console.log(a);
```
