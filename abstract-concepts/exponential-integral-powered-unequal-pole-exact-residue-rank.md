# Exact residue rank after powering unequal Laurent poles

The [unequal two-pole residue gate](https://github.com/eliottcassidy2000/math/blob/ac2fcb4e8bc43548009330d8688e5b628fdce55c/research/exponential-integral-unequal-laurent-pole-residue-gate.md) has one relevant exponent per residue class. If the phase is raised to a positive integer power k, both pole windows widen, but we read only every k-th original moment. Several terms now enter one residue class. There is still an exact rank formula.

Put q=(x^e+x^(−f))^k, g=gcd(e,f), E=e/g, F=f/g, D=E+F. The primitive window is −fk<j<ek without j=0. Exponents not divisible by g pass automatically. For j=gr the residue contribution in moment m is j times the binomial coefficient (N choose (FN−r)/D), where N=km, with the usual zero convention. So only r congruent to FN mod D can enter. The active r residue classes c are exactly the multiples of gcd(k,D) modulo D.

## Count the coincident zeros inside one residue class

Temporarily include r=0. In each nonempty active class, list the integers r in −Fk<r<Ek as R,R−D,…,R−MD. Define U=(FN−R)/D and V=N−U. At all sufficiently large appropriate N, factor out the nonzero common coefficient (N choose U), and clear the common denominator ∏_(i=1)^M(U+i). The resulting column with index s=0,…,M is proportional to the polynomial

    P_s(N) = ∏_(i=s+1)^M (U+i) · ∏_(j=0)^(s−1) (V−j).

Each is degree M. If a root of U+i is also a root of V−j with j<i, it is common to all columns: every s either precedes i or follows j. The number b of such roots is exactly the count of pairs

    1≤i≤M,   0≤j<i,   R=E i+F j.

Conversely the rank is at least M+1−b. Evaluate at the roots of the U+i factors for i not counted in b. In the columns P_i for those indices the matrix is triangular, with nonzero diagonal; P_0 vanishes on all these evaluation points and is nonzero. Upper and lower ranks thus agree. For class c=0 remove the constant exponent column (its actual residue multiplier is zero). This lowers the rank by exactly one: at N=0 precisely that polynomial column is nonzero. No other class has a zero exponent. The nonzero exponent multipliers do not change rank.

Thus the residue rank is the sum of M+1−b over the active nonempty classes, minus one for the zero class. The gate dimension is (e+f)k−2 minus that rank. This also yields a finite test: M+1 distinct sufficiently large eligible moments per class force the cleared degree-M polynomial to vanish identically. Early moments cannot increase the rank: the cleared binomial formula can be written with a common factor N!/[(U+M)!V!] multiplying the displayed polynomials; whenever a column is nonzero the common factorial arguments are nonnegative, and the boundary zeros encode the remaining out-of-range columns. Here N≥0, U+M=(FN−r_min)/D and V=(EN+R)/D; if either is negative, every binomial in the class vanishes. Thus no exceptional small moment creates a new condition.

## Two sharp contrasts

- For (e,f)=(3,2), the original gate has no nonconstant direction. At powers 2,3,4 its dimensions are 1,2,3, accounted for by powers of the inner phase. At power 5 it jumps to **20**. The moment sampling has retained only one residue class, even though the original pole orders were coprime.
- For (e,f)=(12,8), power 1 gives rank 3 and gate dimension 15. Power 5 gives rank 3 and gate dimension **95**. A primitive fourth-root rotation detects the **80** nonmultiples-of-four in the wider window but cannot see the **15** surviving invariant directions. Thus the single-rotation completeness of the unpowered result does not persist. For the visible modes the regular-leaf argument from the original Laurent result still applies; a rotation-invariant primitive cancels on that marked pair identically.

The following code computes the formula and independently compares it with direct modular moment elimination in 200 small cases. The proof above is characteristic-zero; the modular check is a replay, not an assumption about reduction of the rank.

```js
function gate(e,f,k){
 const gcd=(a,b)=>b?gcd(b,a%b):a,g=gcd(e,f),E=e/g,F=f/g,D=E+F,h=gcd(k,D);
 const data=[];let rank=0;
 for(let c=0;c<D;c+=h){
   const R=[];for(let r=-F*k+1;r<E*k;r++)if((r%D+D)%D===c)R.push(r);
   if(!R.length)continue;
   const r=R.at(-1),M=R.length-1;let bad=0;
   for(let i=1;i<=M;i++){let j=(r-E*i)/F;if(j>=0&&j<i&&Number.isInteger(j))bad++;}
   const rnk=R.length-bad-(c===0?1:0);
   rank+=rnk;
   data.push([c,R.length,bad,rnk]);
 }
 return [e,f,k,rank,(e+f)*k-2-rank,data];
}
function rankcheck(e,f,k){
 const P=1000033; const mod=x=>(x%P+P)%P;function exp(b,e){let r=1;while(e){if(e%2)r=r*b%P;b=b*b%P;e=Math.floor(e/2)}return r;}
 const j=[];for(let x=-f*k+1;x<e*k;x++)if(x)j.push(x);const N=4*j.length+20,fac=[1];for(let i=1;i<=N*k;i++)fac[i]=fac[i-1]*i%P;
 const inv=fac.map(v=>exp(v,P-2)), basis=[];
 for(let m=1;m<=N;m++){
 const n=k*m, a=j.map(x=>{let u=(f*n-x)/(e+f);return Number.isInteger(u)&&u>=0&&u<=n?mod(fac[n]*inv[u]%P*inv[n-u]%P*x):0});
 for(const [i,b] of basis)if(a[i]){const z=a[i];for(let p=i;p<a.length;p++)a[p]=mod(a[p]-z*b[p]);}
 const i=a.findIndex(Boolean);if(i>=0){const z=exp(a[i],P-2);for(let p=i;p<a.length;p++)a[p]=a[p]*z%P;basis.push([i,a]);}
 }
 return basis.length;
}
for(let e=1;e<=5;e++)for(let f=1;f<=5;f++)for(let k=1;k<=8;k++)
 if(gate(e,f,k)[3]!==rankcheck(e,f,k))throw Error([e,f,k]);
console.log(gate(3,2,5),gate(12,8,5));
```
