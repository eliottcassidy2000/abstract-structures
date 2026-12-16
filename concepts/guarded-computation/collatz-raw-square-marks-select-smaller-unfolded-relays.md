# Small raw square marks tell when a smaller relay is unfolded

For the actual sharp two-join Pell family, keep the [critical 41 and central 523 cells](https://github.com/eliottcassidy2000/math/blob/b9917f1092c181c13581267cfef5e7da1ef21f86/research/heraclitus_collatz_pell_523_29_branch_blind_spot_all_precisions.md). The branch gives e≡40 or 61 mod 168, together with e≡9 mod 29. The [smaller-order candidate relays for the fine 37643 digit](https://github.com/eliottcassidy2000/math/blob/0786528eb3cab014024d6fa0771a0c2a424a6968/research/collatz-pell-unfolded-relays-37643-and-3162011.md) are not uniformly unfolded. Here are exact raw-address selectors that identify when to use them, **with the branch known**:

| Relay prime | folds exactly when | one equivalent raw read |
|---:|---|---|
| 752861 | e≡2 mod 5 | B≡53 mod 59 |
| 2032721 | e≡13 mod 27 | B≡48 mod 107 |

Thus take any other raw square address at 59 or 107, respectively, and that smaller relay works on the chosen coarse phase. The fold indicator is branch-independent even on the center that concealed the branch. To decode the fine digit from the smaller relay using the full phase, keep the branch and the actual marked coarse residue at 59 or 107, not merely the yes/no indicator: the table below shows that these raw square reads record the entire auxiliary exponent class on either branch.

Proof: let T=q d, q=37643 and let e≡a mod d. For a given prime, put U=5+2√6 and V=(7−2√6)/5. Exact exponentiation shows that (V U^(−2a))^(2q)=1 at 752861 precisely for a∈{2,7,12,17} mod 20, and at 2032721 for a∈{13,40} mod 54. The current branch fixes e mod 4 for the former and e mod 6 for the latter. Thus the two fold tests reduce respectively to e mod 5 and e mod 27 as shown. At 59, U has order 30 and the branch fixes e mod 6: the five e-mod-5 phases have five distinct raw seed addresses, of which only 53 is folded. At 107, U has order 54 and the branch also fixes e mod 6: the nine e-mod-27 phases have nine distinct raw addresses, of which only 48 is folded. The old odd prime guard has only one factor of 3 and no factor 5, so both unfoldable choices and folds occur on either branch at every fixed rung. These are actual square-join witnesses, not a Collatz convergence claim. The smallest possible prime for each full auxiliary exponent read is certified by scanning p≡±1 mod 5 or mod 27 and checking its exact Pell order.

```js
const folded=()=>{const K=523n*3137n,base=168n*29n,mod=(x,m)=>(x%m+m)%m, gcd=(a,b)=>b?gcd(b,a%b):a;
const mul=(a,b,p)=>[mod(a[0]*b[0]+6n*a[1]*b[1],p),mod(a[0]*b[1]+a[1]*b[0],p)];
const pow=(a,e,p)=>{let t=1n;for(;e;e>>=1n,a=a*a%p)if(e&1n)t=t*a%p;return t};
const P=(a,e,p)=>{let t=[1n,0n];for(;e;e>>=1n,a=mul(a,a,p))if(e&1n)t=mul(a,t,p);return t};
const prime=n=>{if(n<2n)return false;for(let q=2n;q*q<=n;q=q===2n?3n:q+2n)if(n%q===0n)return false;return true};
const fac=n=>{const a=[];for(let q=2n;q*q<=n;q=q===2n?3n:q+2n)if(n%q===0n){a.push(q);while(n%q===0n)n/=q;}if(n>1n)a.push(n);return a;};

const q=37643n,U=[5n,2n],ps=[[225859n,75286n],[752861n,752860n],[2032721n,2032722n]];
return ps.map(([p,T])=>{const d=T/q, V=[7n*pow(5n,p-2n,p)%p,mod(-2n*pow(5n,p-2n,p),p)],F=[];
for(let a=0n;a<d;a++){const w=P(mul(V,P(U,mod(-2n*a,T),p),p),2n*q,p);if(w[0]===1n&&w[1]===0n) F.push(a);}
return [p,d,F,[40n,61n].map(a=>F.filter(x=>mod(x-a,gcd(d,168n))===0n))];});};
const observers=()=>{const K=523n*3137n,base=168n*29n,mod=(x,m)=>(x%m+m)%m, gcd=(a,b)=>b?gcd(b,a%b):a;
const mul=(a,b,p)=>[mod(a[0]*b[0]+6n*a[1]*b[1],p),mod(a[0]*b[1]+a[1]*b[0],p)];
const pow=(a,e,p)=>{let t=1n;for(;e;e>>=1n,a=a*a%p)if(e&1n)t=t*a%p;return t};
const P=(a,e,p)=>{let t=[1n,0n];for(;e;e>>=1n,a=mul(a,a,p))if(e&1n)t=mul(a,t,p);return t};
const prime=n=>{if(n<2n)return false;for(let q=2n;q*q<=n;q=q===2n?3n:q+2n)if(n%q===0n)return false;return true};
const fac=n=>{const a=[];for(let q=2n;q*q<=n;q=q===2n?3n:q+2n)if(n%q===0n){a.push(q);while(n%q===0n)n/=q;}if(n>1n)a.push(n);return a;};

const U=[5n,2n],Z=[6n,1n],C=92064214136n,A=2n*3n**18n,F=14755320499n;
const ok=([a,b])=>a===1n&&b===0n;function order(p){let t=pow(6n,(p-1n)/2n,p)===1n?p-1n:p+1n;for(const q of fac(t))while(t%q===0n&&ok(P(U,t/q,p)))t/=q;return t;}
const out=[];
for(const [D,Bad] of [[5n,2n],[27n,13n]]){
 for(let p=7n;p<=2000n;p+=2n)if(prime(p)){const T=order(p);if(T%D)continue;
  const d=gcd(T,base),classes=[];
  for(let a of [40n,61n]){while(a%29n!==9n)a+=168n;const S=[new Set,new Set];let z=mul(Z,P(U,a%T,p),p),step=P(U,d,p);
   for(let j=0n;j<T/d;j++,z=mul(z,step,p)){const h=+((a+d*j)%D===Bad),key=mod((C+A*z[0]**2n)*pow(F,p-2n,p),p);S[h].add(key);}
   classes.push([S[0].size,S[1].size,[...S[1]].filter(x=>S[0].has(x)).length,[...S[1]].map(String)]);
  }
  out.push([p,D,T,classes]);if(classes.every(z=>z[2]===0))break;
 }
}return out;};
const z=(x)=>JSON.stringify(x,(_,v)=>typeof v==="bigint"?String(v):v);
const F=folded();if(z(F.map(a=>a[3]))!=='[[["0"],["1"]],[["12"],["17"]],[["40"],["13"]]]')throw Error("folded classes");
if(z(observers())!=='[["59","5","30",[[4,1,0,["53"]],[4,1,0,["53"]]]],["107","27","54",[[8,1,0,["48"]],[8,1,0,["48"]]]]]')throw Error("raw observer");
```
