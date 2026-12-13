# The rough part of a Sierpiński cover: a weighted size obstruction

None of the [five remaining PrimeGrid multipliers](https://www.primegrid.com/forum_thread.php?id=13913) below 78,557 is eliminated here. This extends [Ramanujan’s rough-order progression budget](https://github.com/eliottcassidy2000/math/commit/25aa76bc88e56b3de2c524abf52682bffd230006) using the [one-million-smooth witnesses for all five](https://github.com/eliottcassidy2000/abstract-structures/blob/08116d29f2f4b42749113c7ddb4b4300d6fa8e88/number-theory/sierpinski-78557-smooth-period-obstruction.md). It is a restriction on a hypothetical finite cover, not an advancement of the prime search itself.

**Any such cover for each candidate must use more than 340,000 distinct primes greater than 250,000,000 whose doubling orders have a prime factor above one million.** This constrains the number and size simultaneously; a much larger single-prime floor is already known for some candidates by different methods.

## Weighted sieve

Let B=10^6. In a hypothetical finite cover, take the LCM of the B-smooth parts of all prime orders. On the progression through the certified uncovered-by-smooth-orders exponent, entirely smooth orders never hit. A remaining prime p hits at most 1/r_p of the progression, with r_p the full >B part of ord_p(2). Thus
```
sum_{rough covering primes p} 1/r_p ≥ 1.
```
For p≤X=250,000,000<B², at most one prime ell>B divides p−1, and it has multiplicity one. Any rough covering prime in this range therefore has r_p=ell and p=a·ell+1 with a even. It is safe to count every such prime, regardless of whether its order actually contains ell. Also, if p≡1 or 7 mod 8, 2 is a quadratic residue and a necessary condition for p to divide any term is that −k is a quadratic residue modulo p. For odd k, quadratic reciprocity gives the exact test
```
(-k/p) = (p/k) · (-1)^(((k+1)/2)((p-1)/2)),
```
where (p/k) is the Jacobi symbol. No candidate-specific screen is needed when p≡3 or 5 mod 8.

We round 10^12/ell upward and add, so the sum divided by 10^12 is a rigorous upper bound, not an estimate or an assumption that the hits are independent. Beyond X every rough prime contributes at most 1/1,000,003. The resulting certificates are:

| k | Potential rough primes ≤ X | Upper weight, in units of 10^-12 | Forced rough primes > X |
|---:|---:|---:|---:|
| 21181 | 2551978 | 659540074777 | 340461 |
| 22699 | 2552508 | 659485643856 | 340516 |
| 24737 | 2553178 | 659886812518 | 340115 |
| 55459 | 2551009 | 659366599034 | 340635 |
| 67607 | 2551503 | 659467075117 | 340534 |

Even without the quadratic filter, the upper weight for all five is 0.869778537295, already strictly less than one.

## Separate signed constraints add to the rough count

The [factor-certified signed samples](https://github.com/eliottcassidy2000/math/blob/2ee8db5170d084cfca1331b311eed027f2cc505d/research/littlewood_sierpinski_signed_cover_period_obstructions_20261213.md) force disjoint primes on the following rows. Each listed row here permits only B-smooth orders, so they add to the **whole** rough count of at least 1,000,003, not only to the count above X. These are lower bounds from this combination; stronger candidate-specific size bounds can be known.

| k | Smooth-only signed rows | Combined lower bound |
|---:|:---|---:|
| 21181 | -52, -4, 12, 20, 28, 32, 44 | 1000010 |
| 22699 | -26, -2, 10, 22, 28, 30, 38, 39, 46 | 1000012 |
| 24737 | -41, -17, 7, 15, 31, 41 | 1000009 |
| 55459 | -26, -14, 10, 18, 22, 40, 45, 46 | 1000011 |
| 67607 | -29, -21, -13, -9, 3, 11, 27, 41, 46 | 1000012 |

For 24,737, the period rows −41,−17,7,31 have all available orders B-smooth, and their possible LCMs have minimum 14,763,197,520. The new rough factor cannot coincide with any support prime in those choices. Thus [Hardy's joint period method](https://github.com/eliottcassidy2000/math/commit/bd1a6d4e4acf99a843b6d831ffb142f7b95e6c1b) improves the lower bound on its hypothetical common period to **14763241809592560**. This does not require an extra gcd beyond the one-million test at n=991; all the old support primes are at most 2063.

## Exact weighted replay (JavaScript)

```js
const X=250000000,B=1000000,C=1e12,ks=[21181,22699,24737,55459,67607];
const bit=new Uint8Array((X>>>4)+1);bit[0]=1;
function mark(t){const u=t>>>1;bit[u>>>3]|=1<<(u&7);}
function prime(t){const u=t>>>1;return !(bit[u>>>3]>>(u&7)&1);}
for(let p=3;p*p<=X;p+=2)if(prime(p))for(let j=p*p;j<=X;j+=2*p)mark(j);
function jacobi(a,b){
 let s=1;
 while(a){
  while(a%2===0){a/=2;if(b%8===3||b%8===5)s=-s;}
  if(a%4===3&&b%4===3)s=-s;
  [a,b]=[b%a,a];
 }
 return b===1?s:0;
}
const tables=ks.map(k=>Int8Array.from({length:k},(_,p)=>jacobi(p,k)));
const sum=ks.map(()=>0),count=ks.map(()=>0);
let total=0;
for(let a=2;a*B+1<=X;a+=2)
 for(let ell=B+1,p=a*ell+1;p<=X;ell+=2,p+=2*a)
  if(prime(ell)&&prime(p)){
   const weight=Math.floor((C+ell-1)/ell);total+=weight;
   for(let i=0;i<ks.length;i++){
    const sq2=p%8===1||p%8===7;
    const sign=ks[i]%4===1&&p%4===3?-1:1;
    if(sq2&&sign*tables[i][p%ks[i]]!==1)continue;
    sum[i]+=weight;count[i]++;
   }
  }
if(total!==869778537295)throw Error("unfiltered mismatch");
const forced=sum.map(x=>Number(((BigInt(C)-BigInt(x))*1000003n+BigInt(C)-1n)/BigInt(C)));
if(forced.join()!=="340461,340516,340115,340635,340534")throw Error("filtered mismatch");
console.log({sum,count,forced});
```

The signed-row smoothness can be reproduced with Littlewood’s certified data: for each row j, retain every prime factor l of p−1 for p in that row with l dividing order(p). Keep the row only if all retained l are ≤B. The independently checked full prime factorizations and pairwise disjointness of the selected rows are inherited from that replay.
