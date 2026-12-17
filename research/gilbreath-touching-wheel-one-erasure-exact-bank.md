# Three indispensable sites and 14 reports for an erasure-safe touching-window wheel

Take the [endpoint-contact wheel model](https://github.com/eliottcassidy2000/abstract-structures/blob/1350ebdf256fd369552b7587a0363cca5674daa8/research/gilbreath-high-modulus-touching-hull-early-wheel-bank.md), with terminal half-gap z from 1 to 431. Even reading *every* physical site cannot guarantee the short-contact veto after one flagged physical-site erasure. There are exactly three pairs (z, deleted site), in coordinates reduced by the long-gap periods, for which all modular obstructions disappear: (42,404), (222,752), (327,966). They correspond to second-window indices 11, 9, 10. The physical site can lie on a different side of the long gap in the two orientations; its index still identifies it. The two copies of the shared endpoint are one physical site, not independent reads.

With the first window trusted, allow a second-window address to be reported more than once, with at most one missing report rather than one missing physical site. The exact minimum is **14 reports**. By the 12th site the only optimal bank duplicates each site of the seven-read clean optimum. Even allowing all sites there are only 14 optimal multiset banks. For a fixed support, a site must be duplicated exactly when some shorter candidate passes all wheels after that site is removed. This criterion is both necessary and sufficient, and no third copy can help. The replay prices each support by its size plus the number of such indispensable sites. Compare the [actual-start erasure audit](https://github.com/eliottcassidy2000/math/blob/cf8c34928f2694baaaeea567538eb4ba5244d76e/research/hardy-gilbreath-thirty-survivors-one-erasure-terminal-frontier.md): this is instead loss of a whole modular obstruction, not just loss of a compositeness witness at a particular start. No conclusion about the prime-2 wall follows.

```js
const P=[2,3,5,7,11,13,17,19,23,29,31], S=[0,2,6,14,30,62,66,74,90,122,126,134,150,182,186];
const pop=x=>{let k=0;for(;x;x&=x-1n)k++;return k};
const groups=[];
for(let z=1;z<432;z++){const L=186+2*z,A=[...S,L],B=A.map(x=>x+L);
 const masks=P.map(p=>{const Aset=new Set(A.map(v=>v%p));return Array.from({length:p},(_,r)=>r).filter(r=>!Aset.has(r)).map(r=>B.reduce((m,v,i)=>v%p===r?m|(1<<i):m,0));}).filter(ms=>ms.every(Boolean));
 if(masks.some(ms=>ms.length===0))continue;
 groups.push({z,masks});}
const works=(v,g)=>g.masks.some(ms=>ms.every(m=>m&v));
function d(n){let opt=50,sol=[];for(let v=0;v<1<<n;v+=2){let b=pop(BigInt(v));if(b>opt||!groups.every(g=>works(v,g)))continue;let dup=0;for(let m=v;m;m&=m-1){let w=m&-m;if(!groups.every(g=>works(v^w,g)))dup|=w;}let cost=b+pop(BigInt(dup));if(cost>opt)continue;if(cost<opt){opt=cost;sol=[]}sol.push([v,dup]);}const D=v=>Array.from({length:n},(_,i)=>i).filter(i=>v&(1<<i));return [opt,sol.length,sol.slice(0,10).map(s=>s.map(D))]}const e=d(12),f=d(16);
if(e[0]!==14||e[1]!==1||f[0]!==14||f[1]!==14)throw Error("erasure bank");
let essential=[];
for(let z=1;z<432;z++){
 const L=186+2*z,T=[...new Set([...S,L,...S.map(t=>t+L),2*L])];
 for(let j=0;j<T.length;j++)if(P.every(p=>new Set(T.filter((_,i)=>i!==j).map(t=>t%p)).size<p))essential.push([z,T[j]]);
}
if(JSON.stringify(essential)!=="[[42,404],[222,752],[327,966]]")throw Error("forced sites");
```
