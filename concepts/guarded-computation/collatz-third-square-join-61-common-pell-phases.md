# A common Pell phase rules out a third fresh square join

Fix the [two sharp length-32 tapes](https://github.com/eliottcassidy2000/math/blob/5593eaf8d5f76246eb78f2c93e02a8ba526f970a/research/collatz-shared-square-joins-sharp-31-32-pell-witness.md) at landings 1 and 2 of the positive shortcut orbit of B−5, where B=8^k m, k≥7, m≡1 (mod 8), m>0. Both reverse lengths at most 31 are impossible for the original pair, and (32,32) is attained. The new result fixes that published pair and rules out a third, later, fresh raw-square join from a smaller positive source within the initial repeated 110 ascent, at reverse length at most **61**. Fresh means a different incoming edge; the exclusion does not even need to check earlier collisions. It does not apply to other tape pairs or afterwards.

## A uniformly finite search
The [bounded-tape finiteness argument](https://github.com/eliottcassidy2000/math/blob/0f07ee8a417397712bf9e653c181a0596f0f1f89/research/collatz-third-raw-square-join-fixed-tapes-elliptic-finiteness.md) gives the landing cutoff. At a block end the incoming step is even and the landing is 1 modulo 3, so a fresh odd predecessor is impossible. A remaining landing is j=3q+r, q≥1, r∈{1,2}, q<k. Its value is y=A B/D−d, where A=3^(2q+r), D=2^j, and d=7 or 10. A reverse step multiplies z+1 by at least 2/3. Since y+1>(9/8)^q B/2, getting below B−5 in at most L steps requires 9^q 2^L<2·8^q 3^L.

Start the backward enumeration with an even inverse, since the main incoming edge is odd. Write the rival as (aB+Dc)/(DH), with a=A·2^l and H=3^h after l steps and h odd inverses. The two updates on c are 2c and 2c−H; the latter also multiplies H by 3. To prune a branch, lower-bound any continuation of up to L−l steps by (2/3)^(L−l)(z+1)−1 when the current vertex z≥1. Both the terminal height test and the continuation lower bound are affine in B, so the slope and the value at 2^(3 max(7,q+1)) check the whole semi-infinite interval. The search may keep extra tapes if some inverse edges are illegal, which cannot invalidate an exclusion. Integrality at any descendant requires its ancestors to be 3-integral; the ternary-prefix test can therefore prune internal nodes.

The raw square is (a' B+D c')/(DH), with a'=a+AH and c'=c−dH. For each rung, reduce its numerator after division by D modulo 2^(3k−j+3), using B/D≡2^(3k−j). A nonzero residue must have even 2-adic valuation and odd unit 1 modulo the known part of 8 after division by H. When 3k−j≥v₂(c')+3 the test stabilizes. At an odd prime power p^s dividing 2^l+H gives another necessary test: c'/H must be square modulo p^s.

## The common phase
With P=14755320499, J=3^20, K=92064214136, the marked tapes give B=(8Jv²+K)/P and u²−6v²=−5. All resulting v² occur on the single integer exponent clock (1+√6)(5+2√6)^e, with e possibly negative. Indeed, multiply a positive real norm −5 element u+v√6 by a power of the unit to land in [√5, √5(5+2√6)); then v is in {1,2,3,4}. Only v=1,3 occur. Their representatives are related by conjugation, a sign, and a unit, which together give the same set of v² over integer exponents.

Integrality of B fixes v² modulo P. The unit has order P−1, as verified against the prime factors 2, 3, 1523, 1614721. The four signed (u,v) states give exactly the four exponent classes in the replay. Also B≡0 modulo 2^21 fixes v² modulo 2^18, yielding four exponent classes modulo 131072. These are necessary at every rung, not a choice of one specific Pell seed.

For the candidate tape, solve the linear congruence a'B+Dc'≡0 (mod H). If h is large enough, B=R+Jt, R=2944409909, fixes the quotient parameter t modulo 3^5 and thus v² modulo 3^5. Enumerate the same norm −5 clock in that ring. A small odd prime p with clock period d then observes only exponents in the simultaneous projections of the P, 2-adic and ternary restrictions. Two projections agree precisely when their residues agree at the gcd of their moduli; the implementation uses only necessary agreements and can retain extra states. For each retained state with v²=x, test whether
```
(8J a' x + a' K + D c' P) (D H P)
```
is a square modulo p. This is necessary since it is the third raw sum multiplied by (DHP)². Checking all three square equations separately at each prime loses information: the allowed clock phase also carries the exact ternary quotient of the candidate.

## Result and replay
At L=61 the height and basic shared-ternary predicates left 2,073,713 inverse tapes after pruning; 94,056 passed the dyadic square test. The remaining filters rule out every tape. The check uses integer arithmetic, plus bounded exact residue arrays; it proves a statement for all the specified rungs, not for a sample of positive starts.

```js
const enumerate=(L)=>{
const pow=(b,e)=>b**BigInt(e), p2=e=>pow(2n,e),p3=e=>pow(3n,e);
const R=2944409909n; const counts=[0,0],surv=[];
const loc=(n,N,D)=>{if(!n)return true;let v=0;while(!(n%2n)){v++;n/=2n;} return v%2===0&&n*D%p2(Math.min(3,N-v))===1n;};
for(let q=1;pow(9n,q)*p2(L)<2n*pow(8n,q)*p3(L);q++)for(const r of [1,2]){
const j=3*q+r,k0=Math.max(7,q+1),B0=p2(3*k0),A=p3(2*q+r),dj=p2(j),d=r===1?7n:10n;
function dfs(l,h,c,w){
const a=A*p2(l),dh=p3(h),D=dj*dh,b=dj*c;
if((a*R+b)%p3(Math.min(20+2*q+r,h))!==0n)return;
if(l>30&&!tri(dj,h,2*q+r,a,b))return;
if(a<D || a*B0+b<(B0-5n)*D){
counts[0]++;
const co=c-d*dh,ca=a+A*dh;let v=0, t0=co;
while(t0%2n===0n){v++;t0/=2n;}
for(let k=k0;k<=Math.max(k0,Math.floor((v+j+5)/3));k++){
const t=3*k-j,N=t+3,m=p2(N),z=((ca*p2(t)+co)%m+m)%m;
if(loc(z,N,dh)){counts[1]++;surv.push([j,l,h,c.toString(),w,k0,ca.toString(),co.toString()]);break;}
}}
if(l===L)return;
const n=L-l, aa=a*p2(n),bb=(b+D)*p2(n)-D*p3(n),dd=D*p3(n);
if(aa>=dd && aa*B0+bb>=(B0-5n)*dd)return;
dfs(l+1,h,2n*c,w+'0');dfs(l+1,h+1,2n*c-dh,w+'1');
}
dfs(1,0,-2n*d,'0');
}
return {counts,surv};};
const veto=([j,l,h,c,w,k,ca,co])=>{
 const H=3n**BigInt(h), N=2n**BigInt(l)+H, P=14755320499n, J=3n**20n, R=2944409909n, K=92064214136n;
 const mod=(x,m)=>(x%m+m)%m;
 const pm=(x,e,p)=>{let z=1n;for(x=mod(x,p);e;e>>=1n,x=x*x%p)if(e&1n)z=z*x%p;return z;};
 for(const p of [83n,109n,229n,997n])if(N%p===0n && pm(BigInt(co)*H,(p-1n)/2n,p)===p-1n)return String(p);
 const D=2n**BigInt(j), u=BigInt(ca)*J, v=BigInt(ca)*R+D*BigInt(co);
 // A legal t must solve (ca*J/g)t = -(ca*R+D*co)/g modulo H/g.
 let g=1n;while(H%(3n*g)===0n && u%(3n*g)===0n)g*=3n;
 if(v%g)throw Error("prefix condition mismatch");
 const q=H/g;
 if(q%9n)throw Error("not enough ternary digits");
 const a=mod(u/g,9n), b=mod(-v/g,9n);
 const t=Array.from({length:9},(_,i)=>BigInt(i)).find(t=>mod(a*t-b,9n)===0n);
 if(t===undefined)throw Error("no root");
 const rhs=P*(R+J*t)-K;
 if(rhs%J)throw Error("bad pinned congruence");
 const v2=mod(8n*(rhs/J),9n);
 if(v2!==6n)throw Error("not vetoed");
 return "v^2=6 mod 9";
};

const J=3n**20n,R=2944409909n,K=92064214136n,P=14755320499n,offset=P*R-K;
const mod=(x,m)=>(x%m+m)%m;
const inv=(x,m)=>{let a=mod(x,m),b=m,u=1n,v=0n;while(b){const q=a/b;[a,b,u,v]=[b,a%b,v,u-q*v];}if(a!==1n)throw Error('inverse');return mod(u,m);};
const pp=(p,e)=>p**BigInt(e),powmod=(a,b,p)=>{let z=1n;for(a=mod(a,p);b;b>>=1n,a=a*a%p)if(b&1n)z=z*a%p;return z;};
const primes=Array.from({length:10003},(_,i)=>i).filter(i=>i>2&&i%2&&Array.from({length:Math.floor(Math.sqrt(i))-2},(_,d)=>d+3).every(d=>i%d));
function tri(d,h,g,a,b){
 const e=h-g-20;
 if(e<=0)return true;
 const H=pp(3n,e),t=mod((-a*R-b)/pp(3n,20+g)*inv(a/pp(3n,g),H),H);
 let q=mod((offset/J+P*t)*inv(8n,H),H),v=0;
 if(!q)return true;
 while(q%3n===0n){q/=3n;v++;}
 return !(v%2)&&q%3n===1n;
}
const factors=new Map();
function getFactors(l,h){
 const key=l+','+h;if(factors.has(key))return factors.get(key);
 let n=pp(2n,l)+pp(3n,h),fs=[];
 for(let x of primes){if(x===3)continue;let p=BigInt(x);if(n%p)continue;let e=0;while(n%p===0n){e++;n/=p;}fs.push([p,e]);}
 if(l===51&&h===33)fs.push([308219n,1],[3620273887n,1]); factors.set(key,fs);return fs;
}

const mul=([u,v],[x,y],p)=>[mod(u*x+6n*v*y,p),mod(u*y+v*x,p)];
const pow=(a,n,p)=>{let r=[1n,0n];for(;n;n>>=1n,a=mul(a,a,p))if(n&1n)r=mul(r,a,p);return r;};
const unit=[5n,2n],S=[1n,1n],key=x=>x.join(',');

const n0=P-1n;
const E=[4920977179n,13043710528n,5666050279n,12298637428n];
function assert(x){if(!x)throw Error("certificate check failed");}
function prime(p){if(p<2n)return false;for(let d=2n;d*d<=p;d++)if(p%d===0n)return false;return true;}
const divs=[2n,3n,1523n,1614721n];
assert(prime(P)&&divs.every(prime)&&divs.reduce((x,y)=>x*y,1n)===n0);
assert(key(pow(unit,n0,P))==="1,0"&&divs.every(p=>key(pow(unit,n0/p,P))!=="1,0"));
const st=E.map(e=>mul(S,pow(unit,e,P),P));
assert(new Set(st.map(key)).size===4&&st.every(([u,v])=>v*v%P===7090758744n&&u!==0n));
assert([308219n,3620273887n].every(prime));
const M2=2n**18n,Ms=131072,SS=mod(-K/8n*inv(J,M2),M2),ES=[];
for(let i=0,x=S;i<Ms;i++,x=mul(x,unit,M2))if(x[1]*x[1]%M2===SS)ES.push(i);
assert(ES.join() === '23573,64920,89109,130456');
assert(key(pow(unit,BigInt(Ms),M2))==='1,0');
const gd=(a,b)=>b?gd(b,a%b):a;

const bank=[];
for(let z of primes){if(z===3||z>3000)continue;const p=BigInt(z);
 let x=S,d=0, rows=[];const sq=new Uint8Array(z);
 for(let i=0;i<z;i++)sq[i*i%z]=1;
 do {rows.push(Number(x[1]*x[1]%p));x=mul(x,unit,p);d++;}while(key(x)!==key(S));
 const g=gd(d,Number(n0)),g2=gd(d,Ms);
 const xs=[...new Set(rows.filter((_,e)=>E.some(r=>Number(r%BigInt(g))===e%g)&&ES.some(r=>r%g2===e%g2)))];
 bank.push([p,z,sq,xs]);
}
bank.sort((a,b)=>a[3].length-b[3].length||a[1]-b[1]);
function check(t){
 const [j,l,h,c,w,k,cas,cos]=t,ca=BigInt(cas),co=BigInt(cos),H=pp(3n,h),D=pp(2n,j),g=Math.floor(j/3)*2+j%3;
 if(!tri(D,h,g,ca,D*co)) return 'T';
 for(const [p,e] of getFactors(l,h)){let n=co,f=0;while(f<e&&n%p===0n){f++;n/=p;}
 if(f<e&&(f%2||powmod(n*H,(p-1n)/2n,p)!==1n))return 'F'+p;}
 const F=H*D*P,U=8n*J*ca,V=ca*K+D*co*P;
 for(const [p,z,sq,xs] of bank){
 const c0=Number(mod(V*F,p)),c1=Number(mod(U*F,p));
 if(!xs.some(x=>sq[(c1*x+c0)%z]))return 'P'+p;
 }
 return 'open';
}

const MOD3=243n, bank3=new Map();
let l3=0;
for(let x=S;;){const q=Number(x[1]*x[1]%MOD3);if(!bank3.has(q))bank3.set(q,[]);bank3.get(q).push(l3++);x=mul(x,unit,MOD3);if(key(x)===key(S))break;}
function test3(t,ub){
 const [j,l,h,c,w,k,cas,cos]=t,ca=BigInt(cas),co=BigInt(cos),H=pp(3n,h),D=pp(2n,j),g=Math.floor(j/3)*2+j%3;
 if(h<20+g+5)return null;
 const dt=pp(3n,20+g),t3=mod(-(ca*R+D*co)/dt*inv(ca/pp(3n,g),MOD3),MOD3),v3=Number(mod((offset/J+P*t3)*inv(8n,MOD3),MOD3)),ES3=bank3.get(v3)||[];
 const F=H*D*P,U=8n*J*ca,V=ca*K+D*co*P;
 for(let z of primes){if(z===3||z>ub)continue;const p=BigInt(z);
 let x=S,d=0,rows=[];const sq=new Uint8Array(z);
 for(let i=0;i<z;i++)sq[i*i%z]=1;
 const c0=Number(mod(V*F,p)),c1=Number(mod(U*F,p));
 do {if(sq[(c1*Number(x[1]*x[1]%p)+c0)%z])rows.push(d);x=mul(x,unit,p);d++;}while(key(x)!==key(S));
 const g1=gd(d,Number(n0)),g2=gd(d,Ms),g3=gd(d,l3),g13=gd(g1,g3);
 const pass=rows.some(e=>ES.some(r=>r%g2===e%g2)&&E.some(r=>Number(r%BigInt(g1))===e%g1&&ES3.some(s=>s%g3===e%g3&&s%g13===Number(r%BigInt(g13)))));
 if(!pass)return z;
 }
 return null;
}

const L=61, result=enumerate(L), tally={}, open=[];
for(const t of result.surv){
 let z=check(t);if(z==='open')z=test3(t,3000)||'open';
 tally[z]=(tally[z]||0)+1;
 if(z==='open')open.push(t);
}
assert(result.counts.join() === '2073713,94056');
assert(open.length===0);
console.log({counts:result.counts,tally,open});

```

## Three archive transfers
- [Platonic–Fermat catalog](https://github.com/eliottcassidy2000/math/blob/1d98b0e2fae094ce52082900ef2c5fd42b6f9d98/04-computation/platonic_fermat_topology_s18o.py): counting only faces loses the dual vertex orientation. Keep the two signed Pell coordinates until the orbit phase is pinned, even though the target itself uses only their squares.
- [Periodic Bernoulli overlap](https://github.com/eliottcassidy2000/math/blob/5f94322c239b809b9de26c7e5f371edcd9c10eec/01-canon/theorems/THM-3211-uniform-lrc-channel-limit-bernoulli-cubic-and-sharp-floor.md): a limiting floor does not control the finite head. Likewise the stabilized dyadic test is used only after explicitly checking the preceding rungs.
- [Toothpick caps](https://github.com/eliottcassidy2000/math/blob/1012d303da922e928782ea34cf999cf312f9862c/05-knowledge/results/chanpak_waves_20261113/scripts/w57_toothpick.py): a cap needs the two-path-cover statistic, not just the Hamilton count. Here the count of allowed reverse words likewise cannot replace the exponent labels shared between the three square tests.
