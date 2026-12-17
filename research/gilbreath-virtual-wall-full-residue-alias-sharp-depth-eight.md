# A full mod-64 Gilbreath wall alias at depth eight; mod 128 is sharp

Prepend a virtual 1 to a list of d positive even gaps (the shape of the 2-to-3 prefix). Require the d+1 odd-prime offsets given by partial sums of the even gaps to be an admissible tuple. Two lists have the same span, and agree **cell by cell throughout the entire difference triangle modulo q**, not just on their parity addresses. Require both left boundaries to be 1 through depth d−1 exactly. One apex is 1, and in the rival it is >1. These are **local models with a virtual seed**, not actual prefixes of the primes from 2.

At d=4 the least mod-4 alias has span 18, and mod 8 separates all such pairs. At d=8:
 
| Modulus | Min span | Ordered clean/rival pairs over all spans |
|---|---:|---:|
| 4 | 42 | 471151 |
| 8 | 62 | 7133 |
| 16 | 86 | 276 |
| 32 | 150 | 19 |
| 64 | 246 | 1 |
| 128 or larger powers of two | none | 0 |

At depth 2 there is no such pair even mod 4. These results refine [the sign-bit separation](https://github.com/eliottcassidy2000/math/blob/c06c85186f2c7926a237c253f0d354a98004c7c4/research/ramanujan-gilbreath-dyadic-apex-orientation-checksum.md) and are different from [the consecutive-prime interior witness matching only the input word](https://github.com/eliottcassidy2000/math/blob/ee7346efeed5213b3f9265648778ef4322234a19/research/gilbreath-dyadic-height-one-bit-prime-wheel-alias.md).

## The sharp pair survives a common wheel

The two lists after the virtual 1 are:
 
    2,4,6,2,12,34,66,120   (height 1)
    2,4,6,2,12,34, 2,184   (height 129)
 
Their odd-prime offsets are (0,2,6,12,14,26,60,126,246) and (0,2,6,12,14,26,60,62,246). Their union has only ten offsets, all even, and misses respectively residues 1,3,3 mod 3,5,7. Thus even the **union** is admissible: any finite prime wheel has a common permissible translation for both. For either board separately, once this common phase is fixed, assign a distinct new prime larger than the span and all existing wheel primes to each unmarked even offset, using its zero class. Each such prime avoids all the marked offsets of that board and the combined CRT conditions ensure that all skipped sites are composite for sufficiently large starts. This proves local feasibility even with explicit skip guards. A single progression cannot guard both different templates while keeping all their marks prime. The pinned start at 3 is also not covered by the translation argument.

## Why the finite search is exhaustive

Given the even-gap prefix G, its right-edge values a_0,…,a_(k−1) specify the folded map for a new even gap x: from the raw row to the apex of the even subtriangle repeatedly replace x by |x−a_i|. A boundary 1 stays 1 exactly if that resulting even apex is 0 or 2. Invert from {0,2} using x=a_i±y, retaining nonnegative possibilities, then keep positive even raw gaps. This generates every clean prefix at every level, with **no artificial cap on the gaps**. Prune a prefix if its offsets already cover an odd prime. For d≤8 only 3,5,7 matter since there are at most nine offsets. The entire clean census at depth 8 has 18,423 lists, maximum span 510. A rival has a clean prefix of length 7; once paired to a clean span its last gap is uniquely determined. Hash the full residue array and span for all clean lists, and check the rival against the matching entries. The 128 result also excludes every higher power of two by reduction.

## Standalone exact replay

```js
console.log(JSON.stringify((()=>{
const R=(G)=>{const a=[G];while(a.at(-1).length>1){const b=a.at(-1);a.push(b.slice(1).map((x,i)=>Math.abs(x-b[i])));}return a;};
const ok=S=>[3,5,7].every(p=>p>S.length||new Set(S.map(x=>x%p)).size<p);
const add=(G)=>{let C=[0,2];const q=G.length?R(G):[];for(const a of q.slice().reverse()){let u=a.at(-1);C=[...new Set(C.flatMap(x=>[u+x,u-x]).filter(y=>y>=0))];}return C.filter(x=>x>0&&x%2===0).sort((a,b)=>a-b);};
function run(d){
 const banks=Array.from({length:d+1},()=>[]);const f=(G,S)=>{banks[G.length].push([G,S]);if(G.length===d)return;for(const g of add(G)){const t=[...S,S.at(-1)+g];if(ok(t))f([...G,g],t)}};f([],[0]);
 const good=banks[d],B=banks[d-1];const a=Array.from({length:7},(_,i)=>({mod:2**(i+2),min:Infinity,ct:0,w:null}));
 const spans=[...new Set(good.map(x=>x[1].at(-1)))];
 for(const row of a){const q=row.mod,E=new Map();
  for(const [G,S] of good){const L=S.at(-1),z=R([1,...G]),key=JSON.stringify([L,z.map(r=>r.map(x=>x%q))]);let x=E.get(key)??[];x.push(G);E.set(key,x);}
  for(const [G,S] of B)for(const L of spans){
   const g=L-S.at(-1);if(g<=0)continue;const S1=[...S,L];if(!ok(S1))continue;const z=R([1,...G,g]),h=z.at(-1)[0];if(h<=1)continue;
   const key=JSON.stringify([L,z.map(r=>r.map(x=>x%q))]),C=E.get(key);if(!C)continue;
   row.ct+=C.length;if(L<row.min){row.min=L;row.w=[C[0],[...G,g],h];}
  }
 }
 return {d,sizes:banks.map(x=>x.length),max:Math.max(...good.map(x=>x[1].at(-1))),a};}
return [2,4,8].map(run);
})(),null,2));
```

## Three archive transfers

- [Knight-tour weave](https://github.com/eliottcassidy2000/math/commit/9f5abf3a3b675219e5303b478c4c017ce6c26b77): a count on one ring needs simultaneous compatibility with other rings. Here all row residues are matched jointly, not as separate counts.
- [Quadratic Kummer equality seam](https://github.com/eliottcassidy2000/math/commit/5b9d31ee86c4d56fe8e6e1c1d7589cb40c955d6d): an equality pair must pass a separate local condition. Here the operative stronger check is admissibility of the **union**, not just of each offset set.
- [Riemann-sphere Collatz transfer](https://github.com/eliottcassidy2000/math/commit/75688201c54f72d7da4aa352f4cbaa100a823fca): a forward statement can be localized to branches; for this discrete problem pulling back 0 or 2 through individual absolute-difference branches gives a complete finite generator.
