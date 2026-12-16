# Exact multiple-erasure guard costs for cap-eight extremizers

The six [41-site extremizers and forced addresses](https://github.com/eliottcassidy2000/math/blob/895ba0cf7955d91e13cfff5edd2a602f886d9796/research/gilbreath-gap-eight-six-extremizers-and-sharp-wheel-spacing.md) have diameter 188. Keep parity and all eight old odd primes through 23. In the model of the [single-erasure audit](https://github.com/eliottcassidy2000/math/blob/8dba0706df8d5281516997216892455d5a5772e1/research/gilbreath-cap-eight-minimum-backup-crt-guard-primes.md), all six need exactly **59 supplementary primes** to tolerate any two entire odd-prime reports disappearing. With three erasures the six minima are **120,119,120,120,119,120** in the published order. Each further erasure costs exactly **62** new primes for every template.

For each of the 62 omitted even offsets in [-8,196], let c(h) be its number of old prime guards, and d(h)=max(0,e+1−c(h)) its deficit with e erasures. Exactly e+1 separate divisors suffice and are necessary. A new prime p picks a single offset residue a (the start is −a mod p), not occupied by any marked site. Every new prime above 102 can cover at most one offset, since all offset differences are even and at most 204. Conversely a fresh prime above 204 is always available for a singleton. Thus the objective is to maximize residual deficit removed minus the number of multi-offset groups selected, at most one per prime. If a group contributes at most one fresh deficit unit in the search order, removing it and repairing any resulting deficit with a singleton does not raise cost. CRT realizes every selected bank in one progression, and the start can be chosen above all guards so divisibility proves compositeness.

With e=2 the total deficit is 82 in each case; the best savings are 23. With e=3 the deficit is 144; the savings are 24 except at the second and fifth templates, where savings are 25. These last numbers already attain the universal ceiling given by summing the largest possible group size minus one for each new prime, independent of overlaps. Thus savings cannot grow thereafter; the total deficit grows by 62 a step because every original count is at most three. This explains why the three-erasure law extends to every larger e rather than just a finite sample.

## Exact replay

Assign the six offset lists in the first source to T, in order.
~~~js
const X=[133257821,203708201,74549171,148543511,19384481,89834861];
const old=[3,5,7,11,13,17,19,23], mod=(x,p)=>(x%p+p)%p;
const prime=p=>{for(let q=2;q*q<=p;q++)if(!(p%q))return false;return p>1};
function test(t,i,e){
 const H=Array.from({length:103},(_,j)=>2*j-8).filter(h=>!t.includes(h));
 const c=H.map(h=>old.filter(p=>mod(X[i]+h,p)===0).length);
 if(H.length!==62||c.some(n=>n<1||n>3))throw Error("address count");
 const rem=c.map(n=>Math.max(0,e+1-n)), D=rem.reduce((a,b)=>a+b,0);
 const G=[];
 for(let p=29;p<=102;p++)if(prime(p)){
   const row=[];
   for(let a=0;a<p;a++)if(t.every(h=>mod(h,p)!==a)){
     const F=H.map((h,j)=>rem[j]>0&&mod(h,p)===a?j:-1).filter(j=>j>=0);
     if(F.length>=2)row.push(F);
   }
   if(row.length)G.push(row);
 }
 const bound=[0];for(let j=G.length-1;j>=0;j--)
   bound.unshift(bound[0]+Math.max(...G[j].map(F=>F.length-1)));
 let best=0;
 function dfs(j,s){
   best=Math.max(best,s);
   if(j===G.length||s+bound[j]<=best)return;
   for(const F of G[j]){
      const A=F.filter(h=>rem[h]>0);
      if(A.length<2)continue;
      for(const h of A)rem[h]--;
      dfs(j+1,s+A.length-1);
      for(const h of A)rem[h]++;
   }
   dfs(j+1,s);
 }
 dfs(0,0);
 return [D,best,bound[0]];
}
const two=T.map((t,i)=>test(t,i,2)), three=T.map((t,i)=>test(t,i,3));
if(two.some(([d,s])=>d!==82||s!==23)||three.some(([d,s,b],i)=>d!==144||s!==b||s!==([1,4].includes(i)?25:24)))throw Error(JSON.stringify({two,three}));
~~~

## Three transfers from the archive

- [Tournament Ising cycle decomposition](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/01-canon/theorems/THM-138-ising-decomposition.md): separately attractive groups need not coexist. Here a prime can buy only one of its candidate residue groups, and common sites can exhaust their deficits before all savings are collected.
- [Frobenius ghost order test](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/05-knowledge/results/absolute_ghost_first_packet_unordered_finite_field_exact_order_test_20261210.md): isolate the exceptional prime-power part from freely padded witnesses. Here all possible multi-offset economies occur below 103, and the remaining cost is exactly the count of singleton prescriptions.
- [Clamped-Pascal autonomous feed-end extraction](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/04-computation/amm12592_S_feedend_extract_boxeph.py): retain just the residual state after the fixed input. Here the advancing state is the residual deficiency vector, not the original prime offsets or the whole CRT address; that state with the next prime index is enough for the exact optimum.

No assertion is made that the 41 marked terms are simultaneously prime, nor is this a new bound on actual prime heights.
