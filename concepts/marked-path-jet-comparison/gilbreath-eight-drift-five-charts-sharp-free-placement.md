# Eight drift-five charts: the sharp free-placement span is 1,552

[Previous additive cube](https://github.com/eliottcassidy2000/math/blob/23ab74c2cd3968ef11b6473338fd02d216f16888/research/euler-gilbreath-eight-lift-cube-grid.md) needs span 3,778. Remove the additive-cube condition but keep disjoint nine-site chart intervals, the same drift-five charts, and a common admissible prime translation. The exact minimum is **1,552**. There are six increasing root sets (three reflection pairs) and 50 labelled placements at this minimum. A witness is roots `0, 84, 252, 420, 630, 1050, 1344, 1470`, with IDs `01523467`.

## Proof and scope

Each chart has mandatory offsets C = {0,22,30,52,60,82} and optional offsets 10+30h+2 bit_h(ID) for h=0,1,2. Normalize the first root to zero. The mandatory set occupies one class mod 2, two classes mod 3 and six classes mod 7. Two distinct translates of a set missing exactly one class exhaust the prime, so every root is a multiple of 42. Disjoint intervals of span 82 require index gaps of at least two on this 42-grid. It is enough to search through root index 35 by the displayed witness.

For each partial root set, union its mandatory occupancy masks at each wheel prime. A saturated prime cannot recover. For each completed root set, add chart-specific optional masks one ID at a time, without reuse. All primes through 71 suffice because there are exactly 72 kept positions; any larger prime has an unused class. The exact replay finds no earlier root cutoff. The reflection sends each chart's ID to its reversed complemented bits, since reflecting the internal offsets about 41 sends h to 2−h and b to 1−b.

- Roots `0, 84, 252, 420, 630, 1050, 1344, 1470`: 8 orders.
- Roots `0, 84, 294, 630, 714, 1092, 1344, 1470`: 8 orders.
- Roots `0, 126, 378, 546, 756, 840, 1176, 1470`: 9 orders.
- Roots `0, 126, 378, 756, 840, 1176, 1386, 1470`: 8 orders.
- Roots `0, 126, 420, 840, 1050, 1218, 1386, 1470`: 8 orders.
- Roots `0, 294, 630, 714, 924, 1092, 1344, 1470`: 9 orders.

The witness has 1430161920 safe residue classes modulo 557940830126698960967415390; one translates by 37254492841128572407482757. The span has 705 omitted odd positions, including those inside charts. Fresh distinct guard primes larger than the span force all such positions composite without hitting any retained offset. The shifted linear forms after CRT are admissible, but simultaneous primality still uses Dickson. No observed consecutive-prime run or proof of Gilbreath is claimed.

## Archive connections

- [Zeckendorf and runner debt](https://github.com/eliottcassidy2000/math/blob/6d36bed34eeb98b5067e2b564fe1dd3b51c53ae5/04-computation/lrc_zeckendorf_bridge_s451.py): the no-adjacent-index family in its path independence polynomial is exactly the root-spacing family here, before wheel masks are imposed. Replace formal Fibonacci weights by physical positions; carry information is not needed for the placement theorem.
- [Rule 30 rank via Ferrers supports](https://github.com/eliottcassidy2000/math/blob/6d36bed34eeb98b5067e2b564fe1dd3b51c53ae5/research/rule30-rank-ferrers.md): there adjacency rewrites monomials to independent supports; here it deletes root pairs outright. In either case the bare Fibonacci count omits a second register, center-conditioned evaluations there and prime masks here.
- [Petersen product polytope](https://github.com/eliottcassidy2000/math/blob/6d36bed34eeb98b5067e2b564fe1dd3b51c53ae5/04-computation/experiments/petersen_product_4polytope_20261001.py): its Cartesian-axis product is the structural comparison for the old additive cube. Releasing the axis labels while retaining the number of points separates a product realization from a free placement.
- [Three-shadow mixed-moment completion](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-path-jet-comparison/gilbreath-three-shadow-sharp-mixed-moment-completion.md): the chart IDs and the wheel phase are different data. Reconstructing a board from mixed reads is not a certificate of prime adjacency; the mask and guard steps have to be certified separately.

## Replay

```js
const z = (function(){
const C=[0,22,30,52,60,82],P=[3,7,5,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71], Z=Array.from({length:36},(_,i)=>42*i);
const masks=Z.map(r=>P.map(p=>C.reduce((s,c)=>s|1n<<BigInt((r+c)%p),0n)));
let best=35, ans=[], calls=0,sol=0;
const limits=P.map(p=>(1n<<BigInt(p))-1n), opts=Z.map(r=>Array.from({length:8},(_,k)=>P.map(p=>[0,1,2].reduce((s,h)=>s|1n<<BigInt((r+10+30*h+2*(k>>h&1))%p),0n))));
function label(x,M){const out=[];function rec(i,S,N,o){if(i==8){out.push(o);return}for(let k=0;k<8;k++)if(!(S>>k&1)){const T=N.map((s,j)=>s|opts[x[i]][k][j]);if(T.every((s,j)=>s!==limits[j]))rec(i+1,S|1<<k,T,o+k)}}rec(0,0,M,"");return out}
function go(x,M,L){calls++;if(x.length===8){sol++;const y=label(x,M);if(y.length&&x.at(-1)<=best){if(x.at(-1)<best)ans=[];best=x.at(-1);ans.push([x.map(i=>i*42),y]);}return}
let need=8-x.length;for(let j=0;j<L.length;j++){const r=L[j];if(r+2*(need-1)>best||L.length-j<need)break;const Y=M.map((s,i)=>s|masks[r][i]);let l=L.slice(j+1).filter(t=>t>=r+2&&Y.every((s,i)=>(s|masks[t][i])!==limits[i])); if(l.length>=need-1)go([...x,r],Y,l);}}
go([0],masks[0],Z.map((_,i)=>i).slice(2));return {ans,best,calls,sol};
})();
if (z.best!==35 || z.ans.length!==6 || z.ans.reduce((s,[r,o])=>s+o.length,0)!==50) throw Error(JSON.stringify(z));
console.log(z);
```
