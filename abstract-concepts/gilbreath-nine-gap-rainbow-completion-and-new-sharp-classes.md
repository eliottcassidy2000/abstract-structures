# Gilbreath nine-gap wheel: rainbow pairing with a prime-matching finish

At shift 15 the ten marked half-offsets are 0,15,32,54,77,92,125,140,155,170. An odd start is required, and a prime with chosen half-offset residue r divides all unmarked offsets x having x≡r. It may not divide any marked endpoint. The [sharp cap-109 source](https://github.com/eliottcassidy2000/math/blob/53ca0cd1391ee58ac6487dc68dc09a1871841d2f/research/gilbreath-shift-fifteen-nine-gap-sharp-109-fractional-89.md) excludes 107 and gives one witness.

Freeze all residue choices through 83. If U is the uncovered set and Q the remaining primes, each legal residue intersects U in at most two points. Join x and y by an edge of color p if |x−y|=p∈Q and x mod p avoids the endpoint residues. For every x∈U, record which p can cover x alone in the assigned coverage (the residue may physically divide another point too).

**Exact completion test.** Choose a matching of at least max(0, |U|−|Q|) legal pair edges of distinct colors. Then test whether the unpaired vertices can be matched injectively to unused colors from which they are not forbidden. For necessity, assign every covered point to one of its chosen primes. Their nonempty assigned groups are singles or pairs, and cost one prime each. For sufficiency, realize the assigned groups by their residue classes and extend unused colors arbitrarily among legal residues (all primes here have a legal residue). A sufficient budget is not the same as a count of CRT completions, since one choice can cover a point redundantly. For the count below we enumerate the actual residue choices.

In this specific wheel, of the 161 unmarked half-offsets, 113 forbid none of the primes 89,97,101,103,107,109, and 48 forbid just one. On any leftover subset in the singleton graph all vertices therefore miss at most one unused color. If there are strictly more colors than vertices, Hall holds automatically. If the counts are equal and positive, Hall fails exactly when all vertices forbid the same remaining color. This follows because a subset can have fewer neighbors than its size only when it is the entire balanced side and its neighborhood omits a color.

## The three frozen prefixes

All three have exactly the minimum required number of legal pairs, and all those pairs are disjoint. Thus each listed pair is forced. What remains is at most a two-by-two singleton matching. This is an exact census **over these three fixed prefixes**, not a claim about all cap-109 covers.

- Prefix 1: 10 points remain. Pair colors 89, 97, 101, 107. Exactly 2 extensions. CRT starts `180444671054195567915228830621119777839308189` and `80206504830072435444826675173419697824832919`.
- Prefix 2: 11 points remain. Pair colors 89, 97, 101, 103, 109. Exactly 1 extensions. CRT starts `20340123654558979846650894076738519887565453`.
- Prefix 3: 10 points remain. Pair colors 89, 97, 101, 103. Exactly 2 extensions. CRT starts `111997613799998311847839283966516111006411179` and `12724429213776792441006990903968853504497989`.

The common modulus is `279734996817854936178276161872067809674997230`. Relative to the three source witnesses, prefixes 1 and 3 each give one new progression, by swapping the two surviving singleton colors (103↔109 and 107↔109, respectively). The new starts are `80206504830072435444826675173419697824832919` and `111997613799998311847839283966516111006411179`. This enlarges the exact search menu for ten consecutive primes. It proves neither ten prime endpoints nor Gilbreath.

Source prefixes: [first cap bracket](https://github.com/eliottcassidy2000/math/blob/dad8e01b10abe865db350a5140a1d438d9b91613/research/gilbreath-shift-fifteen-nine-gap-crt-cap-bracket.md), [independent cap-109 class](https://github.com/eliottcassidy2000/math/blob/f808a60c4d4bc3c51b057b7a5bf6691a2244c6e5/research/weil-gilbreath-shift-fifteen-integral-cover-cap-at-least-103.md), and the sharp cap source above.

## Replay (JavaScript)

```js
const W=[[3,1],[5,3],[7,3],[11,6],[13,5],[17,5],[19,4],[23,12],[29,2],[31,7],[37,21],[41,29],[43,36],[47,26],[53,20],[59,27],[61,41],[67,47],[71,4],[73,11],[79,65],[83,51],[89,30],[97,62],[101,9],[103,14],[107,74],[109,71]], Z=[1,3,3,9,5,13,12,6,2,10,28,33,28,37,14,51,56,28,34,26,11,21,27,62,36,35,39,2], Q=[1,1,3,6,9,8,6,22,2,22,30,16,33,18,47,16,46,23,46,62,20,12,78,5,27,29,69,14];
const result=(()=>{
const E=[0,15,32,54,77,92,125,140,155,170], P=W.map(t=>t[0]),X=Array.from({length:169},(_,i)=>i+1).filter(x=>!E.includes(x));
function one(r){
 const U=X.filter(x=>!P.slice(0,22).some((p,i)=>x%p===r[i])), G=P.slice(22).map(p=>[p,[...new Set(U.filter(x=>!E.some(e=>e%p===x%p)).map(x=>x%p))].map(q=>[q,U.filter(x=>x%p===q).reduce((m,x)=>m|1<<U.indexOf(x),0)])]);let out=[];
 function loop(d,hit,R){if(d===G.length){if(hit===(1<<U.length)-1)out.push(R);return;}for(const [q,b] of G[d][1])loop(d+1,hit|b,[...R,q]);}
 loop(0,0,[]);
 const pairs=G.flatMap(([p,a])=>a.map(([r,m])=>[p,r,U.filter((x,j)=>m>>j&1)]).filter(z=>z[2].length>=2));
 return {U,pairs,out,prefix:r.slice(0,22)};
}
function crt(r){let N=1n,M=2n;P.map((p,j)=>{p=BigInt(p);let s=BigInt(2*r[j]);while((N+s)%p)N+=M;M*=p});return [String(N),String(M)];}
return [Z,Q,W.map(x=>x[1])].map(r=>{let a=one(r);return {...a,crt:a.out.map(y=>crt(a.prefix.concat(y)))}});
})();
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
if(!eq(result.map(z=>z.out.length),[2,1,2]) || !eq(result.map(z=>z.crt),[[["180444671054195567915228830621119777839308189","279734996817854936178276161872067809674997230"],["80206504830072435444826675173419697824832919","279734996817854936178276161872067809674997230"]],[["20340123654558979846650894076738519887565453","279734996817854936178276161872067809674997230"]],[["111997613799998311847839283966516111006411179","279734996817854936178276161872067809674997230"],["12724429213776792441006990903968853504497989","279734996817854936178276161872067809674997230"]]]))throw Error("census");
const E=[0,15,32,54,77,92,125,140,155,170],P=W.map(z=>z[0]),hist=[0,0];
for(let x=1;x<170;x++)if(!E.includes(x)){
  const k=P.slice(22).filter(p=>E.some(e=>e%p===x%p)).length;
  if(k>1)throw Error("forbidden colors"); hist[k]++;
}
if(!eq(hist,[113,48]))throw Error("Hall chart");
```
