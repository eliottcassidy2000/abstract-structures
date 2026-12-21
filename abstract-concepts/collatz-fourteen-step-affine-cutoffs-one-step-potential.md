# A fourteen-step Collatz envelope at intercept 6/5, compiled to one step

For the shortcut Collatz map use the two affine letter maps E(x)=x/2 and O(x)=(3x+1)/2. An odd indicator is a feedback function, not a constant coefficient. After fixing a parity word the affine recursion is solved explicitly: if the steps are m_i x + c_i, then A=product(m_i), B=sum_i c_i product_{j>i} m_j. The hard part remains choosing the word legally along a given orbit.

For the continuous comparison assume y≤n+K, λ>0, K≥0, n>λK+b. Put W=max((1+1/λ)A, A+B/b); W<1 certifies Ay+B<n by the endpoint bound of [the eleven-step proof](https://github.com/eliottcassidy2000/math/blob/6df20eb939fad32ebe76cba8f2b9840f7d265c3e/research/lagrange-collatz-eleven-step-envelope-height-five-fourths.md). Keep equality alive. Set **b=6/5**, so the monotone scalar majorants are w/2 and 3w/2+5/12, and a trajectory is killed when it first has w<1. Let P be the resulting substochastic operator under fair shortcut bits. With q=log(log(2)/log(3/2))/log(3), ρ=(2^(−q)+(3/2)^q)/2 and V(w)=w^q−49/100 on live states, we verify
```
P^14 V ≤ ρ^14 V.
```
The rate ρ is exact for the envelope: a nonnegative multiplier prefix prevents W<1, and rotating after a minimum prefix gives at least binom(t,ceil(t log_3(2)))/t such words; Stirling gives exponent log ρ. This does not prove Collatz. An [integer representative argument](https://github.com/eliottcassidy2000/math/blob/2a269f1a6538acb7e5bd3afa8ae3d7cdc0596aa5/research/heraclitus-collatz-zero-intercept-cylinder-ballot-prefactor.md) has a different scope and can use zero intercept; it does not establish b=0 for this continuous scalar certificate.

## Exact cutoffs, then a one-step potential

Each word gives an affine output a w+c and one cutoff h=max(1,max_prefix((1−c_prefix)/a_prefix)). Its contribution is live iff w≥h. Between consecutive cutoffs the block defect is nonincreasing: subtract and add (a w)^q to each live summand. The coefficient of w^q is nonpositive by summing a^q over **all** words, and (a w+c)^q−(a w)^q decreases since c≥0 and 0<q<1. At 14 steps there are 7,860 exact rational cutoffs, including 1. The conservative directed-interval certificate has gap at least 1,248,316,325/(16,384·10^8) > 0.00076. At 11 steps the same replay independently recovers all 1,063 of Lagrange's cutoffs.

To eliminate the need to wait for a block boundary, define H = sum_{j=0}^{13} ρ^(−j) P^j V. Then PH−ρH = ρ(ρ^(−14)P^14V−V) ≤ 0 by telescoping. H is increasing and H(w)≥H(1)>0 for w≥1. Thus scalar survival after *each* t bits is at most ρ^t H(1+1/λ)/H(1). This compiles a block certificate into a one-step continuation potential, in the spirit of [the local boundary patch](https://github.com/eliottcassidy2000/math/blob/4cb81be761547d836e425e77f01f617555d38fce/research/gauss-collatz-killed-envelope-intercept-thirty-one-twentieths.md); it does not claim a three-check formula for this smaller intercept.

Three archive comparisons:
- [Tournament necklaces](https://github.com/eliottcassidy2000/math/blob/51cf70409887cbafc98c81e403a2963ec19fc035/04-computation/moment_cumulant_necklace_home_macmini.py): the archived trace census separates rooted closed walks from rotation classes by period. The multiplier-word lower bound instead picks one good cut per rotation class. It does not divide every class by t as though all words were primitive.
- [Sturmian slope bands](https://github.com/eliottcassidy2000/math/blob/c85a090d0c5fb18500f9a1eac84e0d600dd04779/07-reflections/the-7-structured-mu-floor-is-a-Z7-coloring-problem-macmini-S64.md): the ceiling word with cumulative odd count ceil(t log_3(2)) has all prefix multipliers ≥1. It is an explicit exceptional binary address for the envelope, not an exhibited exceptional positive integer.
- [Independence-polynomial Mahler dossier](https://github.com/eliottcassidy2000/math/blob/74c0d058f65999610a9273197c50b7bfed6d5aed/05-knowledge/results/independence_poly_deep_s20e.out): matching a polynomial can forget a graph's marked count. Here the same A can carry distinct cutoff marks: EO and OE both have A=3/4 but their first-live cutoffs at b=6/5 are 2 and 19/18, respectively. A slope-only tally cannot verify the block defect.

## Reproduction

Scaled integer interval arithmetic proves q lies between 0.48807713 and 0.48807714. Logs use 40 terms of the positive atanh expansion with ratio at most 1/9 after range reduction; exponentials use 40 terms for a nonnegative argument below 1. Each omitted tail is under one unit at scale 10^27. Tabulated powers are monotone-bounded on a dyadic grid inside [1,2], then scaled by directed powers of 2. The use of binary64 for index guesses cannot affect a bound: cross-products correct each index and use BigInt when needed. Positive score sums and safe-integer checks preserve exact addition.

```js

function verify(m,cN,cD,aN,aD){
const S=10n**27n,G=2048n,Dq=100000000n,Q0=48807713n,Q1=48807714n;
const up=(a,b)=>(a+b-1n)/b;
const mul=(a,b)=>[a[0]*b[0]/S,up(a[1]*b[1],S)];
const rational=(a,b)=>[a*S/b,up(a*S,b)];
function log12(a,b){
 const z=rational(a-b,a+b), z2=mul(z,z);let v=z,l=0n,h=0n;
 for(let k=0n;k<40n;k++){l+=v[0]/(2n*k+1n);h+=up(v[1],2n*k+1n);v=mul(v,z2);}
 return [2n*l,2n*h+1n];
}
const ln2=log12(2n,1n),ln3h=log12(3n,2n),ln3=[ln2[0]+ln3h[0],ln2[1]+ln3h[1]];
const num0=log12(ln2[0],ln3h[1]),num1=log12(ln2[1],ln3h[0]);
if(num0[0]*Dq<=Q0*ln3[1]||num1[1]*Dq>=Q1*ln3[0])throw Error('q');
function exp01(z){let v=[S,S],l=S,h=S;for(let k=1n;k<=40n;k++){v=mul(v,z);v=[v[0]/k,up(v[1],k)];l+=v[0];h+=v[1];}return [l,h+1n];}
function pq(n,d){const L=log12(n,d);return exp01([L[0]*Q0/Dq,up(L[1]*Q1,Dq)]);}
const two=pq(2n,1n),half=rational(S,two[1])[0],rho=(half+pq(3n,2n)[0])/2n;
let rm=S;for(let i=0;i<m;i++)rm=rm*rho/S;
const T=Array.from({length:Number(G)+1},(_,i)=>pq(G+BigInt(i),G)), L=[T];
for(let i=1;i<32;i++)L.push(L[i-1].map(x=>mul(x,two)));
function pw(a,b,k){
 let e=Math.floor(Math.log2(Number(a)/Number(b)));
 if(e<0)e=0;
 let B=b<<BigInt(e);
 while(a<B){B>>=1n;e--;}while(a>=2n*B){B*=2n;e++;}
 if(e<0)throw Error('range');
 const nn=(a-B)*G;
 return L[e][Number(k?up(nn,B):nn/B)][k];
}
let u=[[BigInt(cD),0n,1n,1n]],d=BigInt(cD);
for(let i=0;i<m;i++){
 let dd=2n*d, z=[];
 for(const [a,b,w,v] of u){
  const s=dd-b;
  z.push(s*v>w*a?[a,b,s,a]:[a,b,w,v]);
  z.push([3n*a,3n*b+BigInt(cN)* (dd/BigInt(cD)),w,v]);
 }
 u=z;d=dd;
}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
const uniq=new Map;
for(const [,,w,v] of u){const g=gcd(w,v);uniq.set([w/g,v/g].join(","),[w/g,v/g]);}
const subLo=BigInt(aN)*S/BigInt(aD),subHi=up(BigInt(aN)*S,BigInt(aD));

const qS=10n**8n;
const Q=L.map(row=>[row.map(x=>Number(x[0]*qS/S)),row.map(x=>Number(up(x[1]*qS,S)))]);
const subL=Number(BigInt(aN)*qS/BigInt(aD)),subH=Number(up(BigInt(aN)*qS,BigInt(aD)));
let an=[],bn=[],sn=[],tn=[],maxA=0,maxB=0,maxS=0,maxT=0;
for(const [a,b,s,t] of u){an.push(Number(a));bn.push(Number(b));sn.push(Number(s));tn.push(Number(t));maxA=Math.max(maxA,Number(a));maxB=Math.max(maxB,Number(b));maxS=Math.max(maxS,Number(s));maxT=Math.max(maxT,Number(t));}
let min=null,pair,limit=2**52,N=u.length,M=Number(G);
for(const [w,v] of uniq.values()){
 let lhs=0, dv=Number(d*v),w0=Number(w),v0=Number(v);
 if(dv*2>=limit||w0*maxT>=limit||v0*maxS>=limit||(maxA*w0+maxB*v0)>=limit)throw Error('safe bound');
 for(let i=0;i<N;i++)if(w0*tn[i]>=sn[i]*v0){
   const x=an[i]*w0+bn[i]*v0;let e=Math.max(0,Math.floor(Math.log2(x/dv))),B=dv*2**e;
   while(x<B){B/=2;e--;}while(x>=2*B){B*=2;e++;}
   let k;
   if(x*M<limit){
     const X=(x-B)*M;k=Math.ceil(X/B);
     while(k*B<X)k++;while(k>0&&(k-1)*B>=X)k--;
   }else k=Number(up(BigInt(x-B)*G,BigInt(B)));
   lhs+=Q[e][1][k]-subL;
 }
 if(!Number.isSafeInteger(lhs)||lhs<0)throw Error('sum');
 const rhs=(pw(w,v,0)*qS/S-BigInt(subH))*rm/S*BigInt(N), slack=rhs-BigInt(lhs);
 if(min===null||slack<min){min=slack;pair=[w.toString(),v.toString()];}
}
return {m,thresholds:uniq.size,min:min.toString(),pair};
}

for(const [m,cN,cD,aN,aD,count,gap] of [
 [11,2,5,7,16,1063,"193006190"],
 [14,5,12,49,100,7860,"1248316325"]
]){
 const r=verify(m,cN,cD,aN,aD);
 if(r.thresholds!==count||r.min!==gap)throw Error(JSON.stringify(r));
 console.log(r);
}
```
