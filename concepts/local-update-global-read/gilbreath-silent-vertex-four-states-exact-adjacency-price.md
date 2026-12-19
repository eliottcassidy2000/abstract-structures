# Gilbreath cap ten: exact adjacency price at the silent vertex

**Proved:** local sieve and optimal finite CRT covers. **Conditional on Dickson:** exact consecutive-prime realizations. This is not a proof of Gilbreath.

Start with the [46-gap cap-ten frontier](https://github.com/eliottcassidy2000/math/blob/9e29d8072660511c16786f7b3f3d72d8f59e4ff2/research/nemenyi-gilbreath-cap-ten-frontier-four-admissible-words.md). The two non-reflected tapes share 46 offsets and substitute 78 for 82. Their integer difference arrays agree from row 3. Let C be the common core. The possible target sets are C plus neither site, 78 only, 82 only, or both. Exact realization means all target points are prime and every other offset in [0,292] is composite.

For each choice the wheel through 23 forces the *same single* starting residue at each prime. After imposing these residues the unselected offsets that still need covering are 58,142,150,162,190,288, together with whichever of 78,82 were not chosen. CRT permits choosing one avoiding residue at each further prime, and that residue must avoid every selected offset. The smallest number of additional distinct primes, and a dual measure, the smallest possible largest extra prime, are:

| Chosen | Fewest additional primes | Least possible largest extra prime (any number of primes) |
|---|---:|---:|
| neither | 7 | 59 |
| 78 only | 6 | 53 |
| 82 only | 6 | 59 |
| both | 5 | 53 |

All four count optima can be achieved with largest extra prime 73, and none can be attained below 73. The only allowable multiple-hole covers anywhere beyond 23 are the pair {142,288} at 73 and, for 78-only, {82,288} at 103. This gives a direct count lower bound too: each option has at most one disjoint saving. All primes larger than 292 can cover just one distinct offset, and can be replaced in any certificate by distinct fresh primes above 292. Such prime choices always avoid the selected offsets. The code below computes the exact frontier for smaller primes; none of the removed large primes can improve the counts.

```js
const Q=[0,10,12,16,18,28,30,36,40,42,46,52,60,66,72,78,88,96,100,106,112,120,130,138,148,156,166,168,178,186,196,198,208,210,220,228,238,240,250,252,256,262,270,276,280,282,292];
const prime=p=>{for(let d=2;d*d<=p;d++)if(p%d===0)return false;return p>1};
const P=Array.from({length:293},(_,i)=>i).filter(prime);
const core=Q.filter(x=>x!==78);
for (const selected of [[],[78],[82],[78,82]]) {
  const A=core.concat(selected);
  const R=p=>Array.from({length:p},(_,r)=>r).filter(r=>A.every(a=>(r+a)%p));
  if(!P.filter(p=>p<=23).every(p=>R(p).length===1)) throw Error("small phase");
  const L=Array.from({length:293},(_,i)=>i).filter(x=>!A.includes(x) &&
    P.filter(p=>p<=23).every(p=>R(p).some(r=>(r+x)%p)));
  let dp=new Map([[0,[]]]);
  let frontier=[];
  for(const p of P.filter(p=>p>23)){
    let next=new Map(dp);
    for(const r of R(p)){
      const b=L.reduce((m,x,i)=>m|((+(0===(x+r)%p))<<i),0);
      if(!b)continue;
      for(const [m,s] of dp)if(!next.get(m|b)||next.get(m|b).length>s.length+1)
        next.set(m|b,[...s,[p,r]]);
    }
    dp=next;
    const hit=dp.get((1<<L.length)-1);
    if(hit&&(!frontier.length||frontier.at(-1)[1].length>hit.length))frontier.push([p,hit]);
  }
  console.log(selected,L,frontier);
}
```

For example, the 78-only optimal cover takes starting residues 11 at 31, 35 at 37, 15 at 41, 10 at 43, 36 at 47, and 4 at 73. Deleting the first prescription gives the both-site cover. The union C+{78,82} misses a residue at every prime through 47 (direct check); above 47, its 48 points cannot exhaust a prime. Thus any of the four CRT progressions gives an admissible collection of affine forms: primes dividing its modulus are already avoided by the selected offsets, and multiplication by the modulus permutes residues at every other prime. Dickson's conjecture in its [linear-form version](https://arxiv.org/abs/1405.2593) would realize every choice infinitely often. The both choice inserts an extra genuine gap and neither misses a 16-wide pocket; only the two single choices give the original 46-gap tapes. “Five primes” and related figures refer to designated residue constraints, not to the number of distinct prime divisors of a particular start's skipped integers.

## Atlas bridges

- [Unit-rhombus diagonals](https://github.com/eliottcassidy2000/math/blob/18298e9a0ab807f39e13537faeb50744d059c792/05-knowledge/results/unit_rhombus_interfaces_20261011c.md): the geometric choice forbids the both-on state (squares of diagonals sum to four). The two prime slots instead pass the explicit joint CRT test, so transferring that geometric prohibition would lose a state.
- [Lonely Runner's product-Fubini leg](https://github.com/eliottcassidy2000/math/blob/e4bcf96619f77200ef0803f186ea7072de59d0c1/07-reflections/lrc_r5_one_leg_integrand_fubini_by_20260816.md): independent endpoint factors are lawful on a product carrier, not a substitute for shared ancestry. Likewise a shared prime must choose just one starting residue; the DP must not union two different residue choices for that prime.
- [Odd-cycle Burnside support](https://github.com/eliottcassidy2000/math/blob/d76cbb5789ea223d2b6ac61e33da4916562fe8bf/02-court/active/CASE-burnside-formula-bug.md): first verify whether a reflection fixes the whole marked object before compressing the census. Here a reflection sends {78,82} to {214,210}, not to itself; reflection transports the four-state cover problem to a second representative, rather than identifying the two slots in this one.
