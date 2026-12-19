# A persistent 5/6 CRT defect in the Chan–Pak return clocks

The [ternary/seven-adic calculation](https://github.com/eliottcassidy2000/math/blob/53c542ea921bc846cfa7a4325acd06f1dab54f77/research/chan-pak-uniform-return-joint-3-7-valuation-independence.md) gives exact independence. The genuine shorter [tribonacci projective clocks](https://github.com/eliottcassidy2000/abstract-structures/blob/c28c1e41cf510081f6b7492ae8bc220d3e5de4cb/abstract-concepts/chan-pak-tribonacci-missing-factor-three-and-coset-clock.md) show the opposite at 31 and 67, at **every** pair of precisions k,l≥2. Of the 31 bad classes at 31^k and the 60 at 67^l, exactly **50** pairs are compatible, rather than the 60 predicted by independence. A class is bad when at least one of the three normalized II/IP/PP return counts vanishes.

## Why the deficit persists

The state periods modulo 31 and 67 are 331 and 1519=49·31. For the prime-power calculation use periods A_k=331·31^(k−1), B_l=1519·67^(l−1). They are valid by binomial lifting, and their gcd is exactly 31 for k,l≥2. Thus compatibility is precisely equality of phase residues modulo 31, no coprime approximation.

At p=31 the only singular candidate among these states is PP at index t=273 (with the seeds at index zero); its read divided by 31 is 22 modulo 31, so it already fails mod 31². At p=67 the singular candidates are II at 787, IP at 313 and PP at 1358; the respective normalized reads are 2,3,54, all nonzero modulo 67. Every remaining root is simple. Each such root lifts uniquely at every further digit, preserving the shared residue modulo 31. The mod-p² masks never have two labels at one phase and this remains true at higher precision. Thus the full nonempty/nonempty table at every pair of precisions is exactly:

| 31 clock \ 67 clock | II | IP | PP |
|---|---:|---:|---:|
| II | 5 | 7 | 4 |
| IP | 10 | 7 | 9 |
| PP | 3 | 2 | 3 |

There are (12,13,6) root classes at 31^k and (20,20,20) at 67^l. Each compatible pair gives one phase modulo N=lcm(A_k,B_l). The actual intersection has density 50/N; the product of the marginal bad densities is 31·60/(A_k B_l)=60/N. At k=l=2 exactly 33,565,280 of 33,686,863 phases avoid all six divisibility events.

This is a joint congruence law for an explicit Chan–Pak family, not an estimate for prime return counts or a proof of the conjecture.

## Replay

```js
const starts=[[81281,95481,190337],[82467,97335,193995],[83673,99225,197721]];
const step=(v,q)=>[v[1],v[2],(v[0]+v[1]+v[2])%q];
function audit(p,T) {
  const q=p*p;
  const bins=Array.from({length:31},()=>[0,0,0]);
  const singular=[];
  for(let i=0;i<3;i++) {
    let x=starts[i].map(n=>n%q),y=x;
    for(let t=0;t<T;t++) y=step(y,q);
    for(let t=0;t<p*T;t++) {
      if(t<T && x[0]%p===0 && y[0]===x[0]) singular.push([i,t,x[0]/p]);
      if(x[0]===0) bins[t%31][i]++;
      x=step(x,q); y=step(y,q);
    }
  }
  return [bins,singular];
}
const [A,sa]=audit(31,331),[B,sb]=audit(67,1519);
const C=[0,1,2].map(i=>[0,1,2].map(j=>A.reduce((s,a,r)=>s+a[i]*B[r][j],0)));
if(JSON.stringify(C)!=="[[5,7,4],[10,7,9],[3,2,3]]") throw Error("CRT");
if(JSON.stringify(sa)!=="[[2,273,22]]" ||
   JSON.stringify(sb)!=="[[0,787,2],[1,313,3],[2,1358,54]]") throw Error("singular");
```
