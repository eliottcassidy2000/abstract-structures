# The sharp cap-144 induced guard word needs 39–44 extra CRT primes

For the [unique twelve-site half-slot chart](https://github.com/eliottcassidy2000/math/blob/7af64fbd9bf428986b114003e618931b2ef7fbb2/research/gilbreath-induced-twelve-cycle-sharp-gap-cap-144.md), conditioned on the three forced wheel holes, the additional composite-preblocking cost is at least **39** and at most **44**. This improves the concurrent [37–45 bracket](https://github.com/eliottcassidy2000/math/blob/9fa6678dca68a547f7b6105638fdf5a0e31bc006/research/hardy-gilbreath-twelve-site-cap144-guard-cost-37-45.md). It is a CRT cost, not a prime occurrence.

The forced offset classes are 1 mod 3, 4 mod 5 and 2 mod 7. They leave 145 off-target sites. For each further guard prime choose at most one class, missing all twelve marked sites. Classes at primes above 109 cover at most two of the 145 (directly check primes through 341; larger ones cover at most one). At primes 11 through 109, maximize covered union size minus twice the number of chosen guards. The exact optimum is 68. Consequently every plan with k further guards covers at most 68+2k sites, and k≥39. Reversal has the same budget by reversing all residue classes. A separate one-unit price through 109 yields optimum 93: if later guards are restricted to fresh singleton guards, the exact extra cost is 145−93=52.

For the lower-bound replay, a partial state is a covered union. A class newly covering at most its price can be omitted: it does not increase the objective, and omitting it can only improve future marginal gains. For pruning, sum the largest positive current marginal gain minus price at each remaining prime independently. These are upper bounds because coverage is increasing. The 44-prime certificate consists of 33 concrete multipoint guards and 11 distinct singleton primes greater than 341. Use congruences on the prime start x of the form x≡−2r mod p; take x bigger than all chosen guards to ensure divisibility means compositeness. Whether all twelve marked values can simultaneously be prime is separate.

```js
function solve(U,banks,L,price){
 const bites=new Uint8Array(65536);for(let i=1;i<bites.length;i++)bites[i]=bites[i>>>1]+(i&1);
 const count=(x)=>bites[x&65535]+bites[x>>>16];
 const B=banks.filter(([p])=>p<=L).map(([p,sets])=>[p,sets.map(S=>{let A=new Int32Array(5);for(const x of S){let i=U.indexOf(x);A[i>>>5]|=1<<(i&31);}return [S[0]%p,A,S.length]}).sort((x,y)=>y[2]-x[2])]);
 let best=0,plan=[],nodes=0,trace=[],covered=new Int32Array(5);
 const delta=(T)=>count(T[0]&~covered[0])+count(T[1]&~covered[1])+count(T[2]&~covered[2])+count(T[3]&~covered[3])+count(T[4]&~covered[4]);
 function dfs(i,score){nodes++;
  if(score>best){best=score;plan=trace.slice();}
  let hi=score;for(let j=i;j<B.length;j++){let m=price;for(const [r,T,len] of B[j][1]){if(len<=m)break;m=Math.max(m,delta(T));}hi+=m-price;}
  if(hi<=best)return;
  const [p,V]=B[i];
  for(const [r,T] of V){const d=delta(T);if(d<=price)continue;const old=covered;covered=covered.map((x,k)=>x|T[k]);trace.push([p,r,d]);dfs(i+1,score+d-price);trace.pop();covered=old;}
  dfs(i+1,score);
 }
 dfs(0,0);return {L,best,plan,nodes,cost:U.length-best};
}
const H=[0,12,18,36,90,162,227,257,305,323,335,341];
const prime=p=>p>=2&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(d=>p%d);
const P=Array.from({length:339},(_,i)=>i+3).filter(prime);
const F=[[3,1],[5,4],[7,2]];
const U=Array.from({length:342},(_,i)=>i).filter(x=>!H.includes(x)&&F.every(([p,r])=>x%p!==r));
const B=P.filter(p=>p>7).map(p=>[p,Array.from({length:p},(_,i)=>i).filter(r=>H.every(x=>x%p!==r)).map(r=>U.filter(x=>x%p===r)).filter(T=>T.length>=2)]).filter(([p,V])=>V.length);
const A=[[13,7],[17,15],[19,7],[23,11],[29,10],[31,29],[37,21],[41,5],[43,14],[47,31],[53,48],[61,47],[67,8],[71,42],[73,6],[79,41],[83,63],[89,53],[97,27],[11,6],[59,3],[101,100],[103,38],[107,81],[109,56],[127,4],[139,19],[149,96],[151,71],[157,35],[167,123],[193,92],[211,77]];
const R=[110,147,161,167,173,183,200,203,252,263,327];
const check=(v)=>{if(!v)throw Error("certificate")};
check(U.length===145&&B.filter(([p])=>p>109).every(([p,V])=>V.every(T=>T.length<=2)));
check(solve(U,B,109,2).best===68&&solve(U,B,109,1).best===93);
check(A.length+R.length===44&&new Set(A.map(x=>x[0])).size===A.length&&A.every(([p,r])=>p>7&&prime(p)&&H.every(x=>x%p!==r)));
check(U.filter(x=>A.every(([p,r])=>x%p!==r)).join(",")===R.join(","));
```

Archive mechanisms: the [Ferrers route](https://github.com/eliottcassidy2000/math/blob/fb6a21adc76eb761afe498c24cb8305a01435e44/05-knowledge/results/squaresum_ferrers_routed_zeckendorf_fork_20261209.md) separates phase from the one live carry (here: early-guard overlap versus a later multiplicity ceiling); the [knight-torus edge replay](https://github.com/eliottcassidy2000/math/blob/fb6a21adc76eb761afe498c24cb8305a01435e44/04-computation/experiments/chessboard_weave_20261006_knight_torusblock.c) repeatedly updates the live coverage rather than rescanning every completed witness; the [Rule 30 finite address replay](https://github.com/eliottcassidy2000/math/blob/fb6a21adc76eb761afe498c24cb8305a01435e44/05-knowledge/results/rule30_mazur_cusp_clocks_20261209/replay.js) distinguishes visible images from the state needed for a subsequent operation (here: equal covered counts need not give equal future marginal gains).
