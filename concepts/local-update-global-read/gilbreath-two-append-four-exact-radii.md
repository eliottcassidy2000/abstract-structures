# Four exact radii for the two-append Gilbreath aperture

This extends the [37-fixture census](https://github.com/eliottcassidy2000/math/blob/1cf04981482d3cbec0fd8e44763e0ae1557b4d20/research/heraclitus-gilbreath-prime-skip-exact-two-append-observer.md) to every half-gap driver (a,1,0^m,1). Fix its terminal label q. If h>=1 and z=|h−a|, an append at q+2h is safe (apex 1) exactly when z<=3. After it the driver is (h,z,c^(m+1),|c−1|) with c=|z−1| and repetition indicated by the exponent. This follows directly along the moving diagonal: the first folds give z and c, the m old zeros keep c, and the last even fold gives |c−1|.

The next append at q+2h+2g is safe exactly when

    max(1,h−R) <= g <= h+R,
    R = m+2, 3, m+4, 2m+7 for z = 0,1,2,3, respectively.

To prove it, reverse from the allowed last even half-heights [0,1]. The nonnegative preimage of [0,B] under x→|x−b| is [max(0,b−B),b+B]. For z=0 or 2, the final driver is 0 and each repeated driver is 1, giving [0,m+2]. For z=1 the final driver is 1 and each repeated driver is 0, giving [0,2]. For z=3 the final driver is 1 and each repeated driver is 2, giving [0,2m+4]. In each case the bound is at least z, so reversing across z grows its radius by z and then reversing across h gives the stated interval.

This proves that two aperture levels recover the exact (a,m) when all odd labels are allowed. The largest safe h is a+3. After that particular append z=3, and the largest safe g is h+2m+7. One level does not see m at all. If the labels must be prime, intersect the same intervals with primality. There need not be an available prime that measures the interval endpoint. In the delayed 173 and 193 fixtures the common first append is h=9. Their differing hidden amplitudes give z=3 versus 2 and z=1 versus 2, respectively. The on-rail z=1 is the one case with a radius independent of m.

This complements [binary plateau compression](https://github.com/eliottcassidy2000/math/blob/db522cbb7a91289f59cefb7aae070ee56f68a332/research/gilbreath-plateau-compression-across-appended-columns.md): a bounded binary observer and an unbounded input aperture retain different information. See also [exact versus noisy traces](../exact-vs-noisy-traces/archive-notes.md), [marked deck completion](../marked-row-deck-completion/archive-notes.md) and [prime gap admissibility](../prime-gap-admissibility/archive-notes.md). The observer theorem concerns skipped-prime and odd-integer continuations, not the leading wall.

Independent finite replay:
```js
const F=(h,D)=>D.reduce((x,b)=>Math.abs(x-b),h);
for(let a=1;a<=30;a++)for(let m=0;m<=20;m++){
 const D=[a,1,...Array(m).fill(0),1];
 for(let h=Math.max(1,a-3);h<=a+3;h++){
  const E=[h];for(const b of D)E.push(Math.abs(E.at(-1)-b));
  const R=[m+2,3,m+4,2*m+7][Math.abs(h-a)];
  for(let g=1;g<=h+R+5;g++)
   if((F(g,E)<=1)!==(Math.abs(g-h)<=R))throw Error([a,m,h,g]);
 }
}
```
