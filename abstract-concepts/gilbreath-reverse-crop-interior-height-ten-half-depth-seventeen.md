# Reverse Gilbreath crops: a single interior odd flag needs height ten from half-depth seventeen

In the [isolated visible flag problem](https://github.com/eliottcassidy2000/math/blob/01f5bdef6091ba58cc126102246fe0c5d4dd7f66/research/gilbreath-isolated-visible-flag-interior-local-barriers.md), exactly one comparison before half-depth h can be an odd downward drop, at time h−1 and address 2≤j≤h−1. The drop does not have to be literally one. The seed is a nonnegative integer tape and its height is its maximum value.

**Uniform lower bounds:** height ≥7 for all h≥12, ≥8 for h≥13, ≥9 for h≥16, and ≥10 for h≥17. This is a finite crop certificate, not a proof that the required height grows without bound. It strengthens [the previous height-six crop](https://github.com/eliottcassidy2000/math/blob/4fee2d1f38186a3b61f361c69ae5a5251bfcb2e7/research/gilbreath-interior-single-flag-height-six-at-half-depth-nine.md).

## Reverse the last few rows

Crop five entries at time h−1, starting at j−2, and trace back d−1 rows. The crop has d+4 seed entries at time h−d. At the five-entry row exactly edge 2 may be an odd downward drop; edges 0,1,3 must not be. At each earlier crop row all downward odd drops are forbidden, and every crop value lies between zero and the original seed height B. Thus to exclude height B at all h≥d it suffices to rule out such a backward path.

A row y at an earlier stage can map to a known row x without any visible flags if, once y_0 is chosen, each increment y_(i+1)−y_i is +x_i or −x_i, with the latter allowed only for positive even x_i. All choices stay in [0,B]. This reversible local rule avoids enumerating the huge space of forward seeds. A failed memo state consists of the remaining depth and the entire current row; no other data is used in a predecessor search.

| B (ruled out) | d | admissible final rows tested | backward calls, including memo hits |
|---:|---:|---:|---:|
|6|12|2037|13694|
|7|13|4212|36108|
|8|16|7233|678102|
|9|17|12708|1541391|

These empty cases have the first empty depths for the **five-cell crop** at those heights: a valid crop exists at depths 11, 12, 15 and 16, respectively. Witnesses in the same order:
```
[5,1,1,6,0,0,0,0,0,0,0,4,4,6,0]
[0,5,6,7,1,1,1,1,1,1,1,1,5,1,7,7]
[7,1,1,8,0,0,0,2,8,8,0,0,0,8,8,8,0,2,4]
[0,7,8,9,1,1,1,1,1,1,1,1,1,1,1,1,7,3,9,1]
```
Check any witness by applying adjacent absolute differences through its last five-entry row. A crop witness does not assert a full 2h+1 seed at that height. The first empty depths suggest testing the rule d(B)=2B−(B mod 2), but the extension to further heights is unproved.

```js
function solve(B,d) {
  const fail=Array.from({length:d},()=>new Set()), z=Array(5);
  let roots=0,calls=0,witness=null;
  function back(row,left) {
    calls++;
    if(!left){witness=row.slice();return true;}
    const key=String.fromCharCode(...row);
    if(fail[left].has(key))return false;
    const previous=Array(row.length+1);
    function extend(i,v) {
      previous[i]=v;
      if(i===row.length)return back(previous,left-1);
      const x=row[i];
      return (v+x<=B && extend(i+1,v+x))
          || (x>0 && x%2===0 && v>=x && extend(i+1,v-x));
    }
    for(let v=0;v<=B;v++)if(extend(0,v))return true;
    fail[left].add(key);return false;
  }
  function final(i) {
    if(i===5){roots++;return back(z,d-1);}
    for(let v=0;v<=B;v++){
      const q=i?z[i-1]-v:0, odd=q>0&&q%2===1;
      if(i===3?!odd:odd)continue;
      z[i]=v;if(final(i+1))return true;
    }
    return false;
  }
  final(0);return {roots,calls,witness};
}
for(const [B,d] of [[6,12],[7,13],[8,16],[9,17]]) {
  if(solve(B,d).witness || !solve(B,d-1).witness) throw Error([B,d]);
}
```

## Separate actual-prime check

In a sieve through 120,000,000 (6,841,647 odd primes), no consecutive-prime half-gap window had a lone last-early flag at an interior address with literal unit drop for (modulus, half-depth)=(2,8),(2,9),(4,5),(8,4). This extends the prior 12-million check at three of these parameters and separately checks half-depth nine. It is only a finite search for a particular witness class, not a prime-half-gap theorem or a bound for the anchored Gilbreath wall.
