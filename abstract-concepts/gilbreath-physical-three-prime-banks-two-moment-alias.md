# Two moments agree on two actual three-prime wheels

The [matched-moment gate](https://github.com/eliottcassidy2000/math/blob/300a790270ca81107303f13c74913fcfb7ef7b03/research/gilbreath-collision-free-matched-moment-clearance-gates.md) gives a three-step categorical example. Here are actual prime moduli and a common protected chart with eleven marks. It is a modified chart, not the original shift-thirty endpoints.

## Exact inverse at this fixed mean and variance, without a cutoff

For ordered integer eligible counts a≤b≤c, write S and T for joint survival at one and two named sites. The union bound gives 1−S≤3/a. Once a is fixed put U=1−S/(1−1/a) and V=1−T/(1−2/a). With s=1/b+1/c and h=1/(bc), U=s−h and V=2s−4h. Thus h=U−V/2 and s=2U−V/2. The remaining pair is determined by the sum s/h and product 1/h of its denominators. This gives an unbounded inverse census for *any* input S,T with 0<S<1 and a≥3.

At S=675/736 and T=135/161 only a=3,…,36 need checking. The only two sorted integer triples are (22,46,56) and (26,28,92). Their three-site clearance probabilities are 6/56672 and 6/66976, respectively, differing by exactly **3/184184**.

## Common physical wheel with eleven protected marks

Use actual prime banks (23,47,59) and (29,31,97). At these primes require respectively 1,1,3 and 3,3,5 protected residues. These choices give precisely the two eligible triples above. Here is a single constructive choice of marks and sites.

Set W=2·3·5·7·11 and P=23·29·31·47·59·97. For a selected prime q let d_q be the required protected count. Take the eleven protected offsets to be W times representatives of the CRT residue vectors j mod d_q, with j=0,…,10. Keep j=0 at zero; for j>0 put its chosen representative in [jP,(j+1)P) before multiplying by W. For tracked site h=0,1,2 use the CRT vector d_q+h and take the representative in [(h+1)P/4,(h+1)P/4+P) before multiplying by W. They are distinct, strictly inside the protected span, and cannot match a protected site since they disagree modulo all selected primes. At each selected prime multiplication by W is invertible, so the protected sites occupy exactly d_q residues and each tracked site has its own separate eligible deletion. The physical denominator is therefore q−d_q. The full set of protected marks is admissible against all primes: it is a single residue at primes ≤11 and has at most eleven residues at any larger prime. This does not certify that a translated start has all eleven protected primes.

There is also a smaller-looking constant-color version: use q=(37,61,71) or (41,43,107), with fifteen protected marks 0,W',…,14W' and tracked sites at 15W',16W',17W' (or shift the marks into the same span using the CRT recipe), where W' is the primorial through 13. At the selected primes all eighteen coordinates are distinct; the same denominator triples and probabilities result.

## Original shift-thirty chart: finite negative check

For the original protected half-offsets E=(0,30,62,99,137,167,215,245,275,305,335), I examined every distinct-prime triple through 2600 with eligible counts at least three. This includes the low-prime residue coincidences, not just q>335. Among 8,649,124 triples there are **no** matches in both moments with different eligible multisets. This is an upper-bound search: the eligible-multiset arithmetic does not require that all three chosen primes be simultaneously clean for a particular marked prefix, so its failure excludes any literal triple of the required kind in that finite range.

Replay for the inverse census:
```js
const hit=[];
for(let a=3;a<=36;a++){
  const D=BigInt(736*(a-1)*161*(a-2));
  const U=BigInt((736*(a-1)-675*a)*161*(a-2));
  const V=BigInt((161*(a-2)-135*a)*736*(a-1));
  const h=2n*U-V,s=4n*U-V;
  if(h<=0n||s%h||2n*D%h)continue;
  const bc=2n*D/h, sum=s/h;
  for(let b=BigInt(a);b*b<=bc;b++)
    if(b*(sum-b)===bc)hit.push([a,Number(b),Number(sum-b)]);
}
if(JSON.stringify(hit)!=="[[22,46,56],[26,28,92]]")throw Error("inverse census");
```
The full cutoff scan uses a modular prefilter only; exact signatures reduce the three integers (common denominator and both numerators) by their common gcd. Changing the hash cannot induce or hide a match.
```js
const scan = (B,Mmin=336)=>{
const E=[0,30,62,99,137,167,215,245,275,305,335],M=1000003,pr=n=>{for(let j=2;j*j<=n;j++)if(n%j===0)return false;return n>1;}, P=Array.from({length:B-Mmin+1},(_,i)=>i+Mmin).filter(pr).filter(p=>p-new Set(E.map(e=>e%p)).size>=3),A=P.map(p=>p-new Set(E.map(e=>e%p)).size);
const pow=(a,n)=>{let x=1;for(;n;n>>=1,a=a*a%M)if(n&1)x=x*a%M;return x;};const x=A.map(a=>(a-1)*pow(a,M-2)%M), y=A.map(a=>(a-2)*pow(a,M-2)%M);
const l=A.length,N=l*(l-1)*(l-2)/6,L=2**Math.ceil(Math.log2(N*1.33)),k=new Uint32Array(L),V=new Uint32Array(L),hits=[];
const G=(a,b)=>{while(b){let t=a%b;a=b;b=t;}return a;};
const sig=(a,b,c)=>{let d=a*b*c,n=(a-1)*(b-1)*(c-1),m=(a-2)*(b-2)*(c-2),g=G(d,G(n,m));return [d/g,n/g,m/g].join(",");};
for(let i=0;i<l;i++)for(let j=i+1;j<l;j++){let u=x[i]*x[j]%M,v=y[i]*y[j]%M;for(let w=j+1;w<l;w++){let h=(Math.imul(u*x[w]%M,0x85ebca6b)^Math.imul(v*y[w]%M,0xc2b2ae35))>>>0;let z=h&(L-1);for(;V[z];z=(z+1)&(L-1))if(k[z]===h){let c=V[z]-1,a=c>>>20,b=(c>>>10)&1023,t=c&1023;if(sig(A[a],A[b],A[t])===sig(A[i],A[j],A[w])){const u=[A[a],A[b],A[t]].sort((a,b)=>a-b),v=[A[i],A[j],A[w]].sort((a,b)=>a-b);if(u.join()!=v.join())hits.push([[P[a],P[b],P[t]],[P[i],P[j],P[w]],u,v]);};}k[z]=h;V[z]=(i<<20)+(j<<10)+w+1;}}
return {B,l,N,hits};};
console.log(scan(2600,5)); // l:374, N:8649124, hits:[]
```

## Other archive lenses

- [Rigid self-converse ternary tower grammar](https://github.com/eliottcassidy2000/math/blob/6607565a65fd8398bfc36ab77631cf3b8ab90176/01-canon/theorems/THM-2450-rigid-self-converse-classes-are-cyclic-ternary-towers.md): readers for an ordinal join multiply between strong components; here clean steps multiply each factorial-moment coordinate. In both cases, equality of a short read is weaker than equality of the factorization.
- [Cauchy transform of the complex radial layer](https://github.com/eliottcassidy2000/math/blob/88269eb0be980b117bd3b4016dec91b6c14377b3/01-canon/theorems/THM-1695-complex-radial-closed-and-the-charge-descent-path-to-gmc2.md): the proof uses the full transform, not a finite list of equal moments. Here knowing the third value, in addition to the first two, identifies a three-step polynomial.
- [Curried toothpick extension grammar](https://github.com/eliottcassidy2000/math/blob/9fef90553e5c648af46adb87480d226adc2f9b4b/01-canon/theorems/THM-5266-the-extension-grammar-curried-one-vertex-extension-count-is-a-quadratic-form-the-additive-sub-grammar-never-outputs-7-or-21-extension-graph-and-toothpick-tree-to-order-9-first-creators-are-85-percent-with-degree-blind-genealogy.md): one marked tournament extension reads a quadratic form, while a general second contact needs three-path data. An explicit physical example here separates the corresponding two- and three-site probes without invoking tournament arithmetic.

This proves a finite CRT statement on actual prime moduli, not a consecutive-prime result or Gilbreath's conjecture.
