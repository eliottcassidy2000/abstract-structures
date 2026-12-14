# Two non-safe ports bring fixed-row Erdős–Straus coverage above 84 percent

The [five named denominators](https://github.com/eliottcassidy2000/math/commit/9d7d5c06c6536e7920c8d1c42fc442c971d6532b) certify 77.0058748% of primes p≡1 mod 840 through their unconditional residue screens. Add the ordinary (non-safe) primes 19 and 31 as fixed first denominators (p+q)/4. This increases the certified relative density to **145602497/173270592 ≈ 84.03186%**. This is only the density of the explicit CRT union; other primes may have successful rows as well.

| Port | Forced factor | Primitive root | Guaranteed new port residues |
|---:|---:|---:|---|
| 19 | 5 | 2 | 14,15,18 |
| 31 | 2 | 3 | 15,23,27,29,30 |

## Do not discard a step that preserves the divisor mask

For N=(p+q)/4, write D for its divisor residues. The [full row criterion](https://github.com/eliottcassidy2000/math/commit/62b35081e18eff412c97e48c5a7acefedf9cd466) is that D/D hits -1,-p, or -p^-1. In primitive-root coordinates the symmetric quotient mask starts at zero and updates by adding {0,±a} for each factor copy of log a. Track its current mask and the accumulated product log P=log(4)+sum a. A stabilizing copy can leave the mask unchanged but move P, hence move a side target. Keeping (mask,P) makes the automaton exact without the safe-prime assumption and without any factorization of individual inputs. Omitted log-zero copies affect neither register. A mask containing the antipode can be discarded because every subsequent state remains successful. At the end any odd P guarantees a mixed box, since the forced seeds are squares; the recorded table excludes every possible failing completion at the listed P values.

For the CRT union multiply the five-port failure fraction by (15/18)(25/30) and subtract from one. All seven port moduli are coprime to 840 and to one another; the prime number theorem for fixed progressions gives exactly this asymptotic density for the certified residue union. No claim is made that the complement is empty.

```js
function scan(q,g,seed){
 const n=q-1,r=n/2,F=(1<<n)-1,v=[1];for(let i=1;i<n;i++)v.push(v[i-1]*g%q);
 if(new Set(v).size!==n)throw Error("generator");
 const L=new Map(v.map((u,i)=>[u,i])),rot=(x,k)=>((x<<k)|(x>>>(n-k)))&F;
 const step=(x,k)=>x|rot(x,k)|rot(x,n-k);
 const E=seed.reduce((d,a)=>step(d,L.get(a)),1),P=(L.get(4)+seed.reduce((s,a)=>s+L.get(a),0))%n;
 const seen=new Set(),queue=[[E,P]],bad=new Set();
 for(let j=0;j<queue.length;j++){const [d,p]=queue[j];if(d&(1<<r))continue;
 const tag=d*n+p;if(seen.has(tag))continue;seen.add(tag);
 if((p&1)&&!(d&(1<<((p+r)%n))))bad.add(v[p]);
 for(let a=1;a<n;a++)queue.push([step(d,a),(p+a)%n]);
 }return [seen.size,v.filter((_,i)=>i%2).filter(x=>!bad.has(x)).sort((a,b)=>a-b)];}

if(JSON.stringify(scan(19,2,[5]))!=="[64,[14,15,18]]")throw Error("19");
if(JSON.stringify(scan(31,3,[2]))!=="[374,[15,23,27,29,30]]")throw Error("31");
```
