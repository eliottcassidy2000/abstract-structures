# No asymmetric critical quartic phases at 29 or 37

For p≡1 mod4, let μ₄={1,−1,i,−i}⊂F_p. Count functions F:F_p→μ₄ whose representative polynomial has degree at most d=(p−1)/2, with F(0)=1. This is the normalized algebraic problem behind the square-Wronskian reduction for split complementary subsets, but no reflection assumption is made. We reproduce 137 at p=17, and find **407 at p=29 and 667 at p=37**. In all three cases the actual functions, not just the counts, coincide with the constant and normalized quartic characters of monic irreducible quadratics. The result does not classify p=101.

## Exact half-word join

The values at 0,…,d determine the polynomial. Its values at d+1,…,p−1 are explicit linear forms in that initial word, by Lagrange interpolation. Split positions 1,…,d into two halves. For the right half bucket every possible word by its contribution vector for the first k additional evaluations. For a left word, include the fixed contribution of F(0)=1, then subtract its partial vector from each target in μ₄^k and look up the matching right words. Scan the remaining evaluations only on those exact matches. Every original candidate has one split and one target, and every accepted word is checked at all field points.

p | k | candidates after join | final normalized words
---|---|---:|---:
17 | 2 | 3646 | 137
29 | 3 | 705407 | 407
37 | 4 | 9391507 | 667

The quotient character family is
    F_j = Q(j)^((p−1)/4)/Q(0)^((p−1)/4),
where Q is monic irreducible quadratic. Its p(p−1)/2 members are distinct because in the monic normalization the top three coefficients recover the quadratic: the next two are e b and e c+binom(e,2)b² for e=(p−1)/4. Each function has exactly one reflection center, because invariance under two distinct reflections would give invariance under a nonzero translation and hence a constant. At 37 this closes the asymmetric sector left open by the [reflection-only count](https://github.com/eliottcassidy2000/math/commit/6f512df548aadb5d255da83a94923da294a9924a). Neither the total count nor the explicit family requires a primality assertion about a Fermat number.

## Replay

Run with any JavaScript engine providing typed arrays; the p=37 join takes about a minute in the hosted interpreter. All numerical arithmetic here is exact in machine integers.

```js
function census(p,k){
const m=(p-1)/2,mod=x=>(x%p+p)%p,A=[1,p-1,...Array.from({length:p},(_,i)=>i).filter(i=>i*i%p===p-1)],ok=Array(p).fill(false);A.forEach(x=>ok[x]=true);
let lam=Array(m+1).fill(1);for(let j=0;j<=m;j++){let z=1;for(let i=0;i<=m;i++)if(i!==j)z=mod(z*(j-i));let y=1;while(y*z%p!==1)y++;lam[j]=y}
let rows=[];for(let x=m+1;x<p;x++){const cf=Array(m+1).fill(1);for(let j=0;j<=m;j++){let z=lam[j];for(let i=0;i<=m;i++)if(i!==j)z=mod(z*(x-i));cf[j]=z}rows.push(cf)}
const mid=m>>1,powers=Array.from({length:k},(_,i)=>p**i),rad=p**k,heads=new Int32Array(rad),links=new Int32Array(4**(m-mid));heads.fill(-1);
function coded(vals,j,n,fn){if(!n){fn(vals);return}for(let b=0;b<4;b++){let v2=vals.map((x,i)=>mod(x+rows[i][j]*A[b]));coded(v2,j+1,n-1,fn)}}
let z=0;coded(Array(k).fill(0),mid+1,m-mid,v=>{const t=v.reduce((s,x,i)=>s+powers[i]*x,0);links[z]=heads[t];heads[t]=z++});
const tar=[];function gen(v){if(v.length===k){tar.push(v);return}A.forEach(x=>gen([...v,x]))}gen([]);
const freq={},surv=[];let idL=0,candidates=0;
function dec(code,n){const a=[];for(let j=n-1;j>=0;j--)a[j]=A[code&3],code>>=2;return a}
coded(rows.slice(0,k).map(r=>r[0]),1,mid,v=>{
const l=idL++;
for(const t of tar){let s=0;for(let i=0;i<k;i++){let z=t[i]-v[i];if(z<0)z+=p;s+=powers[i]*z}for(let r=heads[s];r!==-1;r=links[r]){candidates++;const f=[1,...dec(l,mid),...dec(r,m-mid),...t];for(let l=k;l<rows.length;l++){const row=rows[l];let u=0;for(let j=0;j<=m;j++)u+=row[j]*f[j];u%=p;if(!ok[u])break;f.push(u)}if(f.length===p){const sig=A.map(x=>f.filter(y=>x===y).length).join(",");freq[sig]=(freq[sig]??0)+1;surv.push(f.join(","))}}
}});
return {p,k,candidates,count:surv.length,expected:1+p*(p-1)/2,freq,surv}
}
for (const [p,k] of [[17,2],[29,3],[37,4]]) {
  const r=census(p,k);
  function pow(a,n){let h=1; while(n){if(n&1)h=h*a%p;a=a*a%p;n>>=1}return h}
  const mod=x=>(x%p+p)%p, fam=new Set([Array(p).fill(1).join(",")]);
  for(let b=0;b<p;b++)for(let c=1;c<p;c++){
    if(pow(mod(b*b-4*c),(p-1)/2)!==p-1)continue;
    const u=pow(pow(c,(p-1)/4),p-2);
    fam.add(Array.from({length:p},(_,i)=>u*pow(mod(i*i+b*i+c),(p-1)/4)%p).join(","));
  }
  if(fam.size!==r.count || !r.surv.every(x=>fam.has(x)))throw Error('families differ');
  console.log(p,r.candidates,r.count,r.freq);
}
```

Archive comparisons: [Petersen-Casimir compression](https://github.com/eliottcassidy2000/math/blob/7df0661d931e9fc8285d13bd77f4b2a7f3c35c43/04-computation/petersen_casimir_s117.py), [Heegner split-orbit visibility](https://github.com/eliottcassidy2000/math/blob/7df0661d931e9fc8285d13bd77f4b2a7f3c35c43/05-knowledge/results/ramanujan_heegner7_trivial_cycle_20261006.md), and [horned-sphere named-state counts](https://github.com/eliottcassidy2000/math/blob/7df0661d931e9fc8285d13bd77f4b2a7f3c35c43/05-knowledge/results/shannon_horned_sphere_five_label_transport_spectrum_20261213.md). AI-assisted.
