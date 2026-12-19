# The singular Tribonacci second digit can be read without enumerating phases

Use the [corrected short clock](https://github.com/eliottcassidy2000/math/blob/62a8ca0ac3df9e8982195b01f43ac339101e46ba/research/chan-pak-tribonacci-cubic-norm-one-factor-three.md). Let p≡1 mod 3 be an irreducible prime for G=X³−X²−X−1 at which the root θ has order d=(p²+p+1)/3. In R=Z/p²[X]/G let β=(θ^d−1)/p mod p be nonzero. Such β is nonscalar: its trace is zero by the norm-one identity, and 3 is invertible mod p. Write ℓ for the first companion coordinate, the constant coefficient in the field frame of the cited note.

Let z be any nonzero representative of the unique projective point ℓ(z)=ℓ(βz)=0. For an initial clock x with nonzero reduction x̄, its coset contains the singular point iff Norm(z/x̄) is a cube in F_p. This tests existence before any higher digit. The new test is that, in this case, the singular phase survives to p² **iff**
```
A(x) = ℓ(x · [z/x̄])/p mod p = 0,
```
where brackets denote the multiplicative Teichmüller lift. At this precision, take any lift of u and compute [u]=u^(p³) mod p². This works because the multiplicative residues return after p³ and the principal units of R are killed by a p-th power.

## Why the missing phase is harmless at the singular point

Write θ=[θ̄](1+pτ), so β=dτ. At any singular phase j, z=c x̄ θ̄^j for a scalar c in F_p^×. Multiplicativity gives [z/x̄]=[c][θ̄]^j. The correction from replacing [θ̄]^j by θ^j in the read is p j times a scalar multiple of ℓ(τz) mod p²; it is zero by singularity. Therefore ℓ(xθ^j)/p ≡ A(x)/c mod p. Its zero/nonzero status does not require the phase j. This argument applies to the second digit only; replacing the phase in higher jets without extra tests is not justified. For a fixed residue seed in the singular coset, the surviving second digits form an affine plane among its p³ seed lifts: the linear part is the nonzero functional v↦ℓ(v·z/x̄).

## The three named clocks obey a midpoint law

For the normalized skew seeds, x_IP²=x_II x_PP in the integral cubic ring. Fix the *same* representative z for each seed, and let y_x=x[z/x̄]. The adjusted seeds still satisfy y_IP²=y_II y_PP and now all reduce to z. Expanding that relation mod p² gives 2y_IP−y_II−y_PP=0 mod p². Whenever all three occupy the singular coset,
```
2A(IP)=A(II)+A(PP) mod p.
```
In particular, survival of any two singular second digits forces survival of the third. If the three cosets are distinct, only one clock has any singular phase and the same-coset inference does not apply. Equal individual zero counts alone do not supply this marked lift relation.

For z chosen as the first of θ²,θ,θ+θ²,…,θ+(p−1)θ² satisfying the two equations, the residues A at 67 are (2,53,37), and at 157 are (138,24,67). At 31 just PP has a singular phase, with A=17 under this choice. At 37 none of the three is in the singular coset. A finite screen through 4000 found 83 irreducible maximal-short primes with nonzero β and 79 singular clock–prime pairs; **all 79 die at precision p²**. Direct companion orbits cross-check the formula through 331 including the nonzero scalar relating its residue to the observed one. No statement is made about all primes or Chan–Pak attainment.

## Exact screen

All arithmetic in this bounded replay is exact with JS Numbers.
```js
const I=[1,0,0],X=[0,1,0],mod=(x,p)=>((x%p)+p)%p;
function mul(a,b,p){
 let v=[0,0,0,0,0];
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)v[i+j]+=a[i]*b[j];
 for(let i=4;i>=3;i--)for(let j=1;j<=3;j++)v[i-j]+=v[i];
 return v.slice(0,3).map(x=>mod(x,p));
}
function pow(a,n,p){let b=I;for(;n;n=Math.floor(n/2)){
 if(n%2)b=mul(a,b,p);a=mul(a,a,p);
}return b;}
const one=a=>a[0]===1&&!a[1]&&!a[2];
function prime(p){for(let q=2;q*q<=p;q++)if(p%q===0)return false;return true;}
const seed=[[81281,95481,190337],[82467,97335,193995],[83673,99225,197721]];
let primes=0,singular=0,live=0;
for(let p=7;p<=4000;p+=3){
 if(!prime(p)||Array.from({length:p},(_,x)=>x).some(x=>mod(x*x%p*(x-1)-x-1,p)===0))continue;
 const M=p*p+p+1,d=M/3,Q=p*p;
 let n=d,P=[];for(let q=2;q*q<=n;q++)if(n%q===0){P.push(q);while(n%q===0)n/=q;}if(n>1)P.push(n);
 if(!one(pow(X,d,p))||P.some(q=>one(pow(X,d/q,p))))continue;
 const b=pow(X,d,Q).map((x,i)=>mod(x-I[i],Q)/p);
 if(!b.some(Boolean))continue;
 primes++;
 const z=[[0,0,1],...Array.from({length:p},(_,i)=>[0,1,i])].find(x=>!mul(b,x,p)[0]);
 const chi=x=>pow(x,M*(p-1)/3,p)[0],target=chi(z),A=[];
 for(const [u,v,w] of seed){
  const a=[u,w-v,v].map(x=>mod(x,Q)),a0=a.map(x=>x%p);
  if(chi(a0)!==target){A.push(null);continue;}
  singular++;
  const t=mul(z,pow(a0,p**3-2,p),p),j=mul(a,pow(t,p**3,Q),Q)[0]/p;
  if(!j)live++;A.push(j);
 }
 if(A.every(x=>x!==null)&&mod(2*A[1]-A[0]-A[2],p))throw Error("midpoint");
}
if([primes,singular,live].join()!=="83,79,0")throw Error("screen");
```

## Three archival comparisons

- [Staircase anti-palindrome](https://github.com/eliottcassidy2000/math/blob/51cba80533a4a510301075293eaadb7d3d40e89e/01-canon/theorems/THM-316-staircase-antipalindrome.md): make endpoints comparable by transporting the named vertex, not by equal total Hamilton counts. Here the common z performs the registration for a different observable.
- [AMM 12592 dyadic ballot cut](https://github.com/eliottcassidy2000/math/blob/19f6cb648258f18da0808fea09de293134885ac5/01-canon/theorems/THM-3329-r128-triple-closure-attractor-rule-and-golden-attainment-to-1023.md): a forced scalar condition can be invisible to coordinate bounds. Here p² survival inside one residue seed is a codimension-one linear condition, independent of the count of phases.
- [Presentation-fiber orbit audit](https://github.com/eliottcassidy2000/math/blob/140f2dda7ab4fe61d8afbc495d2af448b11a47ff/01-canon/theorems/THM-4812-presentation-fibres-7-and-21-are-absent-at-every-order-orbit-product-lemma-vertex-transitive-lemma-closed-window.md): dividing by automorphisms changes what the count sees. Here scalar quotienting is allowed for vanishing only after accounting for its exact action on the retained digit.
