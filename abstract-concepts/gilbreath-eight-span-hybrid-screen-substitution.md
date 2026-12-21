# Substituting for missing wheel primes in the eight-gap startup

The [independent clause replay](https://github.com/eliottcassidy2000/math/blob/57253051a30a70d303a7e0cef7328dcac13e3191/research/fermat-gilbreath-eight-span-one-wheel-six-absolute-guards.md) agrees with [Hardy's one-wheel result](https://github.com/eliottcassidy2000/math/blob/02c555c1bc7db73897b79989392996d67bcdac0b/research/hardy-gilbreath-eight-span-one-wheel-six-absolute.md). A further exact question is what to do when a given whole-wheel prime is unavailable. Here the old prefix, eight-gap span cap, and all eight bottom tests are fixed. A wheel prime acts at all eight ranks; an absolute guard excludes just the stated composite value at any rank.

| Whole-wheel constraints | Best prime pair | Additional absolute guards | All optimal exclusions |
|---|---|---:|---|
| None | 3,5 | 1 | 49 |
| No wheel at 5 | 3,7 | 2 | 25 plus either 55 or 65 |
| No wheel at 3 | 5,7 | 8 | 9,27,33,39,51,57,111 plus either 81 or 87 |
| Neither 5 nor 7 available, 3 allowed | 3,11 | 4 | 25,35,49 plus one of 65,91,95 |

Each displayed wheel pair is unique at its cost under the indicated constraint. Cap and endpoint equality give the same result because the independent literal enumerations have identical inclusion-minimal composite supports. Above the listed minima, ties can reappear.

## Why the change of guard type matters

The carrier is the family of unsafe endpoint sets. Each tape contributes the set of all its composite values. A whole-wheel prime deletes every clause containing a multiple of that prime. An absolute guard then hits one or more surviving clauses. Initially discard containing clauses: whether a global guard kills them or an absolute guard hits them, any surviving subset already enforces the necessary constraint. For example {3,7} leaves exactly {25} and {55,65}; this certificate does not use any rank at all. At {3,11} the remaining clauses are {25}, {35}, {49}, and {65,91,95}. With no wheel at 3 any two primes other than the pair {5,7} eliminate at most five of the 11 singleton clauses (most eliminate fewer); the full residual calculation gives the displayed uniqueness and prices their remaining clauses. This is an exact finite obstruction to substitution, not a prime-run theorem.

## Exact enumeration

Obtain H from the linked replay: H is the 11 singleton clauses plus the 224 minimal supports from either endpoint convention. Effective primes are odd prime divisors of H's vertices. A prime outside that list deletes no minimal clause and cannot improve an optimum; its effect is equivalent to omitting it. The pair results and highlighted runner-ups, computed with the recurrence below, begin:
```
[[3,5,1],[3,7,2],[3,11,4],[3,13,5],[3,17,5],[3,23,5],[3,19,6],[3,29,6],[3,31,6],[3,37,6],[3,41,6],[3,43,6],[3,47,6],[3,53,6],[3,59,6],[3,61,6],[3,67,6],[3,73,6],[3,83,6],[5,7,8],[5,11,11],[5,13,11],[5,17,13],[5,31,14],[5,19,15],[5,23,15],[5,29,15]]
```
Exact solver taking H and the sorted effective prime list P:
```js
const out=[];
for (let i=0;i<P.length;i++) for(let j=i+1;j<P.length;j++){
 const h=H.filter(e=>e.every(x=>x%P[i]&&x%P[j])), memo=new Map;
 function f(a){if(!a.length)return 0;const k=a.join(";");if(memo.has(k))return memo.get(k);
   const n=Math.min(...a[0].map(x=>1+f(a.filter(e=>!e.includes(x)))));memo.set(k,n);return n;}
 out.push([P[i],P[j],f(h)]);
}
return out.sort((a,b)=>a[2]-b[2]||a[0]-b[0]||a[1]-b[1]);
```
The calculation applies only to the 45 startup prefixes, not to unknown global renewal.
