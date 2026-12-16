# Joined robust covers: a three-prime density reversal

Use the [exact joined-collar moduli](https://github.com/eliottcassidy2000/math/blob/3797fac23b8a73c17964214f08aa944cf16b70ab/research/gilbreath-joined-collars-eventual-robust-primorial-laws.md) for the 228-spaced fixture A and 192-spaced fixture B, with 30 marked holes and 18 endpoints each. B uses three more primes than A for every R≥4. Extending the [single-collar counting law](https://github.com/eliottcassidy2000/math/blob/3f4176633db0f3860cdc9e9389e68548a478fe97/research/gilbreath-robust-cover-phase-polynomials-and-density-reversal.md), we find that for **every R≥20**, B has more optimal phases but smaller certificate density, even after conditioning on endpoint survival. This is a statement about exact CRT certificates and does not assert actual prime endpoints. Smaller R is not decided here.

## Exact formula and two asymptotic coefficients

Take the same small prime bank 5 through 149 for both fixtures. The largest raw offset is 298 and offsets are even; thus no p>149 can hit two holes or a hole and endpoint. For R≥4 every used prime is saturated and every hole receives exactly R strikes. Indeed the minimum product proof forces the first primes and total maximal capacity is exactly 30R. In the small bank choose maximal phases independently and uniformly, with total phase choices L and hole strikes d_j. The total T=Σd_j is 80 for A and 77 for B. The remaining M=30R−T primes are distinct and their assignments are exactly M!/∏(R−d_j)! (zero if some d_j>R). Hence the exact total is
~~~
C(R)= L (30R−T)! R^T/(R!)^30 · E[ ∏_j (R)_(d_j)/R^(d_j) ].
~~~
The term in brackets is 1−E[Σ binom(d_j,2)]/R+O(R^−2), uniformly over the fixed finite phase bank. Independence across primes computes this expectation from the individual small-prime strike marginals; no full phase enumeration is required. The product of the three factorial-ratio factors contributes (30R)^3 times 1−234/(30R)+O(R^−2). Plugging in the exact marginals gives
~~~
C_B(R)/C_A(R) = (922640625/1624) · [1 − (6368101/6357960)/R + O(R^−2)].
~~~
In contrast the density ratio tends to zero. For raw density divide this expression by the product of B's extra primes. For endpoint-conditioned density use their survival counts p−18 in the product and multiply by V_A/V_B, where V denotes the exact product of small-bank endpoint-survival phase counts.

## Strict reversal over the entire R≥20 tail

For each assignment let S=Σ_j binom(d_j,2). If all d_j−1≤J<R, concavity of log(1−x/R) on [0,J] gives ∏(R)_(d_j)/R^(d_j)≥(1−J/R)^(S/J). Taking expectations and using convexity of the exponential gives the same bound with S replaced by its mean. The exact marginal calculation gives J=14, mean ≤112 for A; J=15, mean ≤105 for B. The normalized product expectations therefore lie in [ (1−14/R)^8,1 ] and [ (1−15/R)^7,1 ], respectively.

Write K=922640625/1624. These bounds give C_B/C_A≥K(1−3/R)^3(1−15/R)^7, greater than one at R=20 and increasing as a lower bound. For density, the conditional ratio is at most K(V_A/V_B)/[(1−14/R)^8∏(p−18)]. At R=20 the three extra primes are 4021, 4027, 4049, and the upper bound is already below one by exact integer arithmetic. Every denominator factor increases thereafter. The raw ratio is smaller still because V_A>V_B. These inequalities do not depend on prime-tuple conjectures.

Archive checks: [tournament ranking entropy](https://github.com/eliottcassidy2000/math/blob/b7ea819fd2a781218af1127c52c2007f52088fc3/05-knowledge/results/thermodynamic_causal_bridges.out) distinguishes the number of surviving states from the size of the observation space; [irregular Gaussian seams](https://github.com/eliottcassidy2000/math/blob/b7ea819fd2a781218af1127c52c2007f52088fc3/05-knowledge/results/hadamard_q_gaussian_vertical_seam_formula_20261211.md) separate the shared rational support from integral multiplicity; [labeled deletion and derangement kernels](https://github.com/eliottcassidy2000/math/blob/b7ea819fd2a781218af1127c52c2007f52088fc3/05-knowledge/results/gmc_labelled_deletion_derangement_kernel_thm3122.out) keep individual placements even after coarse support agrees. Here those distinctions become phase count, phase-space denominator, and labeled allocations of singleton primes.

## Exact constants and inequalities

```js
const P=[];for(let p=2;p<=1000;p++)if(!P.some(a=>p%a===0))P.push(p);
function get(w){const E=[0,4];for(const a of w)E.push(E.at(-1)+6*+a);return {E,H:Array.from({length:E.at(-1)/2},(_,i)=>2*i+2).filter(x=>!E.includes(x)&&x%3!==2)};}
const choices=[["1212221","1222121",228],["1222121","1212221",192]];
function profile(w,v,d){
 const A=get(w),B=get(v),E=A.E.concat(B.E.map(x=>x+d)),H=A.H.concat(B.H.map(x=>x+d));
 const G=P.filter(x=>x>=5&&x<=149).map(p=>{
 const B=new Set(E.map(e=>e%p)),R=Array.from({length:p},()=>[]);
 H.forEach((h,i)=>{if(!B.has(h%p))R[h%p].push(i);});
 const c=Math.max(...R.map(a=>a.length));
 return [p,c,R.filter(x=>x.length===c),p-B.size];});
 let den=1n, EP=0n, L=Array(30).fill(0n),T=0,V=1n;
 for(const [p,c,rows,safe] of G){
  const k=BigInt(rows.length),n=H.map((_,i)=>BigInt(rows.filter(a=>a.includes(i)).length));
  EP=EP*k+L.reduce((a,b,i)=>a+b*n[i],0n);
  L=L.map((v,i)=>v*k+n[i]*den);den*=k;T+=c;V*=BigInt(safe);
 }
 const m=H.map((_,i)=>G.filter(x=>x[2].some(a=>a.includes(i))).length);
 return {den,EP,T,V,G,m};
}
const [A,B]=choices.map(x=>profile(...x));
const ps=[];for(let q=2;ps.length<650;q++)if(!ps.some(p=>q%p===0))ps.push(q);
const eq=(a,b)=>a===b||(()=>{throw Error(String(a)+" != "+String(b))})();
eq(A.T,80);eq(B.T,77);eq(A.den,291606018549350400n);eq(B.den,6135914048716800000n);
eq(A.EP,29758059426411970560n);eq(B.EP,584448555886018560000n);
eq(Math.max(...A.m),15);eq(Math.max(...B.m),16);
if(!(A.EP<=112n*A.den&&B.EP<=105n*B.den&&A.V>B.V))throw Error("Jensen");
const Knum=27000n*B.den,Kden=A.den;
eq(1624n*Knum,922640625n*Kden);
const Q=30n*A.den*B.den;
const delta=30n*(A.EP*B.den-B.EP*A.den)-234n*A.den*B.den;
eq(6357960n*delta,-6368101n*Q);
const r=20n, extra=ps.slice(555,558).map(BigInt);
eq(extra.join(","),"4021,4027,4049");
const pp=extra.reduce((x,p)=>x*(p-18n),1n);
if(!(Knum*A.V*r**8n<Kden*B.V*pp*(r-14n)**8n))throw Error("density");
if(!(Knum*(r-3n)**3n*(r-15n)**7n>Kden*r**10n))throw Error("phase count");

```
