# Literal-next-gap search for the two width-35 parity trades

The [actual width-35 pair](https://github.com/eliottcassidy2000/math/blob/042d9280df59d0c9051ce357d94b556a0ad77cd7/research/gilbreath-actual-prime-parity-product-and-exit-collision.md) has matched next parity, not an identical physical next gap. This bounded scan tests the more restrictive target: same exact products, same first and last three parity bits, both old unsigned apices 1, same **actual next half-gap**, and new unsigned apices 0 versus 1. The [all-trade timing note](https://github.com/eliottcassidy2000/abstract-structures/blob/7c8a738f00a072913f6d911b6e74c43e65317e52/abstract-concepts/gilbreath-future-apex-parity-read-time-frontier.md) shows that there are two allowable support trades at this width once equal old / opposite new parity and the six collars are imposed.

| Disjoint parity supports after removing common sites | Sieve endpoint | Candidate windows before matching | Pairs with literal common next gap |
|---|---:|---:|---:|
| {4,6,7,17,25} ↔ {3,8,12,13,19} | 150,000,000 | 15,361 | 0 |
| {3,13,19} ↔ {4,6,31} | 120,000,000 | 212,861 | 0 |

The first null result is independently covered by [Parmenides' larger scan through 210 million for that trade](https://github.com/eliottcassidy2000/abstract-structures/blob/ccc255398a295d1f72217879aaced095ded468d1/abstract-concepts/gilbreath-parity-product-collision-universal-append-clock.md). The second is a separate six-site trade. Neither bound excludes future matches. The separate real-prime witness with five parity-matched appends imposes a different condition and does not settle this one-step test. These are local odd-prime windows, not the wall starting at 2.

The replay marks odd primes in a sieve, streams a width-35 parity mask on a ring, and uses exact absolute differences on the matching candidates. Slots in the two disjoint supports are forced to have the displayed bits. Outside them the mask is part of the key, along with the next half-gap and old exact apex. With the first exact apex known (1), the key separates states by which trade direction and which new apex were observed.

```js
function scan(N,W=35,primes=null, P=[4,6,7,17,25], Q=[3,8,12,13,19]){
 if(!primes){ primes=new Uint8Array((N>>1)+1);
 for(let q=3;q*q<=N;q+=2)if(!primes[q>>1])for(let x=q*q>>1;x<primes.length;x+=q)primes[x]=1;
 }
 const A=P.reduce((s,j)=>s|1<<j,0),B=Q.reduce((s,j)=>s|1<<j,0),D=A|B,rows=new Map();
 let prev=3,k=0,L=0,U=0,h=new Int32Array(W+1),seen=0,res=[null,null,null,null],total=[0,0,0,0];
 function apex(a,extra){
   const t=a.slice();if(extra!==null)t.push(extra);
   for(let n=t.length-1;n>0;n--)for(let j=0;j<n;j++)t[j]=Math.abs(t[j+1]-t[j]);return t[0];
 }
 for(let i=2;i<primes.length;i++)if(!primes[i]){
   const q=2*i+1;if(q>N)break;
   const g=(q-prev)/2;
   if(k>=W&&((L&D)===A||(L&D)===B)){
    const b=(L&D)===B, d=Array.from({length:W},(_,j)=>h[(k-W+j)%(W+1)]), w=apex(d,null), u=apex(d,g);
    const span=d.reduce((a,b)=>a+b,0);
    const key=[L&~D,U,g,w].join(), key2=key+','+span,key3=key2+','+d[0]+','+d.at(-1),key4=key3+','+d[1]+','+d.at(-2);
    const p=prev-2*span;seen++;
    for(const [j,kk] of [key,key2,key3,key4].entries()){
     const opp=rows.get(j+':'+kk+':'+(!b)+':'+(1-u))??null;
     if(opp&&u<=1&&w===1){total[j]++;if(!res[j])res[j]=[opp,{p,g,w,u,span,d}];}
     const name=j+':'+kk+':'+b+':'+u;
     if(!rows.has(name))rows.set(name,{p,g,w,u,span,d});
    }
   }
   h[k%(W+1)]=g;k++;prev=q;
   if(W<=32)L=(L>>>1)|((g&1)<<(W-1));
   else {L=(L>>>1)|((U&1)<<31); U=(U>>>1)|((g&1)<<(W-33));}
 }
 return {N,W,seen,total,res};
}
const f=scan(150000000), g=scan(120000000,35,null,[3,13,19],[4,6,31]);
if(f.seen!==15361 || g.seen!==212861 || f.total[0] || g.total[0])
  throw Error(JSON.stringify([f,g]));
console.log(f,g);
```
