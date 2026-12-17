# Adaptive erasures attain both coefficient and read minima on the mod-12 projective board

There are 24 projective rays over Z/12. A physical gate is the Boolean function on these rays given by a primitive annihilation test aP+bQ=0 modulo a divisor d>1 of 12; equivalent tests are one gate. Its height is the least max(|a|,|b|) over its primitive representatives. Flagged erasures consume their gate; a read gate cannot be reused.

| Erasures allowed | Least coefficient height (any read budget) | Least reads at that height (also unrestricted optimum) |
| --- | ---: | ---: |
| 0 | 1 | 6 |
| 1 | 2 | 7 |
| 2 | 3 | 8 |
| 3 | 6 | 9 |
| 4 | impossible | impossible |

The new point is **joint attainment**, rather than two separate minima. Compare the [height-distance profile and fixed-bank certificates](https://github.com/eliottcassidy2000/abstract-structures/blob/b676580b078da5b59cc9459237c17e38e0f1a086/research/project03-projective-height-distance-frontier-mod12.md) and the [unrestricted adaptive read frontier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b528e0fa43fae61831d50b75c32bb88262c113cd/sources/project03-mod12-projective-adaptive-no-reread-erasure-budgets.md).

**Lower bounds.** For heights 1 through 6, the full banks have minimum pair distance 1,2,3,3,3,4 respectively. Concrete blockers: at height 1, rays [1:8] and [1:2] have just one separator; at height 2, [1:9] and [1:3] have just two; at height 5, [1:6] and [1:0] have just three. Erasing their separators defeats any strategy at any length. For the read count, erase the first e queries, then apply the clean lower bound of six. To see the clean bound, use the CRT product of a three-panel binary tree and four singleton mod-3 directions. Maintain a rectangle, with full surviving panels until only one panel remains. For each nonconstant query, one coordinate can answer no by dropping at most one whole panel, one final binary leaf, or one mod-3 direction. This consumes at most one of the three necessary exclusions on either side. Constant queries do not help. Hence six truthful queries are needed on that branch even with all gates available.

**Upper bounds and a compiler.** Keep a candidate bitmask S and a set X of erased gates. A truthful gate need not be recorded: it is constant on all descendants and cannot be used again as a split. For any unused splitting gate g, recursively require both truthful restrictions S∩g and S\g to pass, and, if erasures remain, require the branch with unchanged S and X enlarged by g. Skipping constant gates does not discard a useful strategy: read them virtually with their known answer, never spending an erasure or a query. Reject too few remaining reads by imagining the adversary spends all remaining erasures immediately. Each recursion reduces k, the remaining read count. Saving the first winning gate makes the replay a strategy compiler, with two truthful child certificates and (when relevant) an erased child. The same first query, Q=0 mod 3, works at all four optima. An index fixed point could name this compiler recursively, but the decreasing budget, not self-reference, proves termination.

```js
function win(H,e,K){
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a), P=new Map(), m=12;
for(let x=0;x<m;x++)for(let y=0;y<m;y++)if(gcd(gcd(x,y),m)===1){ const a=Math.min(...[1,5,7,11].map(c=>m*(c*x%m)+c*y%m));P.set(a,[Math.floor(a/m),a%m]);}
const R=[...P.values()], M=new Set();
for(const d of [2,3,4,6,12])for(let a=-H;a<=H;a++)for(let b=-H;b<=H;b++)if(gcd(gcd(a,b),d)===1)M.add(R.reduce((m,[x,y],i)=>(x*a+y*b)%d===0?m|(1<<i):m,0));
const A=[...M],B=A.map((a,i)=>1n<<BigInt(i)); const memo=new Map();let calls=0;
const pop=a=>{let n=0;while(a){++n;a&=a-1}return n};
function f(S,X,e,k){if(!(S&S-1))return true;if(k<=e||pop(S)>2**(k-e))return false;
const id=(X<<32n)|BigInt(S*256+16*e+k);
if(memo.has(id))return memo.get(id);calls++;
const L=[];
for(let i=0;i<A.length;i++){if(X&B[i])continue;const a=S&A[i],b=S^a;if(a&&b)L.push([i,a,b,Math.max(pop(a),pop(b))]);}
L.sort((x,y)=>x[3]-y[3]);
for(const [i,a,b,z] of L)if(z<=2**(k-1-e)&&f(a,X,e,k-1)&&f(b,X,e,k-1)&&(!e||f(S,X|B[i],e-1,k-1))){memo.set(id,true);return true}
memo.set(id,false);return false}
const yes=f((1<<24)-1,0n,e,K);return yes
}
for(const [H,e] of [[1,0],[2,1],[3,2],[6,3]])
 if(!win(H,e,6+e)) throw Error("missed frontier point "+[H,e]);
```

## Three archive transfers

- [Rule 30 de Bruijn resets](https://github.com/eliottcassidy2000/math/blob/7c3f57b6122e36780b9c27986fcacb132ccd58e0/01-canon/theorems/THM-4204-rule30-debruijn-reset-and-dyadic-prefix-saturation.md): the unpointed product can forget the named temporal center; here storing only the candidate count similarly drops the actual question masks. Keep named candidates and erased queries, not state size alone.
- [March Cayley–Dickson tournament experiment](https://github.com/eliottcassidy2000/math/blob/7c3f57b6122e36780b9c27986fcacb132ccd58e0/04-computation/quaternion_octonion_tournament.py): simultaneous binary doubling is a counting analogy, not a product law. On this board the CRT product is literal, but the coefficient cost of a product gate is not the maximum of the local costs. The height-5 sister pair already detects this.
- [March merged metagraph formula pursuit](https://github.com/eliottcassidy2000/math/blob/7c3f57b6122e36780b9c27986fcacb132ccd58e0/04-computation/formula_pursuit_s238b.py): its converse quotient separates self-converse and non-self-converse edge types. In this read problem quotient masks only when they agree on all 24 rays: projecting to the two CRT marginals separately can forget which mixed singleton was erased.

This is a finite projective recovery theorem under flagged erasures, not a theorem about the specific Lean angle, a silent lie, or construction of an absolute shtuka.
