# Gap-moment aliases must omit prime ranks in both directions

For two distinct increasing rows of equal width and common endpoints, matching indexed gap moments 0 through m forces at least **m+1 exclusive entries in each row**. For prime rows, each row therefore skips at least m+1 primes selected by the other, independently of the potentially much larger set skipped by both.

Proof. Let d_i=y_i-x_i. Endpoint pins and discrete summation by parts turn the gap moment conditions into annihilation of every positional polynomial of degree at most m-1 by d. If the nonzero signs of d changed fewer than m times, put one real root between each two consecutive opposite-sign nonzero stretches. Choose the sign of the product so that every nonzero d_i times the polynomial value has the same strict sign. Their sum cannot be zero. Thus there are at least m+1 alternating sign runs. At the earlier of x_i,y_i, the difference D(t) of cumulative row counts has the sign of d_i. These earlier positions increase with i. Starting and ending at zero, the walk D must visit alternating positive and negative values at least m+1 times. Each full excursion spends at least one exclusive mark from each row, proving the bound.

At equality the excursions are exactly m+1 alternating excursions of height one in absolute value: each opens and closes on one exclusive mark and has only common marks in between. Inside each excursion, the corresponding different coordinates are adjacent in the **merged row**, not necessarily adjacent among the actual primes. This distinguishes exclusive omissions from common omissions. More generally if there are s exclusive marks per row then every excursion has height at most s-m: reserve one mark of each type for each of the other at least m excursions.

## New exact minimum for six moments at width ten

With 2,3 fixed at the beginning, a common final prime, all indexed moments 0 through 6, equal comparison signs/ties and parities, and apices {1,3}, the least final prime is **811**, and the pair there is unique up to exchange. It improves the public [1931 witness](https://github.com/eliottcassidy2000/math/blob/268e974fdd0971947dc36abf78f141703b3ced14/research/weil-gilbreath-width-ten-saturates-six-gap-moments.md) and [1811 witness](https://github.com/eliottcassidy2000/math/blob/02c432b6966522b85cd2492f0512ae756a925ec5/research/littlewood-gilbreath-width-ten-prime-2-moments-four-through-six.md).

    2,3,41,59,227,311,547,599,659,811 -> 3
    2,3,43,47,257,271,577,587,661,811 -> 1

The seven common moments (zero-based gap indices) are 809,4042,23406,149230,1016982,7258462,53486166. Both rows omit 131 primes through 811, of which 124 are common omissions.

Completeness: the [positional moment kernel](https://github.com/eliottcassidy2000/math/blob/126130d51ffe390f6622bdefa1ee5fa948845104/research/gilbreath-first-width-all-order-moment-pascal-parity-barrier.md) here has only one generator, with top difference e(1,-6,15,-20,15,-6,1) on the seven movable entries. Orient the pair to make e>0. Parity requires e even, and e divisible by 4 would keep the apex fixed modulo 4 on the common sign sheet. The omission theorem forces the seven prime-pair intervals to be disjoint and ordered: the two rows have just seven movable positions, so equality holds in the exclusive-mark budget. Their total length is 64e. Enumerate the two primes in each interval at its prescribed distance, dropping a partial pair of rows at the first comparison-sign mismatch. This sign prune is exact because each earlier comparison persists in all extensions.

Replay (JavaScript; starting upper bound is the previously certified 1811):
```js
let P=[],prime=new Set();
for(let n=2;n<=1811;n++)if(P.every(q=>q*q>n||n%q)){P.push(n);prime.add(n);}
let best=1811,hit=[],calls=0,trials=0,ds=[1,6,15,20,15,6,1];
function push(l,r,x,y){
  let a=[x],b=[y];
  for(let i=0;i<l.length;i++){
    let u=a[i]-l[i],v=b[i]-r[i];
    if(Math.sign(u)!==Math.sign(v))return null;
    a.push(Math.abs(u));b.push(Math.abs(v));
  }
  return [a,b];
}
for(let e=2;e*64<best;e+=4){
  const lists=ds.map(k=>P.filter(x=>x>3&&prime.has(x+e*k)));
  const rem=ds.map((_,i)=>ds.slice(i).reduce((a,b)=>a+b,0)*e);
  function rec(i,at,l,r,A,B){
    calls++;
    if(i===7){
      for(let p of P){
        if(p<=at)continue;
        if(p>best)break;
        let z=push(l,r,p,p);
        if(z&&Math.min(z[0].at(-1),z[1].at(-1))===1&&
          Math.max(z[0].at(-1),z[1].at(-1))===3){
          if(p<best){best=p;hit=[];}
          hit.push([e,[...A,p],[...B,p],z[0].at(-1)]);
        }
      }
      return;
    }
    for(let q of lists[i]){
      if(q<=at)continue;
      // Remaining interval lengths and at least one odd-prime gap
      // of size >=2 after each remaining interval, including to terminal.
      if(q+rem[i]+2*(7-i)>best)break;
      let s=q+ds[i]*e,x=i%2?s:q,y=i%2?q:s;
      trials++;
      let u=push(l,r,x,y);
      if(u)rec(i+1,s,...u,[...A,x],[...B,y]);
    }
  }
  rec(0,3,[3,1],[3,1],[2,3],[2,3]);
}
console.log({best,hit,calls,trials}); // 811, one hit, 615530, 3330531
```

Archive cues: [April perpendicular staircase line families](https://github.com/eliottcassidy2000/math/blob/536eea2ac430b1e9766359d1f20490a98d98c0e6/07-reflections/perpendicular-line-families.md) distinguish two projections, like positional moments and prime rank. [July metallic alternation](https://github.com/eliottcassidy2000/math/blob/327e1001a954067f9c52650c571858b9af686937/01-canon/theorems/THM-3010-ballot-column-newton-ratios-and-metallic-alternation.md) separates a sign-change condition from an amplitude condition: the walk proof needs both. [November target-first overlap inversion](https://github.com/eliottcassidy2000/math/blob/33d57b2e8d3b1975b995c64def9b132fbb1058a6/05-knowledge/results/session336_overlap_inverse_and_intercyclic_20261114/README.md) suggests recovering the disjoint intervals before searching actual values. This is a rank obstruction to moment aliases, not a proof of Gilbreath on consecutive primes.
