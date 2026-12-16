# All-order residue interaction and a permanent fourth-order cutoff

[The named pair and triple census](https://github.com/eliottcassidy2000/math/blob/8bffc9db29804fdfa8b88714e276d6af3a5db855/research/heraclitus_gilbreath_cap83_permanent_pair_and_triple_correlations.md) adjusts joint survival by lower-order effects. The adjustment at any order is the Boolean-lattice Möbius transform of log joint survival. This gives a closed local rule, not a new subset enumeration at each order. The [wheel atlas card](https://github.com/eliottcassidy2000/abstract-structures/blob/064b249c3d59ba3ed7855d59fcdab3cbdec06db0/abstract-concepts/gilbreath-clean-crt-same-mean-log-hazard-majorization.md) compares pooled count laws; the present coordinates instead retain the named signals.

## Exact bucket collapse

For a set \(S\) of \(r\) named sites let
\[
 I(S)=\sum_{T\subseteq S}(-1)^{r-|T|}\log\Pr(T\text{ all survive}).
\]
Assume the required local survival probabilities are positive. At a prime with \(a\) legal phases, the log survival of \(T\) is \(f(b(T))\), where \(f(j)=\log(1-j/a)\) and \(b(T)\) counts the legal buckets touched. If a site of \(S\) is protected then terms differing by its inclusion cancel. Otherwise, let \(b\) be the number of occupied buckets of \(S\). The local contribution is exactly
\[
 (-1)^{r-b}\Delta^b f(0).
\]
Indeed, sum the alternating signs first over nonempty subsets of each selected bucket: the sum of \((-1)^{|T|}\) for one such bucket is \(-1\), no matter how many sites occupy it. Then sum over chosen bucket sets. In particular the sign is \((-1)^{r-b+1}\): one pair collision makes a positive fourth-order contribution, but two disjoint pair collisions at the same prime make a negative one. The number of colliding pairs alone is not the aggregate score at several primes because the magnitudes depend on \(a,b\). Independent CRT phases give addition of these log contributions.

For each added clean prime all \(r\)-site sets receive the same negative increment. Thus their ordering is permanent. For \(r\ge2\) and cutoff \(M\ge2011\), summing the clean contributions over even all integer moduli \(q>M\) is bounded in magnitude by
\[
 \frac{(r-2)!}{(M-11-r)^{r-1}}.
\]
In fact \(-f^{(r)}(x)=(r-1)!/(a-x)^r\); the unit-cube integral for \(\Delta^r f(0)\) bounds its absolute value by \((r-1)!/(q-11-r)^r\). Integrate the decreasing function from \(M\). This upper bound also certifies every subset of the remaining primes. Exponentiation allows an entirely rational sign test: \(e^{-\delta}\ge1-\delta\).

## Exact fourth-order census on the cap-83 lead row

Among all 82,251 named four-sets at cutoff 2011, **21,063** have \(I(S)>0\), **61,188** have \(I(S)<0\), and none tie. **Every sign is permanent under any finite clean continuation.** 21,062 positive cases pass the all-integer bound right away. The last case, half-offsets \((2,132,159,303)\), has initial ratio \(e^{I(S)}-1\approx 1.11687\cdot10^{-10}\). Including all intervening primes through 2819 gives gap \(>9.11490\cdot10^{-11}\), against a remaining loss bound \(<9.07186\cdot10^{-11}\). Monotonicity then proves permanence even when some intervening primes are skipped. This is different from the named triple that genuinely crosses at 2683. Also, 62 quartets have two legal double buckets at at least one prime: replacing both collisions by independent positive contributions would misprice these local factors.

The implementation uses signs of integer products, not floating logarithms. This count is about fourth-order survival interactions, not fourth cumulants, not the real-rootedness of the pooled count, and not actual prime occurrence.

### Replay

```js
const E=[0,30,62,99,137,167,215,245,275,305,335], S=69797929287393764063439298823113n, M=2011;
const sieve=new Uint8Array(M+1), P=[];
for(let q=2;q<=M;q++)if(!sieve[q]) {if(q>2)P.push(q);for(let i=q*q;i<=M;i+=q)sieve[i]=1;}
const R=Array.from({length:334},(_,i)=>i+1).filter(x=>!E.includes(x)&&P.filter(q=>q<=83).every(q=>(S+2n*BigInt(x))%BigInt(q)!==0n));
const C=[[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]];
function local(a,r,b){
 let num=1n,den=1n;
 for(let j=0;j<=b;j++){
   const f=BigInt(a-j)**BigInt(C[b][j]);
   if((r-j)%2) den*=f; else num*=f;
 }
 return [num,den];
}
const active=[], F=[1n,1n];
for(const q of P.filter(q=>q>83)) {
 const e=new Set(E.map(x=>x%q)), L=R.map(x=>e.has(x%q)?-1:x%q), a=q-e.size;
 if(L.includes(-1)||new Set(L).size!==R.length) active.push({L,v:[null,...[1,2,3,4].map(b=>local(a,4,b))]});
 else {const [u,v]=local(a,4,4);F[0]*=u;F[1]*=v;}
}
let pos=0,neg=0,zero=0,cert=0,twoPairs=0,posNoThird=0,closest=null,minGap=Infinity,closestExact=null;
const unc=[], witness=[];
const d=BigInt(M-15)**3n;
for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++)for(let k=j+1;k<R.length;k++)for(let l=k+1;l<R.length;l++){
 let N=F[0],D=F[1], has2pairs=false;
 for(const {L,v} of active){
   const x=L[i],y=L[j],z=L[k],w=L[l];
   if(x<0||y<0||z<0||w<0)continue;
   const b=new Set([x,y,z,w]).size;
   if(b===2)has2pairs=true;
   N*=v[b][0];D*=v[b][1];
 }
 if(has2pairs)twoPairs++;
 if(N>D){pos++; const q=[i,j,k,l].map(t=>R[t]);if(N*(d-2n)>D*d)cert++;else unc.push([q,N.toString(),D.toString()]);
   const gap=Number(((N-D)*1000000000000000000n)/D)/1e18;
   if(gap<minGap){minGap=gap;closest=q;closestExact=[((N-D)*1000000000000000000n/D).toString(),(2n*1000000000000000000n/d).toString()];}
 } else if(N<D)neg++;else zero++;
}
const res={m:R.length,active:active.length,pos,neg,zero,cert,twoPairs,closest,minGap,closestExact,unc:unc.map(x=>x[0])};
for(const row of unc){
 const Q=row[0];let N=BigInt(row[1]),D=BigInt(row[2]);let first=null;
 for(let q=M+1;q<=10000;q++){
  let p=true;for(let j=2;j*j<=q;j++)if(q%j===0){p=false;break;} if(!p)continue;
  const [u,v]=local(q-E.length,4,4);N*=u;D*=v;
  let bd=BigInt(q-15)**3n;
  if (N<=D){first={flip:q};break;}
  if(N*(bd-2n)>D*bd){first={certifiedAt:q,remainingGapLower18:((N-D)*1000000000000000000n/D).toString(),dampingUpper18:(2n*1000000000000000000n/bd+1n).toString()};break;}
 }
 res.result=first;
}
if (res.m!==39 || res.active!==29 || res.pos!==21063 || res.neg!==61188 ||
    res.zero!==0 || res.cert!==21062 || res.twoPairs!==62 ||
    JSON.stringify(res.unc)!=="[[2,132,159,303]]" || res.result?.certifiedAt!==2819)
  throw Error(JSON.stringify(res));
console.log(res);
```
