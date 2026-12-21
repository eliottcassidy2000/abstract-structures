# Exactly seven guard primes on each three-pin crown shore

For the [six guarded strips from the three surviving whole-shore pins](https://github.com/eliottcassidy2000/math/blob/a55525b31ceae481d2c918b7a0b9c01718735315/research/riemann-gilbreath-three-pin-complete-local-and-guarded-shores.md), the minimum number of added guard primes is **seven on each strip**. Subject to using only seven, the minimum largest prime ranges from 109 to 4111. The minimum ceiling without a count constraint remains 47–59 as in the earlier work. Thus minimizing the largest trial prime and minimizing guard count are genuinely different objectives on actual pinned tapes.

| Pin mask | Translated shore (zero-based) | Minimum count | Sharp ceiling at minimum count | A realizing menu |
|---:|---:|---:|---:|:---|
| 146 | 0 | 7 | 137 | 13, 29, 53, 71, 73, 97, 137 |
| 146 | 2 | 7 | 109 | 13, 29, 53, 59, 71, 73, 109 |
| 292 | 0 | 7 | 4111 | 13, 23, 53, 97, 179, 229, 4111 |
| 292 | 1 | 7 | 193 | 13, 19, 37, 41, 83, 179, 193 |
| 448 | 0 | 7 | 179 | 13, 23, 47, 59, 83, 149, 179 |
| 448 | 1 | 7 | 163 | 23, 31, 37, 43, 71, 149, 163 |

**All-prime lower bound.** A guard prime that covers three holes must divide the gcd of the two differences of those holes. Enumerating the 455 triples of named holes on each strip gives gcds at most 2310. There are at most two primes capable of covering a triple (while avoiding the retained 33 sites), and no prime covers a quadruple. Therefore any six primes can cover at most 3+3+2+2+2+2=14 of the 15 holes. This is genuinely an all-prime lower bound, not an enumeration cutoff. The ordered triple-capable prime lists for the six strips are [13], [13,197], [13], [13], [13,29], [13,43].

**Exact count constrained ceiling.** Process primes in increasing order, keeping a minimum guard count for each union of covered holes. For any fixed prime, each residue class gives a mask of covered holes, discarded if the same residue appears among the required sites. It can be used only once, because the translation has a single residue at that prime. The first complete mask of cost seven gives the claimed ceiling. Tracked residue classes are residues of hole positions, so use their negatives for the translation. Choose any safe residue at the unassigned primes up to 33 as needed for admissibility; they are not guards unless used to cover holes. The resulting progressions give unconditional compositeness of skipped locations for sufficiently large positive translation, **not** primality of the 33 retained forms. The actual additive crown remains conditional here.

## Replay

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
function full(G,limits){
const mod=(x,p)=>(x%p+p)%p,gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return Math.abs(a)};
const pc=x=>x.toString(2).replace(/0/g,"").length;
const factors=n=>{const t=[];for(let i=2;i*i<=n;i+=(i===2?1:2))if(n%i===0){t.push(i);while(n%i===0)n/=i;}if(n>1)t.push(n);return t};
return G.map(([m,h,R,H],g)=>{
 const A=p=>{const forbid=new Set(R.map(x=>mod(x,p))), s=new Map();for(let i=0;i<H.length;i++){let v=mod(H[i],p);if(!forbid.has(v))s.set(v,(s.get(v)??0)|1<<i)}return s;};
 const P=new Set();for(let i=0;i<15;i++)for(let j=0;j<i;j++)for(let k=0;k<j;k++)for(const p of factors(gcd(H[i]-H[j],H[j]-H[k])))if(p>=13)P.add(p);
 const multi=[...P].sort((a,b)=>a-b).map(p=>[p,Math.max(0,...[...A(p).values()].map(pc))]).filter(([,n])=>n>=3);
 let d=new Uint8Array(32768).fill(16);d[0]=0;let first;
 const prime=x=>{for(let i=2;i*i<=x;i++)if(x%i===0)return false;return true};
 for(let p=13;p<=limits[g];p+=2)if(prime(p)){
  const masks=[...new Set(A(p).values())],next=d.slice();for(let i=0;i<32768;i++)if(d[i]<7)for(const v of masks)next[i|v]=Math.min(next[i|v],d[i]+1);
  d=next;if(d[32767]===7){first=p;break}
 }
 return [m,h,multi,first];
});}
const output=full(geometry(),[137,109,4111,193,179,163]);
const exact=[[146,0,[[13,3]]],[146,2,[[13,3],[197,3]]],[292,0,[[13,3]]],[292,1,[[13,3]]],[448,0,[[13,3],[29,3]]],[448,1,[[13,3],[43,3]]]];
const cert=[[[13,4,8720],[29,24,2056],[53,5,4100],[71,10,257],[73,11,66],[97,38,16416],[137,7,1152]],[[13,4,8720],[29,24,2056],[53,1,4100],[59,32,16512],[71,10,257],[73,11,66],[109,42,1056]],[[13,0,16898],[23,6,4100],[53,15,8224],[97,62,129],[179,86,80],[229,106,1032],[4111,2706,2304]],[[13,0,16898],[19,14,8224],[37,24,257],[41,34,4104],[83,52,1028],[179,86,80],[193,37,2176]],[[13,0,16432],[23,0,516],[47,24,4160],[59,2,258],[83,60,2176],[149,50,8193],[179,43,1032]],[[23,0,516],[31,23,1152],[37,11,72],[43,7,16642],[71,59,2080],[149,50,8193],[163,97,4112]]];
if(JSON.stringify(output.map(q=>q.slice(0,3)))!==JSON.stringify(exact))throw Error("all-prime triple/quadruple census");
for(let g=0;g<6;g++){
 let [, ,R,H]=geometry()[g], union=0;
 if(cert[g].length!==7 || new Set(cert[g].map(x=>x[0])).size!==7)throw Error("menu");
 for(const [p,u,b] of cert[g]){
  if(R.some(x=>x%p===u) || b!==H.reduce((s,x,i)=>s|(x%p===u?1<<i:0),0))throw Error("residue");
  union|=b;
 }
 if(union!==32767||output[g][3]!==Math.max(...cert[g].map(x=>x[0])))throw Error("ceiling");
}
```

## Archive links

- [May: summand graphs and metagraph recursions](https://github.com/eliottcassidy2000/math/blob/56a798ab2cb7554c69136df5747b15352bfdfc48/07-reflections/metagraph-summand-recursive.md)
- [July: signed-box interference and relation-lattice coherence](https://github.com/eliottcassidy2000/math/blob/9a7e4e701edeacf437de073c0ad14426b536527e/01-canon/theorems/THM-675-signed-box-run-interference-and-the-composed-dichotomy.md)
- [October: graph capacity for Ramsey neighbourhood lifts](https://github.com/eliottcassidy2000/math/blob/4eb3c4555da77ec3ebd4d1c4cd3250e13dda9b1d/05-knowledge/results/ramsey_neighbourhood_lifts_20261030/GRAPH_CAPACITY.md)
