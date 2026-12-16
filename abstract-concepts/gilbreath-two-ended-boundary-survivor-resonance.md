# The two-ended Gilbreath boundary has a periodic collision rebate

Extend the [one-ended joint count](https://github.com/eliottcassidy2000/abstract-structures/blob/176b556c253139dfd60eece466227ca7d751f34d/abstract-concepts/gilbreath-flat-tail-boundary-joint-shift-and-start-count.md) to the complete cap-18 packets with both end strips. This counts surviving **(shift, start) residue pairs**, rather than the least shift or the existence of a common start for two phases. We use the [two-ended packet coordinates](https://github.com/eliottcassidy2000/math/blob/c954d10268548f7698fe8c179712b7176e580cb2/research/gilbreath-complete-phase-primorial-exceptions-through-ten-million.md).

Fix p prime, even d≥64, p>120(d+5), and L=p−d. Work in half-offset coordinates, so each mark has offset ja+C_j. The six-mark head is followed by L marks with C=35, then five right marks. For phase 0 or 4 let n=(35−C_i) on the head and m=(C_{6+L+s}−35) on the right. The number of jointly surviving residues (a,x) with a≠0 mod p is exactly
```
d(p−12)+11+K(d),
K(d) = #{(i,s): n_i d ≡ n_i s − m_s(6−i)  (mod n_i+m_s)}.
```
The correction K is bounded and periodic in d. Its sharp maxima over even d are **12 in phase 0** and **10 in phase 4**, witnessed at d=15835005840504 and d=294340898, respectively. The phase congruence on L is compatible with these even d and arbitrarily large primes p in the required odd class mod 8. The bounds are for the boundary wheel, not prime occurrence.

## Derivation

The L flat marks leave d candidate holes, indexed by h=1,…,d, corresponding to the missing rank j=6−h modulo p. Each hole fixes the starting residue once a is given. The forbidden shift ratios from the head and right strips are, respectively,
```
n_i / (i+h−6)              m_s / (d−s−h).
```
There are six zero denominators on the left, five on the right, and their numerators are nonzero. Otherwise collisions mod p are exactly rational equalities by the bound p>120(d+5). Same-side positive ratios are strictly ordered; the few negative ratios at each boundary are distinct by the finite check below. Thus each collision matches one head mark to one right mark in a fixed hole. No collision has three participants, because each same-side list is injective. The collision equation is
```
(n_i+m_s)h = n_i(d−s)+m_s(6−i).
```
For d≥64 its unique rational h lies strictly inside [1,d] and both original denominators are positive. An integer solution is exactly the displayed congruence. Across all holes there are 11d−11 ratio entries, with one forbidden-shift duplication erased per collision. Subtract their number of distinct entries from d(p−1).

For sharpness, reduce the 30 congruences to d≡r mod q. Two vertices of the resulting compatibility graph are adjacent if their congruences agree mod gcd(q,q′); pairwise compatibility implies joint compatibility by CRT. Retain only vertices compatible with d even. The maximum number of simultaneous congruences is the clique number. This is the same distinction between a local prime mask and a shared start as in the full-gap covering problem, but on a fixed 30-vertex graph with exact CRT gluing.

```js
const n=[[35,35,33,26,18,18],[35,33,33,26,18,18]],m=[[16,30,40,52,60],[16,30,40,52,52]];
const gcd=(a,b)=>b?gcd(b,a%b):a, mod=(a,b)=>(a%b+b)%b;
function solve(k){
 const rows=[];
 for(let i=0;i<6;i++)for(let s=0;s<5;s++){
  const u=n[k][i],v=m[k][s],q=u+v,r=u*s-v*(6-i),g=gcd(q,u);
  if(r%g)continue;
  const w=q/g;let j=0;while(mod(j*u-r,q))j++;
  rows.push({i,s,q:w,r:j});
 }
 let best=[];
 function go(B,L){if(L.length+B.length<=best.length)return;if(!L.length){best=B;return;}
 for(let j=0;j<L.length&&B.length+L.length-j>best.length;j++){const i=L[j],a=rows[i];go(B.concat(i),L.slice(j+1).filter(i=>{const b=rows[i];return (a.r-b.r)%gcd(a.q,b.q)===0;}));}}
 go([],rows.map((_,j)=>j).filter(j=>rows[j].q%2||rows[j].r%2===0));
 const bigG=(a,b)=>b?bigG(b,a%b):a;
 let u=0n,v=2n,per=1n;
 for(const b of rows){const q=BigInt(b.q);per=per*q/bigG(per,q);}
 for(const j of best){const {q,r}=rows[j],Q=BigInt(q);while(u%Q!==BigInt(r))u+=v;v=v*Q/bigG(v,Q);}
 return {rows,k,m:best.length,chosen:best.map(i=>rows[i]),witness:[String(u),String(v)],per:String(per)};
}
for(let k=0;k<2;k++){
 const v=solve(k);
 if(v.m!==[12,10][k]||v.witness[0]!==['15835005840504','294340898'][k])throw Error('census');
 for(let h=1;h<=6;h++)for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
  const u=h+i-6,w=h+j-6;if(u&&w&&n[k][i]*w===n[k][j]*u)throw Error('head');}
 for(let t=0;t<=4;t++)for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){
  const u=t-i,w=t-j;if(u&&w&&m[k][i]*w===m[k][j]*u)throw Error('tail');}
}
```
