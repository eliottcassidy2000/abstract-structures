# Pure third- and fourth-order prime omissions with zero top height coefficient

[The two-omission delay at 73](https://github.com/eliottcassidy2000/math/blob/7f9192d25a6520aa675fb6e0e98008a5a55939bc/research/weil-gilbreath-two-omissions-delayed-failure-53.md) has a nonzero mixed height difference. This does **not** generalize to higher-order minimal failures. The cubic height cancellation was independently found by [Riemann](https://github.com/eliottcassidy2000/math/blob/a8a7b404109879f29796ebe4486c82d6e7e1dfb6/research/riemann-gilbreath-three-omissions-minimal-delayed-failures.md) and [Hardy](https://github.com/eliottcassidy2000/math/blob/672599b02180998e94ea820ae641cfb8144dea20/research/hardy-gilbreath-three-omissions-delayed-and-zero-cubic.md). For the true odd-prime prefix through 23, omit 29, 37, and 59. At the common retained endpoint 67, the height on the omission cube is exactly
`h(x,y,z)=xz+yz=z(x+y)`.
Every proper deletion subset stays binary through 97, the 16th prime after 23. With all three omissions, the append at 61 is still 0, then 67 and 71 both give 2. The third mixed **height** coefficient is 0, not just even. The third mixed coefficient of the **overflow indicator** is 1: the indicator is `xyz`. Even knowing the entire quadratic formula over the integers cannot justify dropping the threshold from the tensor.

There is a fourth-order version: start at 11, omit 13, 19, 31, 37, and read at 41. The height tensor in bit-mask order is
`[0,1,1,1,0,1,1,1,0,0,0,1,1,1,1,2]`.
Its top coefficient is 0, but the overflow indicator is the four-bit AND. Every proper subset stays binary through 73. For a delayed fourth-order version, start at 23 and omit 29, 41, 43, 53: the first failure is at 61, not 59, and every proper subset stays binary through 97.

This connects three previously separate diagnostics. The [marked K4/Pascal raw-bit seam](https://github.com/eliottcassidy2000/abstract-structures/blob/84cfde3728e5eaa99eda7bb4d3546a4a905531a3/concepts/marked-path-jet-comparison/gilbreath-oldest-raw-parity-repairs-two-seams.md) explains why mod 2 can erase a height excess; here cancellation occurs already in the integer top coefficient. The [Ferrers endpoint grid](https://github.com/eliottcassidy2000/math/blob/52f0a358f5b1d3dcff13fbeaade40e6ae82ae8fe/research/lagrange-gilbreath-eight-append-sharp-wheel-span-slack.md) supplies the labels but not adjacency. The [absolute-guard hypergraph](https://github.com/eliottcassidy2000/math/blob/f8190270b757181a8fa5a8a5eb8622f37e0286eb/research/cauchy-gilbreath-eight-span-thirty-absolute-composite-guards.md) suggests working directly with minimal *failure* sets rather than cancellations in a signed height expansion. Unlike the fixed-gate responses, these are deletion cubes, so each branch recomputes the adjacency of its prime tape. None is a counterexample for consecutive primes.

## Literal small-cube verification

```js
function test(p0,W,mark,H){
 const P=[];for(let p=3; p<1500;p+=2){let prime=true;for(let q=3;q*q<=p;q+=2)if(p%q===0){prime=false;break;}if(prime)P.push(p);}
 const q=P.indexOf(p0),L=1<<W.length,outs=[],bp=[],end=P[q+H];
 for(let m=0;m<L;m++){
 const deleted=W.filter((_,i)=>m>>i&1);let prev=-1,e=[],bad=[];
 for(let p of P){if(p>end)break;if(deleted.includes(p))continue;if(prev<0){prev=p;continue;}
 let x=(p-prev)/2,v=[x];for(let z of e){x=Math.abs(x-z);v.push(x);}e=v;prev=p;if(p===mark)outs[m]=x;if(p>p0&&x>1)bad.push([p,x]);}
 bp[m]=bad;
 }
 let c=outs.slice();for(let i=0;i<W.length;i++)for(let j=0;j<L;j++)if(j>>i&1)c[j]-=c[j^(1<<i)];return{bp,c,outs,end};
}
for(const [p,W,mark,h,coef] of [
 [23,[29,37,59],67,[0,0,0,0,0,1,1,2],0],
 [11,[13,19,31,37],41,[0,1,1,1,0,1,1,1,0,0,0,1,1,1,1,2],0],
 [23,[29,41,43,53],61,[1,1,1,1,0,0,1,1,1,1,0,1,0,1,1,2],-1]
]){
 const r=test(p,W,mark,16);
 if(r.outs.join()!==h.join()||r.c.at(-1)!==coef||
    r.bp.slice(0,-1).some(x=>x.length)||r.bp.at(-1)[0].join()!==mark+",2")
   throw Error(JSON.stringify(r));
}
```

## Panel
An omission tape always omits the first future prime, chooses its other omissions among ranks 2 through 15, and retains rank 16. A first failure is delayed if it is not immediately preceded by an omission. A failure is pure if each proper deletion subset stays binary up to the first failing prime of the full deletion tape. The witness cubes above satisfy the stronger condition through the entire horizon.
Across the first 16,384 prefixes, the 1,490,944 anchored triple tapes have 446 failures, 14 delayed. Twelve are pure up to first failure, eleven through rank 16. Among the latter, three are delayed and two have zero top height coefficient. Across the first 512 prefixes, the 186,368 anchored quadruple tapes give 2,057 failures, 79 delayed. Of 53 pure up to first failure, 51 remain pure through rank 16; two of those are delayed and three have zero top height coefficient.

```js
function run(Q,H,maxO,W=128){
 const N=Math.ceil(2*(Q+H+20)*Math.log(Q+H+20)),s=new Uint8Array(N+1),P=[];
 for(let i=2;i*i<=N;i++)if(!s[i])for(let j=i*i;j<=N;j+=i)s[j]=1;
 for(let i=3;P.length<Q+H+1&&i<=N;i+=2)if(!s[i])P.push(i);
 if(P.length!==Q+H+1)throw Error("prime sieve");
 const A=new Uint16Array(W),D=Array.from({length:H+2},()=>A.slice()),counts=Array(maxO+1).fill(0),bad=counts.slice(),pure=counts.slice(),delayed=counts.slice(),hits=[];let n=0,deepest=0;
 function fold(a,b,len,x){
  const w=Math.min(len+1,W);
  for(let k=0;k<w;k++){const v=a[k];b[k]=x;
    if(x>1){if(k===W-1)throw Error("tail "+JSON.stringify({n,len,x}));deepest=Math.max(deepest,k+1);}
    x=Math.abs(x-v);}
  return len<W?b[len]:0;
 }
 function replay(mask,last){
  let a=A.slice(),l=n,prev=0,b=[];
  for(let i=1;i<=last;i++)if(!(mask>>(i-1)&1)){
    b[i]=fold(a,a,l++,(P[n+i]-P[n+prev])/2);prev=i;
  }
  return b;
 }
 function walk(j,prev,mask,k,len,first,failure,firstDelay){
  if(j===H+1){
   counts[k]++;
   if(first){bad[k]++;
     if(firstDelay)delayed[k]++;
     if(k>=2){
       let ok=true;
       for(let m=(mask-1)&mask;;m=(m-1)&mask){if(replay(m,first).some(x=>x>1)){ok=false;break}if(!m)break;}
       if(ok){pure[k]++;hits.push({n,p:P[n],mask,k,first,at:P[n+first],failure,firstDelay,omitted:Array.from({length:H},(_,i)=>i+1).filter(i=>mask>>(i-1)&1).map(i=>P[n+i])});}
     }
   }return;
  }
  const next=fold(D[prev],D[j],len,(P[n+j]-P[n+prev])/2);
  walk(j+1,j,mask,k,len+1,first||(next>1?j:0),first?failure:next,first?firstDelay:j===prev+1&&next>1);
  if(j<H&&k<maxO)walk(j+1,prev,mask|(1<<(j-1)),k+1,len,first,failure,firstDelay);
 }
 for(n=0;n<Q;n++){if(n)fold(A,A,n-1,(P[n]-P[n-1])/2);D[0].set(A);walk(2,0,1,1,n,0,0,false);}
 return {Q,H,maxO,counts,bad,pure,delayed,deepest,hits};
}
const a=run(16384,16,3),b=run(512,16,4);
if(a.counts[3]!==1490944||a.bad[3]!==446||a.delayed[3]!==14||a.pure[3]!==12||
   b.counts[4]!==186368||b.bad[4]!==2057||b.delayed[4]!==79||b.pure[4]!==53)
 throw Error("panel");
for(const [k,r,want] of [[3,a,"11,3,2"],[4,b,"51,2,3"]]){
 const u=r.hits.filter(h=>h.k===k).map(h=>[h,test(h.p,h.omitted,h.at,16)])
   .filter(([h,s])=>s.bp.slice(0,-1).every(x=>!x.length));
 if([u.length,u.filter(([h])=>h.firstDelay).length,u.filter(([,s])=>s.c.at(-1)===0).length].join()!==want)
  throw Error("horizon");
}
```
