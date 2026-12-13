# The four-corner guard belongs to a 60-element dual antichain

**Scope.** This classifies certificates obtained by combining rows of the parity equation, not necessarily every integer-cap certificate. Start with the [literal-1 guard theorem](https://github.com/eliottcassidy2000/math/commit/2d8d79ad2ac85263c5cd5349bdd485e89d21cc35): a hot 45-site cone pinned at site 9 must satisfy the ten equations of Delta^35 p=0. The original fixed zeros 0,2,5,6,7,8 and literal pin 9 are given for free.

Write A for that ten-by-45 binary matrix and b=A p_ref. When the additional protected parity set is S, a necessary condition for a hot lift is that the columns at **unprotected** sites represent b. By finite-dimensional duality this condition fails exactly if there is a row combination y with y·b=1 and whose support in yA, after dropping the seven known sites, is a subset of S. Therefore every certificate from the parity condition is represented by a minimal support of this restricted dual odd coset. It also makes weighted guard choice exact: with nonnegative pin costs, minimize the sum of costs over the antichain; there is no need to optimize supersets.

**Exact census for the named tape.** The 512 odd row combinations give 60 inclusion-minimal supports, with counts by additional pins:

    pins       2   3   4   5   6   7
    supports   1   5   4  18  24   8

The unique pair is {37,41}. The alternate triples are {4,32,36}, {1,33,37}, {4,36,40}, {12,40,44}, and {12,32,44}. Each still blocks the apex if all unpinned sites other than the seven given values may take any cap-three magnitude. For example, if site 41 cannot be measured, all five triples avoid it. The minimum is then three in this dual family, and also in the original released-suffix model because the [five integer witnesses](https://github.com/eliottcassidy2000/math/commit/2d8d79ad2ac85263c5cd5349bdd485e89d21cc35) exclude every other pair. If neither 37 nor 41 can be measured, four of the triples remain. This identifies physical fallback pins rather than hiding them in an oracle call.

```js
const p="010110000100010001000100110011111000100110010";
const n=p.length,h=35,K=new Set([0,2,5,6,7,8,9]),F=new Set();
for(let mask=1;mask<1<<(n-h);mask++){
  let row=0n;
  for(let i=0;i<n-h;i++)if(mask>>i&1)
    for(let j=0;j<=h;j++)if((j&h)===j)row^=1n<<BigInt(i+j);
  let b=0,w=0n;
  for(let i=0;i<n;i++)if(row>>BigInt(i)&1n){b^=+p[i];if(!K.has(i))w|=1n<<BigInt(i);}
  if(b)F.add(w);
}
const min=[...F].filter(w=>![...F].some(v=>w!==v&&(w&v)===v));
const hist=Array(8).fill(0);
for(const w of min)hist[w.toString(2).replaceAll("0","").length]++;
if(F.size!==512||hist.join()!=="0,0,1,5,4,18,24,8")throw Error(hist);
```

This is an exact parity obstruction for a single cone. In particular it does not establish the parity or literal-height guards at arbitrary depths in the prime sequence.
