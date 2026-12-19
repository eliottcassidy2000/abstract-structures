# Gap-ten reset budget: a complete staircase and a finite depth-45 exclusion

Start from the [gap-ten unrestricted row-46 reset](https://github.com/eliottcassidy2000/abstract-structures/blob/3cc6d6a5f2dc1d9183907a31a9f46efecc93f64d/abstract-concepts/gilbreath-gap-ten-unrestricted-binary-reset-depth46.md). A single hot-cone scan yields the sharp cutoff for every allowed number of tens. A separate restricted CRT scan improves the actual-prime cutoff by a row for starts through (10^{20}).

## The full budget ladder

If all raw gaps are at most ten and each cone under test contains at most K gaps of size ten, the first guaranteed binary row is as follows (for consecutive primes above 23, with sharpness conditional on Dickson):
```
K     0   1   2   3   4   5   6   7   8   9  10  11  12  13+
row   4  18  24  27  30  31  31  32  33  36  40  42  45   46
```
For each row d in the table the condition is imposed on each (d+1)-gap cone to obtain a whole binary row. Later integer folds are XOR. The upper bounds for the positive budgets simultaneously use only the wheel through 23. The conditional lower bounds use words of length d with apex at least two, checked at all primes through the possible number of marked slots (at most 47). As in the preceding work, CRT can isolate the needed marked primes and Dickson would realize all of them. These statements are not a hot row of the actual prime-2 triangle.

**Three-ten correction.** The cutoff 26 proposed in the [three-ten note](https://github.com/eliottcassidy2000/math/blob/ce39a0a021ab683f7baf39cef9cd1274a17d33f3/research/hadamard-gilbreath-three-gap-tens-depth-26.md) cannot follow from marginal admissibility. The half-gap word `312343215432151512343212334` has exactly three tens and its last three rows are `(2,2,0)`, `(0,2)`, `(2)`, at depths 24,25,26. Its 28 marked offsets omit a residue at every prime through 23, hence at every prime. In particular the row-22 cap of two used in that argument already misses the subword `23432154321515123432123`, whose row-22 apex is 3. This subword is admitted by the 2310 wheel; for raw offsets use start 2117 modulo 2310. This is a correction to the finite-wheel claim, not a new prime realization.

## Actual depth-45 exclusion through (10^{20})

Only four length-46 hot words survive the 23-wheel. Each has 47 marked prime positions and span 292. Enumerate the non-killing residue classes by CRT, discarding a nonnegative representative only when it already exceeds the limit. Once the modulus exceeds the limit, test the remaining starts directly modulo successive primes. The counts at the first modulus exceeding the limit, just after prime 59, and the last clearing primes are:

| word (half-gaps) | after 59 | clearing prime |
|:--|--:|--:|
| `5123432151545151545154545433243533432123151215` | 384,374 | 163 |
| `5123432151545151545154545433245333432123151215` | 408,945 | 181 |
| `5121513212343353423345454515451515451512343215` | 384,558 | 181 |
| `5121513212343335423345454515451515451512343215` | 408,909 | 227 |

Check starts at most 227 separately by trial division of all marked entries: none has all marks prime. Consequently every cap-ten depth-45 cone whose first prime is at most (10^{20}) has binary apex. This says nothing about an occurrence above the cutoff or a global prime-2 proof. No test of unmarked interlopers is needed for this exclusion, since a marked entry already fails.

## Complete replay

```js
function hot(S,max=45,pmax=47,limit=150000){
 const P=[3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71].filter(x=>x<=pmax);
 function ok(t){let j=-S;for(let i=0;i<t.length;i++)if(t[i]==="5"){if(i-j<S)return false;j=i;}const o=[0];for(const x of t)o.push(o.at(-1)+Number(x));for(const p of P)if(p<=o.length&&new Set(o.map(x=>x%p)).size===p)return false;return true;}
 function val(t){let a=[...t].map(Number);for(let n=a.length-1;n;n--)for(let i=0;i<n;i++)a[i]=Math.abs(a[i+1]-a[i]);return a[0];}
 let A=new Map;for(let v=0;v<5**5;v++){let x=v,t="";for(let i=0;i<5;i++){t+=1+x%5;x=Math.floor(x/5);}if(ok(t)){const z=val(t);if(z>=2)A.set(t,z);}}
 const out=[],maxima=Array(24).fill(null);for(let m=5;m<=max;m++){out.push([m,A.size]); for(const [w,v] of A){const b=[...w].filter(c=>c==='5').length;if(maxima[b]?.m===m)maxima[b].hits++;else maxima[b]={m,hits:1,w,v};}if(A.size>limit||!A.size)break;const B=new Map,seen=new Set;for(const s of A.keys())for(const c of "12345")for(const t of [s+c,c+s]){if(seen.has(t))continue;seen.add(t);if(!ok(t))continue;const l=t.slice(0,-1),r=t.slice(1),v=Math.abs((A.get(l)??val(l))-(A.get(r)??val(r)));if(v>=2)B.set(t,v);}A=B;}return {out,maxima};
}
function ladder(y){
 let d=4;
 return Array.from({length:14},(_,i)=>(d=Math.max(d,y.maxima[i]?.m??0)));
}
const want="4,18,24,27,30,31,31,32,33,36,40,42,45,46";
for(const p of [23,47]){
 const a=hot(2,47,p,10000);
 if(a.out.at(-1).join()!=="47,0"||ladder(a).join()!==want)throw Error("budget");
 if(a.maxima[3].w!=="312343215432151512343212334"||a.maxima[3].v!==2)throw Error("three-ten witness");
}
function screen(word,X,B=997){
 const O=[0];for(const c of word)O.push(O.at(-1)+2*Number(c));
 const P=[];for(let p=3;p<=B;p+=2){let ok=true;for(let d=3;d*d<=p;d+=2)if(p%d===0){ok=false;break;}if(ok)P.push(p);}
 let M=2n,R=[1n],fil=[];
 for(const p of P){const d=BigInt(p),bad=new Set(O.map(z=>(p-z%p)%p));
   if(M>X){R=R.filter(r=>!bad.has(Number(r%d)));fil.push([p,R.length]);if(!R.length)break;continue;}
   const N=M*d,delta=Number(M%d),go=Array.from({length:p},(_,x)=>{const a=[];for(let t=0;t<p;t++)if(!bad.has((x+t*delta)%p))a.push(BigInt(t));return a;});
   const S=[];for(const r of R)for(const t of go[Number(r%d)]){const z=r+t*M;if(z<=X)S.push(z);}
   M=N;R=S;fil.push([p,R.length]);
   if(!R.length)break;
 }
 return {R:R.map(String),fil,M:String(M)};
}
const words=["5123432151545151545154545433243533432123151215","5123432151545151545154545433245333432123151215","5121513212343353423345454515451515451512343215","5121513212343335423345454515451515451512343215"];
for(let i=0;i<words.length;i++){
 const w=words[i],r=screen(w,10n**20n,227);
 if(r.R.length||r.fil.find(([p])=>p===59)[1]!==[384374,408945,384558,408909][i]||
   r.fil.at(-1)[0]!==[163,181,181,227][i])throw Error("CRT certificate");
 const O=[0];for(const c of w)O.push(O.at(-1)+2*Number(c));
 const prime=x=>{for(let d=2;d*d<=x;d++)if(x%d===0)return false;return x>=2;};
 for(let n=3;n<=227;n+=2)if(O.every(x=>prime(n+x)))throw Error("small start");
}
```
