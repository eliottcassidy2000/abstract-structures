# Losing the branch name unlocks all even six-label permutations

The [optimal-bank one-factorization](https://github.com/eliottcassidy2000/math/blob/bd45fb0554e5b5198fb0489ed3719056fb16bef5/research/hoffman-singleton-optimal-bank-six-edge-one-factorization.md) associates five perfect-matching involutions F_i to the five retained branches of a rooted chart. A physical compatibility map from branch i to branch j is F_j F_i. In a *composable* chain the middle names agree, the factors telescope, and every closed chain is identity, as in the [rooted compatibility calculation](https://github.com/eliottcassidy2000/math/blob/460f9edf3b5f6bc28a510af68401b680c936e510/research/hoffman-singleton-optimal-bank-rooted-matching-bijection.md). If the observer erases the branch names and is free to compose the resulting permutations on the same six-label register, the generated group is **A₆**, not a holonomy group of the actual chart. The five individual involutions, if allowed as moves, generate **S₆**. Neither assertion describes the exceptional S₅ action stabilizing the whole factorization.

All K₆ one-factorizations have the same form up to labeling: any two disjoint perfect matchings give an alternating six-cycle. Its complement is two triangles joined by a matching. A third color cannot be that whole matching, since it would leave the two triangles to be split into two matchings; with exactly one joining edge its other edges are forced. Thus the decomposition of this complement is forced, and the five factors can be represented by the standard round-robin model on F₅∪{∞}. Factor F_i swaps i and ∞, and sends j to 2i−j at other j.

The word applying factors 0,1,2,0,3,4 in that order is the 3-cycle (∞ 2 0). The affine label changes on F₅ fix ∞ and permute all five factors, and take (2,0) to any ordered distinct pair of finite labels. Consequently all anchored 3-cycles (∞ a b) are in the even-generated group. These generate A₆ (a 3-cycle avoiding ∞ is a product of two anchored ones). Relative generators are all even, so their group is exactly A₆. Each factor is odd, giving S₆ for factor moves.

The shortest-word distributions are:
- Five factors: 1, 5, 20, 70, 170, 250, 169, 35 by length 0 through 7.
- Twenty directed relative maps: 1, 20, 170, 169 by length 0 through 3.
- Four directed relative maps from one fixed source, treating them as free maps after forgetting types: 1, 4, 16, 48, 102, 140, 49 by length 0 through 6.

The last case still generates A₆, but the read budget changes. This is a controlled example of why the [marked carry/probe atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/be9cafd94e81856dc220e21461af81ab9489f6af/abstract-concepts/norm-invisible-ferrers-switches-and-integral-duals.md) should retain source and destination marks before inferring global compatibility. A large group produced by erasing types does not imply nontrivial geometric monodromy.

```js
console.log((()=>{

const labels=[0,1,2,3,4,5];
const F=Array.from({length:5},(_,i)=>labels.map(j=>j===5?i:j===i?5:(2*i-j+10)%5));
const mul=(a,b)=>b.map(x=>a[x]), key=a=>a.join("");
function group(G){const seen=new Map([[key(labels),0]]),items=[labels];let hist={0:1};
for(let i=0;i<items.length;i++)for(const g of G){let x=mul(g,items[i]),k=key(x);if(!seen.has(k)){let d=seen.get(key(items[i]))+1;seen.set(k,d);hist[d]=(hist[d]??0)+1;items.push(x);}}
return [items.length,hist];}
const rel=F.flatMap((a,i)=>F.filter((_,j)=>j!==i).map(b=>mul(b,a)));
return {F, absolute:group(F), relative:group(rel), anchored:group(F.slice(1).map(x=>mul(x,F[0])))};
})());
```
