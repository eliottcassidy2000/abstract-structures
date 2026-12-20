# All four Paley faces can hide three independent elliptic traces

At Paley(271) there is a labeled four-anchor face class with quartic traces **−32, 0, +32**. At Paley(331) there is one with **−36, −4, +28**, three distinct magnitudes. These are the first primes congruent to 3 mod 4 with, respectively, three distinct traces and three distinct magnitudes. The second example gives three mutually independent Frobenius angles in every odd extension. This extends the [Paley(79) twist alias](https://github.com/eliottcassidy2000/abstract-structures/blob/d9316b93678cea6783736e9db99d905fc5586146/abstract-concepts/elliptic-paley-four-anchor-face-trace-obstruction.md) and [Weil's unequal-magnitude pair at 103](https://github.com/eliottcassidy2000/math/blob/ffb1bafdf90298fe67ca70f449ed1a7a0f8634bc/research/weil-elliptic-paley-face-alias-beyond-quadratic-twists.md). This is local point counting, not a rank claim.

| p | Ordered tuples | Shared six arc signs | Shared cubic trace vector | Quartic traces in tuple order |
| --- | --- | --- | --- | --- |
| 271 | (0,1,3,217), (0,1,86,151), (0,1,86,247) | +−++−− | (−16,−20,24,−12) | (32,0,−32) |
| 331 | (0,1,4,217), (0,1,45,190), (0,1,299,317) | ++−−+− | (8,−4,−8,−20) | (28,−36,−4) |

## Fast census

For normalized anchors (0,1,a,b), write F(t) for the elliptic trace of y²=x(x−1)(x−t), and χ for the quadratic character. The face signature, out of omission order, is
`(F(a), F(b), χ(a)F(b/a), χ(a−1)F((b−1)/(a−1)))`.
The quartic trace is `χ(a−b)F(a(b−1)/(b−a))`. For the latter formula put t=(1−b)x/(x−b). The cubic in t obtained by clearing the fourth power of the denominator has leading constant −b²(b−1)²(b−a). The omitted point x=b is accounted for by the isomorphism of smooth projective curves. Thus the quadratic character of the leading constant is χ(a−b). The cubic reductions are affine changes of variable. As in the earlier atlas, normalizing the first two anchors of two boards with equal arcs changes their signs by the same global factor, so it does not hide an earlier fiber. This costs O(p²) arithmetic per field, including the F table.

```js
const census = p=>{
const C=new Int8Array(p).fill(-1);C[0]=0;for(let x=1;x<p;x++)C[x*x%p]=1;
const I=new Int32Array(p);I[1]=1;for(let i=2;i<p;i++)I[i]=(p-(Math.floor(p/i)*I[p%i])%p)%p;
const F=new Int16Array(p);for(let x=2;x<p;x++){const c=C[x]*C[x-1];for(let a=2;a<p;a++)F[a]-=c*C[(x-a+p)%p];}
const J=new Int32Array(p);for(let x=2;x<p;x++){const n=(x*x-x+1)%p;const d=I[x]*I[x-1]%p;J[x]=256*n%p*n%p*n%p*d%p*d%p;}
const B=new Map();let firstAbs3=null,total=0,nond=0,tw=0,span=0,first=null,first3=null,firstj=null;
for(let a=2;a<p;a++)for(let b=2;b<p;b++)if(a!==b){
const x=(b-a+p)%p,r=b*I[a]%p,s=(b-1)*I[a-1]%p,y=a*(b-1)%p*I[x]%p;
const mark=[C[a],C[b],C[a-1],C[b-1],C[x],F[a],F[b],C[a]*F[r],C[a-1]*F[s]].join(',');
const tr=C[(a-b+p)%p]*F[y];let u=B.get(mark);
if(!u){u=[];B.set(mark,u);}u.push({a,b,tr,j:J[y],lambda:y});
}
for(const u of B.values()){
const V=new Set(u.map(x=>x.tr));if(!firstAbs3&&new Set(u.map(x=>Math.abs(x.tr))).size>2)firstAbs3=u;
if(V.size>1){nond++;if(!first)first=u;if(V.size>=3&&!first3)first3=u;span=Math.max(span,V.size);for(let i=0;i<u.length;i++)for(let j=0;j<i;j++)if(u[i].tr!==u[j].tr){total++;if(u[i].j===u[j].j)tw++;else if(!firstj)firstj=[u[i],u[j]];}}
}
return {firstAbs3,p,nond,total,tw,span,first,first3,firstj};
};
const prime=p=>{for(let d=2;d*d<=p;d++)if(p%d===0)return false;return p>1;};
let firstTrace=0,firstAbs=0;
for(let p=3;p<=331;p+=4)if(prime(p)){
 const r=census(p);
 if(!firstTrace&&r.first3)firstTrace=p;
 if(!firstAbs&&r.firstAbs3)firstAbs=p;
}
if(firstTrace!==271||firstAbs!==331)throw Error([firstTrace,firstAbs]);
console.log(firstTrace,firstAbs);
```

## The three extension clocks are independent

For p=331 the fields K_i of the ordinary quartic Frobenius roots are Q(√−15), Q(√−7), Q(√−327). They are jointly independent quadratic characters (use the primes 5, 7, 109), and p splits in each. Let α_i be one Frobenius root and z_i=α_i/√p. In the compositum there are eight primes over p. At these primes the valuations of (α₁,α₂,α₃), with p assigned valuation one, attain every vector in {0,1}³: in each K_i the two primes give 0 and 1 since α_i times its conjugate is p.

If ∏z_i^e_i were a root of unity for integers e_i, squaring and taking the valuations at all eight primes would say 2∑e_i v(α_i)=∑e_i at every valuation vector. Comparing two vectors differing only at i forces e_i=0. Thus every nonzero Fourier character on the torus has a vanishing mean along odd powers of (z₁,z₂,z₃), by the geometric series formula. Along odd extension degrees the three traces divided by 2√(p^d) converge jointly in distribution to three independent cosines of uniform angles (the arcsine law). Each individual power α_i^d is still nonrational, by the same two prime valuations. If two traces had equal absolute value at some positive d, the unordered roots of their Frobenius polynomials would agree up to common sign, making their quadratic fields equal. Thus the three magnitudes remain distinct at every positive degree. The directed face views remain identical at all odd degrees, because each common face trace lifts by the same quadratic recurrence and each base arc sign is preserved.

With the faces fixed, each signed four-anchor cell changes by one sixteenth of the missing quartic-trace difference, up to parity sign. For two of the p=331 boards, normalized total variation multiplied by √(p^d) therefore has limiting law |cos U−cos V| for independent uniform U,V. Its mean is 8/π² and its second moment is 1, unlike the twist pair at 79, whose odd-degree law is 2|cos U| with mean 4/π and second moment 2. For the first mean use cos U−cos V=−2sin((U+V)/2)sin((U−V)/2); the absolute values can be regarded as functions on the period-π torus, on which the two coordinates are jointly Haar.

**Transfer:** The [atlas card on missed interaction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) distinguishes a missing signed interaction from missing pair minors. Here a single fourth Walsh coordinate is missing, but its possible values need not be one twist pair: a single face signature can carry three independent local Frobenius clocks.
