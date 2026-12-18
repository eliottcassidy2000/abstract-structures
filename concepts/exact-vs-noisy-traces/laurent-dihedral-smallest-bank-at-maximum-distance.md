# The smallest maximum-distance Laurent read bank

Keep the [marked Laurent dihedral fault model](https://github.com/eliottcassidy2000/math/blob/c62065a1001b632838a8a32192e76362fac65558/research/laurent-dihedral-fault-tolerant-marked-endpoint-banks.md), with exponent d≥2, all reflection phases available, and distinct rotations allowed only when nonidentity and nonprimitive (their shifts s have gcd(s,d)>1). Let p be the least prime divisor of d and q the second least **distinct** prime divisor, if any. Put L=d/p and let φ be Euler's totient.

The maximum distance and the **smallest bank attaining it** are exactly

    M = 2d−2L−φ(d),
    K = M+L+B,
    B = max(0, (2p−1)L/q − L) if q exists, and 0 otherwise.

Every optimal bank has all d reflections, all allowed rotations with p∤s, and, if B>0, exactly B shifts with p|s and q∤s. Every choice of these B shifts works. No third prime can increase the size. Thus the bank corrects every joint fault budget 2t+e<M, while a lower-distance bank cannot handle the full region.

## Proof

For any prime divisor r and residue a mod r, let the bad reads be the rotations with r|s together with the reflections of phase a mod r. The distance is the minimum, over (r,a), of the number of reads **outside** this bad set. In the entire legal bank the number outside is 2d−2d/r−φ(d), independent of a. Its minimum is attained at p, giving M.

For each a mod p, every read outside that bad set is forced: there are exactly M of them in the legal universe. The union over a forces all reflections and all legal rotations with p∤s. Their bank has size M+L. The optional pool is just the p-divisible nonzero rotations, of size L−1.

At any other prime r, the forced bank has (2d−L)/r bad reads for each a: d/r reflections and d/r−L/r rotations. Its shortfall from distance M is thus B_r=(2p−1)L/r−L. Negative shortfalls need no repair. Adding an optional rotation helps for r if and only if r∤s. If q exists and B=B_q>0, no fewer than B can work, and a bank adding exactly B must choose every optional shift to avoid q. There are L−L/q such choices in the pool, enough because q>p.

Now take any B optional shifts that are multiples of p but not multiples of q. For r>q the whole optional pool contains at most L/r−1 bad shifts. If B_r>0, then

    B−B_r = (2p−1)L(r−q)/(qr) ≥ L/r,

since B>0 implies 2p−1>q. This slack covers all the bad shifts at r. If B_r≤0 the initially forced bank already pays the r budget. The choices therefore reach M. If no positive shortfall exists, the forced bank suffices without optional shifts. This proves optimality and classifies all the minimizers.

Examples: d=12 has M=8 and K=14, agreeing with the original full table. At d=35, M=32 and K=41: the 39 forced reads need two more rotations, which can be any two nonzero multiples of 5 not divisible by 7. Of all the allowed moves, 45 were available.

## Three archive checks

- [March Burnside exponent factorization](https://github.com/eliottcassidy2000/math/blob/472c8c3500e22d270cdd5326232406c0987f4a78/07-reflections/burnside-exponent-factorization.md): its invariant decomposition distinguishes cut data from cycle nullity. Here split the mandatory union of reflection complements from the optional rotation register; a fixed-line count alone does not capture that union.
- [July toothpick curvature erasure guardrail](https://github.com/eliottcassidy2000/math/blob/0b8f0df8fe2f0acbf4a645d830be051e8b8bd821/01-canon/theorems/THM-1239-two-blocker-curvature-erasure-guardrail.md): a blocker affects many coordinates at once. The comparable exact test here is the largest entire reflection residue bucket, not the number of reflection phases counted without their addresses.
- [November two-port seam gadgets](https://github.com/eliottcassidy2000/math/blob/4b0b0c740be0d958e92ea294a367481d6dafac02/01-canon/theorems/THM-4879-two-port-transitive-seam-gadgets-closed-transfer-matrices-with-a-three-power-entry-and-the-seam-parity-r-equals-s-mod-2.md): parity is one component of a transfer, not the whole transfer. Here p determines the full distance, but q can raise the minimum budget even though it does not change that distance.

## Integer cross-check

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
for(let d=2;d<=256;d++){
  const shifts=Array.from({length:d-1},(_,i)=>i+1);
  const ps=shifts.concat(d).filter(r=>r>1&&d%r===0&&!shifts.some(t=>t>1&&t<r&&r%t===0));
  const [p,q]=ps,L=d/p,phi=shifts.filter(s=>gcd(d,s)===1).length;
  const M=2*d-2*L-phi, B=q?Math.max(0,(2*p-1)*L/q-L):0;
  const allowed=shifts.filter(s=>gcd(d,s)>1);
  const a=allowed.filter(s=>s%p!==0), b=B?allowed.filter(s=>s%p===0&&s%q!==0).slice(0,B):[];
  const full=rs=>Math.min(...ps.map(r=>d+rs.length-rs.filter(s=>s%r===0).length-d/r));
  if(full(allowed)!==M||full(a.concat(b))!==M||d+a.length+b.length!==M+L+B)throw Error(d);
}
```
