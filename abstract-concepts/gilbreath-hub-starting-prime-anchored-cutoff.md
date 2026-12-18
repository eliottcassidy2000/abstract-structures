# The dilated hub has a different clock at its own starting prime

The [mandatory-offset clock](https://github.com/eliottcassidy2000/math/blob/97d9112c5e8921cc5d35df01e1e93cdf74ef31e0/research/gilbreath-cap291-hub-five-blocks-exact-next-prime-clock.md) lets a testing prime choose its start phase freely. In an actual prime run starting at the prime p, the p-test instead has an exceptional marked zero at the first endpoint, and its starting phase is fixed.

**Exact one-prime bound.** Put M=10010 and use the 144 mandatory offsets O in divided units [0,M]. For prime p>M and a=p⁻¹ mod M, put k_o=a o mod M for 0<o<M and k_M=M. The maximum number of full returns surviving just this anchored test (allowing only the initial value p to be divisible by p) is
```
J(p)= min_(o∈O, o>0) (k_o p−o)/M.
```
Consequently any actual dilated run starting at p has at most J(p) returns. At every p≡7757 mod 10010 the formula simplifies to (669p−4253)/10010, and uniformly J(p)≤669p/10010. The constant 669/10010 is sharp for the single-prime model; it compares with 932/10010 when the test can choose its own starting phase. Across unit classes the first coefficient ranges from 1 to 669, with 26 classes at 1 and just one at 669. A run cannot even make one complete return when starting at a prime ≤13, because the advance 60060 is divisible by that prime.

Indeed a dilation divisible by p makes all later endpoints composite, so work with a unit dilation. At return j, a marked endpoint is divisible by p iff Mj+o≡0 mod p. For every o>0 the first nonnegative solution is exactly (k_o p−o)/M; the next zero for o=0 after the exempt initial one is j=p, never earlier than the solution from o=M. Each return interval of divided offsets is shorter than p. Before the first mandatory hit there is at most one optional forbidden site in a return, and some choice avoids it. Thus the bound is attained *modulo p alone*. For a fixed a, ranking by k_o is valid for p>M because changes in the offsets have magnitude at most M. Inverse class a=7673 uniquely attains the largest first coefficient; it corresponds to p≡7757 and first offset 4253.

**Actual prime consequence independent of the one-prime bound.** The [unconditional maximum-length proof](./gilbreath-hub-compulsory-grouped-rarity-and-maximal-run.md) trims O(m/log m) returns and gives d≥exp((κ−o(1))m), κ=29.33976973604… . Apply [Baker–Harman–Pintz](https://doi.org/10.1112/plms/83.3.532) to the *first original gap*, giving d≤O(p^0.525). Thus the logarithmic ceiling can use the starting prime itself, m≤(0.525/κ+o(1)) log p, with no upper bound on where the run ends. In particular for sufficiently long runs the original start eventually exceeds 180m+1, and there is no need to trim when asserting the exact divisibility F_m|d by the full compulsory product. This is not a guarantee of occurrence at these scales.

**Replay.** Generate `blocks` from the pinned mandatory clock source, then:
```js
let T=[[]];for(const B of blocks)T=T.flatMap(w=>B.map(v=>[...w,...v]));
T=T.map(w=>new Set(w.map(x=>x/6)));
const O=[...T[0]].filter(o=>o>0&&T.every(w=>w.has(o))),M=10010;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const V=[];
for(let a=1;a<M;a++)if(gcd(a,M)===1){
 let x=O.map(o=>[o===M?M:a*o%M,o]).sort((a,b)=>a[0]-b[0])[0];
 V.push([a,...x]);
}
if(V.length!==2880||Math.max(...V.map(x=>x[1]))!==669||
 V.filter(x=>x[1]===669).map(x=>x.join()).join()!=="7673,669,4253"||
 V.filter(x=>x[1]===1).length!==26||7673*7757%M!==1)throw Error("anchor");
```
The sharp coefficient belongs to the anchored residue test. The logarithmic bound belongs to the actual dilated hub shape. Neither applies to a general prime-gap tape or resolves Gilbreath.
