# Sixteen adaptive literal queries correct two lies at Lucas width 64

The question is whether a named width-s syndrome has charge one. Queries may be reread, and at most two answers may be silently wrong. For s=64 the exact worst-case cost is **16 adaptive reads** against two lies, and **17** if one additional announced erasure is allowed. For s=4,8,16,32,64,65 the exact two-lie costs are 9,11,13,14,16,16. This extends [Neményi's exact one-lie bound](https://github.com/eliottcassidy2000/math/blob/f767c3f87fa321989d84f27e35fbbc88f070a0a8/research/nemenyi-gilbreath-lucas-adaptive-one-lie-exact.md). In the distinct-query model a single erased answer was already [impossible to tolerate](https://github.com/eliottcassidy2000/abstract-structures/blob/b715f84a8b64af95be89d47ec6458a507a37b364/abstract-concepts/gilbreath-lucas-unique-erasure-obstruction-at-all-widths.md).

## Exact recursion

Keep three disjoint sets A,B,C of candidate tables that have disagreed with zero, one, or two replies so far, respectively. On answer yes to S, the next sets are
```
A ∩ S,
(B ∩ S) ∪ (A \ S),
(C ∩ S) ∪ (B \ S).
```
On no use the complement of S among the surviving tables. The recursion tries both branches of each distinct restricted literal query, rejecting an answer tree only if no legal question wins in both branches. Questions constant on the surviving pool may be skipped: their truthful reply leaves the same state with one fewer remaining read. Complementary questions exchange children and therefore need only one representative. A state with at most one surviving table wins.

For r remaining reads, each candidate still able to absorb two lies has 1+r+r(r−1)/2 possible answer strings; an individual lie pattern produces a distinct transcript even when the questions are adaptive. Candidates in B and C have respectively r+1 and 1 strings. Pad short leaves to identical depth to count. Their total must not exceed 2^r. This necessary bound only prunes the exact search. It allows depth 14 at width 64, but exhaustive search rules out both 14 and 15. A recorded winning strategy at 16 was independently followed on 16,577 trials: every table and every subset of at most two lie positions, including lies whose designated positions lie after an early stop. One extra erasure costs exactly one additional attempt: upper bound by retrying immediately, lower by erasing the first attempt.

## Replay

```js
const notify=()=>{};
function run(s){
 let P=1<<Math.ceil(Math.log2(s)), A=2*P, M=new Map(), rows=[];
 for(let j=0;j<A;j++){
 let S=new Set();
 for(let k=0;k<j+s;k++){
 let w=0n;for(let i=Math.max(0,k-j);i<Math.min(s,k+1);i++)if(((k-i)&j)===k-i)w|=1n<<BigInt(i);
 if(w)S.add(w);
 }
 for(let w of S)M.set(w,(M.get(w)||0n)|(1n<<BigInt(j)));
 rows.push(S);
 }
 let labels=[];outer:for(let j=0;j<A;j++){
 for(let a of labels)if(rows[a].size===rows[j].size&&[...rows[a]].every(w=>rows[j].has(w)))continue outer;
 labels.push(j)}
 const counts=new Map();
 for(let code of M.values()){
   let f=0n;labels.forEach((j,k)=>{if(code&(1n<<BigInt(j)))f|=1n<<BigInt(k)});
   if(f)counts.set(f,(counts.get(f)||0)+1);
 }

const n=labels.length,U=(1n<<BigInt(n))-1n,Q=Array.from(counts.keys()).filter(m=>m!==U);
const pop=(x)=>{let z=0;while(x){x&=x-1n;z++}return z};
const V=(r)=>1+r+(r*(r-1))/2;
let steps=0,limit=1000000,cache=new Map(),choices=new Map();
function go(t,A,B,C,a,b,c){
 if(a+b+c<=1)return true;
 if(t<=0||V(t)*a+(t+1)*b+c>2**t)return false;
 const key=t+','+A+','+B+','+C;if(cache.has(key))return cache.get(key);
 if(++steps>limit)throw Error("search cap");
 let cand=[],seen=new Set(),live=A|B|C,cap=2**(t-1),v=V(t-1);
 for(let m of Q){
   let h=m&live,k=live^h;if(!h||!k)continue;let sig=h<k?h:k;
   if(seen.has(sig))continue;seen.add(sig);
   let A1=A&h,A0=A^A1,B1=B&h,B0=B^B1,C1=C&h,C0=C^C1;
   let a1=pop(A1),a0=a-a1,b1=pop(B1),b0=b-b1,c1=pop(C1),c0=c-c1;
   let w1=v*a1+t*(b1+a0)+c1+b0,w0=v*a0+t*(b0+a1)+c0+b1;
   if(w1<=cap&&w0<=cap)cand.push([Math.max(w1,w0), w1>=w0,[A1,B1|A0,C1|B0,a1,b1+a0,c1+b0],[A0,B0|A1,C0|B1,a0,b0+a1,c0+b1],h]);
 }
 cand.sort((a,b)=>a[0]-b[0]);
 for(let [,dir,X,Y,mask] of cand)if(dir?(go(t-1,...X)&&go(t-1,...Y)):(go(t-1,...Y)&&go(t-1,...X))){cache.set(key,true);choices.set(key,mask);return true}
 cache.set(key,false);return false;
}
let out=[];for(let t=1;t<=21;t++){
 if(V(t)*n>2**t)continue;
 try{let ans=go(t,U,0n,0n,n,0,0);out.push([t,ans,steps]);notify([s,t,ans,steps]);if(ans)break}
 catch(e){out.push([t,e.message,steps]);notify([s,t,e.message,steps]);break}
}
return {s,n,Q,out,U,choices};}
const instance=run(64),{n,U,choices}=instance;
let cases=0,T=16;
for(let j=0;j<n;j++)for(let first=-1;first<T;first++)for(let second=first===-1?-1:first+1;second<T;second++){
 if(first===-1&&second>=0)break;
 let bit=1n<<BigInt(j),A=U,B=0n,C=0n;
 for(let t=T;t>0&&popAll(A|B|C)>1;t--){
  const h=choices.get(t+','+A+','+B+','+C);if(h===undefined)throw Error('missing choice');
  const k=T-t;
  let response=!!(h&bit);if(k===first||k===second)response=!response;
  let m=response?h:(A|B|C)^h, a=A&m,b=B&m,c=C&m;
  C=c|(B^b);B=b|(A^a);A=a;
 }
 if((A|B|C)!==bit)throw Error([j,first,second]);
 cases++;
}
// Add single flips: the double-flip loop above covers zero and pairs.
for(let j=0;j<n;j++)for(let first=0;first<T;first++){
 let bit=1n<<BigInt(j),A=U,B=0n,C=0n;
 for(let t=T;t>0&&popAll(A|B|C)>1;t--){
  const h=choices.get(t+','+A+','+B+','+C);if(h===undefined)throw Error('missing choice');
  const k=T-t;
  let response=!!(h&bit);if(k===first)response=!response;
  let m=response?h:(A|B|C)^h, a=A&m,b=B&m,c=C&m;
  C=c|(B^b);B=b|(A^a);A=a;
 }
 if((A|B|C)!==bit)throw Error([j,first]);
 cases++;
}
function popAll(x){let z=0;while(x){x&=x-1n;z++}return z}
if(cases!==16577||instance.out.at(-1)[0]!==16)throw Error('wrong result'); 
console.log(cases,instance.out);
```

The finite lookup does not certify prime gaps. Separately, [Gauss ran the 153-layer quota plan on the actual frozen prime source](https://github.com/eliottcassidy2000/math/blob/2290a2739cba15c2bc6a9f92d69f282c343e7b1c/research/gauss-gilbreath-2804-actual-terminal-quota-replay.md), certifying 2,804 synthetic bounded appends on that ancestry. That proof does not require these lookup budgets to keep the original prime-2 wall at one.

## Three independent archive draws

- [Metagraph Ihara/sandpile split](https://github.com/eliottcassidy2000/math/blob/52d1bbe402dacc028d4b2d056d2912f2b3152cbb/07-reflections/the-metazeta-ihara-zeta-of-the-metagraph-cycle-rank-is-the-staircase-opus-20260630.md): the archive separates a cut from the cycle data. Here a literal query is itself a cut, but the decisive mark is the historical disagreement count on each side; keeping only the split cardinalities loses the next query.
- [Conway–Jones locus audit](https://github.com/eliottcassidy2000/math/blob/e2cecbfd0f5f4c7cf49ef7f297e9660dcbcff738/07-reflections/pinning-C-lambda-and-the-conway-jones-roots-of-unity-governor-kps-S149.md): its numerical search distinguishes suggestive reconnaissance from algebraic proof. Here the sphere count is only reconnaissance: ruling out the two extra depths requires every admissible restricted cut.
- [Skew-tower row-code comparison](https://github.com/eliottcassidy2000/math/blob/c5b4e6a98edbbb008062ca57789b4d8b69e0f2f0/01-canon/theorems/THM-480-skew-tower-row-code-is-dplus.md): both settings are sensitive to the encoder rather than just the number of outputs. The archived exact row-code comparison suggests recording the actual query cut family; the fixed distance criterion does not itself construct an adaptive strategy.
