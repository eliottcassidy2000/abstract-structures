# A joint prime panel for the two translated Gilbreath strips

[The stripwise frontier](https://github.com/eliottcassidy2000/math/blob/654a741ec3f7220a629acc09d545cc2f3d765a77/research/riemann-gilbreath-three-pin-complete-local-and-guarded-shores.md) optimizes each translation independently. [Each strip needs at least seven added primes](https://github.com/eliottcassidy2000/abstract-structures/blob/9b424f4ada4713b93e93b3910ef4d2d71ddf8944/concepts/marked-path-jet-comparison/gilbreath-three-pin-shores-seven-guards.md). Here each still uses exactly seven primes, all at most 4111, but we minimize the number of distinct primes in their union. Among smallest panels minimize the largest prime.

| Fixed shore | Seven-prime sets on its two strips | Least panel size | Least ceiling at that size |
|---|---:|---:|---:|
| Middle column | 171 / 137011 | 8 | 197 |
| Final column | 104 / 298 | 9 | 4111 |
| Bottom row | 419 / 59 | 10 | 271 |

The middle column's individual seven-prime ceilings are 137 and 109, but an eight-prime joint panel requires raising the ceiling to 197. It reuses six primes; one uses different residues. This is a common product of prime moduli for indexing two independent CRT coordinates, not a common residue or a prime-lifting result.

## Exhaustiveness

Group the 15 holes by residue at p and retain groups avoiding all required sites. Each allowed group has at most three holes, with at most two triples per strip. Assign each hole to a selected prime covering it. No prime can have an empty assignment because six primes do not suffice. The assignment sizes must therefore be either 3,2,2,2,2,2,2 or 3,3,2,2,2,2,1. Enumerate these shapes by fixing the triples first, allowing pair submasks of a triple, and checking a singleton explicitly when required. An overlap of two selected triples is also safe to test by union, since coverage does not require disjointness. Every accepted prime set has legal residues for all its holes. Deduplicate the prime sets and compare their intersections; the CRT residues on the two strips do not constrain each other. The prime bound 4111 is part of the statement.

Witness entries below are [prime, hole residue, assigned mask, size]; the translation uses the negative residue. An assigned mask may be smaller than the entire group covered.
```json
[{"m":146,"counts":[171,137011],"checked":23428881,"d":8,"max":197,"la":[[13,4,8720,3],[29,24,2056,2],[53,5,4100,2],[97,38,16416,2],[137,7,1152,2],[71,10,257,2],[73,11,66,2]],"lb":[[13,4,8720,3],[97,38,16416,2],[71,10,257,2],[29,24,2056,2],[53,1,4100,2],[73,11,66,2],[197,99,1152,2]]},{"m":292,"counts":[104,298],"checked":30992,"d":9,"max":4111,"la":[[13,0,16898,3],[4111,2706,2304,2],[2129,530,132,2],[31,20,4097,2],[179,86,80,2],[23,8,8200,2],[157,9,1056,2]],"lb":[[13,0,16898,3],[193,37,2176,2],[2129,536,264,2],[3023,2089,8193,2],[23,2,4100,2],[179,86,80,2],[157,9,1056,2]]},{"m":448,"counts":[419,59],"checked":24721,"d":10,"max":271,"la":[[29,9,1042,3],[43,16,8224,2],[199,74,16640,2],[263,202,513,2],[271,193,2056,2],[17,0,4224,2],[181,154,68,2]],"lb":[[43,7,16642,3],[37,11,72,2],[17,0,4224,2],[233,9,1028,2],[263,202,513,2],[199,40,8224,2],[67,21,2064,2]]}]
```

## Exact JavaScript replay
```js
function geometry(){
const X=[127405557782851,308138266721941,3116248935301,48770735955751,224845326361,342251757811,1192487514181,5091332003248531,2420506051];
const T=["3263453436","3263615436","3263633436","3245453436","3245615436","3245633436","3623453436","3623615436","3623633436"];
const W=T.map(w=>{let x=0;return [0,...Array.from(w,d=>x+=2*+d)]});
const out=[];
for(const [m,h] of [[146,0],[146,2],[292,0],[292,1],[448,0],[448,1]]){
 const row=m===448,base=m===146?1:2,i=(a,b)=>row?3*a+b:3*b+a;
 const A=[0,1,2].map(j=>X[i(base,j)]);
 const R=[0,1,2].flatMap(j=>W[i(h,j)].map(w=>A[j]+w));
 const H=[0,1,2].flatMap(j=>Array.from({length:40},(_,k)=>2*k).filter(w=>[3,5,7,11].every(p=>(w+271)%p)&&!W[i(h,j)].includes(w)).map(w=>A[j]+w));
 if(R.length!==33||H.length!==15)throw Error("strip");
 out.push([m,h,R,H])
}return out;}
function census(){
const geom=geometry(), pc=x=>{let c=0;while(x){x&=x-1;c++}return c}, P=Array.from({length:4099},(_,i)=>i+13).filter(p=>{for(let q=2;q*q<=p;q++)if(!(p%q))return false;return true});
return geom.map(([m,h,R,H])=>{
const A=[];for(const p of P){const rm=new Set(R.map(x=>x%p)), v=new Map();H.forEach((x,j)=>{const r=x%p;if(!rm.has(r))v.set(r,(v.get(r)||0)|(1<<j))});for(const [r,b] of v)A.push([p,r,b,pc(b)]);}
const triple=A.filter(x=>x[3]===3),multi=A.flatMap(x=>x[3]===2?[x]:x[3]===3?Array.from({length:15},(_,j)=>j).filter(j=>x[2]>>j&1).map(j=>[x[0],x[1],x[2]^(1<<j),2]):[]), ans=new Map();
const ix=Array.from({length:15},(_,j)=>multi.filter(x=>x[2]>>j&1));
function exact(b,L,skip){
 const rem=(~b)&32767, steps=7-L.length, need=pc(rem);
 if(steps===0){if(!rem){const key=L.map(x=>x[0]).sort((a,b)=>a-b).join(",");if(!ans.has(key))ans.set(key,L);}return;}
 if(need>2*steps || need<steps)return;
 if(skip&&need===2*steps-1){for(let j=0;j<15;j++)if(rem>>j&1)for(const x of A)if(x[2]>>j&1&&!L.some(y=>x[0]===y[0]))exact(b|(1<<j),[...L,x],false);return;}
 let opts=null;for(let j=0;j<15;j++)if(rem>>j&1){const o=ix[j].filter(x=>x[3]===2&&pc(x[2]&rem)===2&&!L.some(y=>x[0]===y[0]));if(opts===null||o.length<opts.length)opts=o}
 for(const x of opts??[])exact(b|x[2],[...L,x],false);
}
for(const t of triple)exact(t[2],[t],false);
for(let i=0;i<triple.length;i++)for(let j=i+1;j<triple.length;j++){const a=triple[i],b=triple[j];if(a[0]!==b[0])exact(a[2]|b[2],[a,b],true);}
return {m,h,triples:triple,sets:[...ans.values()]};
});}
const S=census();
for(let i=0;i<6;i+=2){
 const B=S[i+1].sets.map(L=>[new Set(L.map(x=>x[0])),Math.max(...L.map(x=>x[0]))]);
 let best=[15,Infinity];
 for(const L of S[i].sets){const P=L.map(x=>x[0]), a=Math.max(...P);
  for(const [Q,b] of B){let d=14;for(const p of P)d-=Q.has(p);const c=Math.max(a,b);
   if(d<best[0] || (d===best[0]&&c<best[1]))best=[d,c];
  }
 }
 console.log(S[i].m,S[i].sets.length,S[i+1].sets.length,best);
}
```
