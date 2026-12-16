# Odd translations reduce whole midpoint windows to eight or eleven horizontal primes

In the [odd-A version of the exact cap-18 packet](https://github.com/eliottcassidy2000/abstract-structures/blob/2d996f7df0986ca601165176e09036763287a05c/abstract-concepts/gilbreath-full-midpoint-radius-two-three-sharp-divisor-price.md), keep x odd. The ordinary mod-3 constraint is A=0, x=1 mod 3. Counting these two wheel primes as free, the exact number of further primes in the **horizontal CRT model** is **eight for radius two**, **eleven for radius three**, in both phases. Here every chosen prime comes with A=0 modulo it and a single residue for x; oblique covers are not included in the lower bound. The upper bounds apply to actual simultaneous affine prime packets. Neither controls every position of the growing gaps.

## Exact cover of the surviving offsets

With A odd, even c at any midpoint-neighborhood form x+(2j+1)A+c is handled by parity. The mod-3 condition handles c=2 mod 3. The remaining c are odd and form a fixed finite set S, since the flat offset 70 repeats but introduces no new offset. There are 18 / 27 offsets at radii 2 / 3 in phase 0, and 17 / 28 in phase 4.

Let B be the full set of marked offsets, all even. One horizontal prime p can cover precisely the c in one residue class modulo p, and that class must avoid B. If p>diam(S) it covers at most one offset. Such singleton certificates are always available by choosing large unused primes, because c is odd and the marked offsets are even. For p≤diam(S), ignore classes covering at most one currently uncovered offset, since an unlimited fresh singleton can do that much without consuming a possibly useful prime. At each step pick an uncovered offset and either cover it by a singleton or choose one admissible class of an unused p that covers it and at least one other. This is an exact branching recurrence; the memoized replay below closes the four bounds.

One radius-two certificate in phase 4 buys the following (prime,composite offset residue) choices:
```
(17,13), (47,22), (41,3), (13,9), (23,2), (71,33), (19,8), (5,1).
```
A certificate chooses x to be the negative of the indicated residue and A=0 modulo that prime. No mark is obstructed. The congruences combine by CRT, and the marked forms are still independent directions for the [prime-forms argument](https://github.com/eliottcassidy2000/abstract-structures/blob/8eee01553d0e961b4de7f833ba5da221520dd834/abstract-concepts/gilbreath-true-midpoint-probes-sharp-two-unit-repair.md).

## All fixed radii: fewer than one prime per offset asymptotically

There is also a general **O(R/log R)** upper bound in the horizontal model as R→∞, independently of L. Let P_bad be the fixed set of prime divisors of 2∏_(c∈B)(c+1), and set X=R+191. Use every prime p≤X outside P_bad with x=1, A=0 mod p. These do not kill any marked form, and sponsor every c for which c+1 has a prime divisor outside P_bad. The offset c=−1 is covered as well once there is an allowed prime. For a remaining nonzero c+1, its absolute value is at most X and has only prime factors in the fixed set P_bad. There are at most O((log X)^|P_bad|) such signed integers, by recording their prime exponents. Each remaining odd offset can use a fresh singleton. Thus the total is π(X)+O((log X)^|P_bad|)=O(R/log R). This is an upper bound, not a density statement about the minimum cover or a uniform result as R grows with A in a single packet.

## Exact replay

```js
const mod=(c,p)=>(c%p+p)%p;
const pop=x=>{let k=0;for(;x;x&=x-1)k++;return k;};
const prime=p=>{for(let q=2;q*q<=p;q++)if(p%q===0)return false;return p>=2;};
function solve(phase,R){
 const C=(phase?[0,4,4,18,34,34]:[0,0,4,18,34,34]).concat(
  [70,70,70],phase?[102,130,150,174,174]:[102,130,150,174,190]);
 const B=[...new Set(C)],O=new Set();
 for(let j=0;j+1<C.length;j++){
  const m=(C[j]+C[j+1])/2;
  for(let c=m-R;c<=m+R;c++)if(mod(c,2)&&mod(c,3)!==2)O.add(c);
 }
 const S=[...O].sort((a,b)=>a-b),n=S.length,G=[];
 let k=0;
 for(let p=5;p<=S.at(-1)-S[0];p+=2)if(prime(p)){
  const U=[];
  for(let v=0;v<p;v++)if(!B.some(c=>mod(c,p)===v)){
   const mask=S.reduce((X,c,i)=>X|(mod(c,p)===v?1<<i:0),0);
   if(pop(mask)>=2)U.push({i:k,mask});
  }
  if(U.length){G.push(...U);k++;}
 }
 const list=S.map((_,i)=>G.filter(g=>g.mask>>i&1)), memo=new Map();
 let best=n;
 function run(X,P,paid){
  if(!X){best=Math.min(best,paid);return;}
  if(paid>=best)return;
  let h=pop(X),caps=Array(k).fill(1);
  for(const g of G)if(!(P>>g.i&1))caps[g.i]=Math.max(caps[g.i],pop(g.mask&X));
  caps.sort((a,b)=>b-a);
  let lb=0;while(h>0){h-=caps[lb]??1;lb++;}
  if(paid+lb>=best)return;
  const key=[X,P].join("/");
  if((memo.get(key)??Infinity)<=paid)return;
  memo.set(key,paid);
  let I=-1,L=null;
  for(let i=0;i<n;i++)if(X>>i&1){
   const V=list[i].filter(g=>!(P>>g.i&1)&&pop(g.mask&X)>=2);
   if(!L||V.length<L.length){I=i;L=V;}
  }
  L.sort((g,h)=>pop(h.mask&X)-pop(g.mask&X));
  for(const g of L)run(X&~g.mask,P|1<<g.i,paid+1);
  run(X&~(1<<I),P,paid+1);
 }
 run((1<<n)-1,0,0);
 return best;
}
for(const phase of [0,4])
 for(const [R,v] of [[2,8],[3,11]])
  if(solve(phase,R)!==v)throw Error([phase,R]);
```
