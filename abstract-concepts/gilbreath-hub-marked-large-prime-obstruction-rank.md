# Marked large-prime phases have sharp obstruction rank three at the cap-291 hub

Start with the [mandatory-offset clock](../concepts/fixed-fiber-ledger/gilbreath-hub-mandatory-offset-clock.md) and its [five-block generation and span](https://github.com/eliottcassidy2000/math/blob/97d9112c5e8921cc5d35df01e1e93cdf74ef31e0/research/gilbreath-cap291-hub-five-blocks-exact-next-prime-clock.md). The [unmarked joint-prime census](https://github.com/eliottcassidy2000/math/blob/13e0fe85a352c9b949aa7d82cd4e281a6651bc6b/research/gilbreath-hub-global-joint-prime-banks-depth123.md) lets each prime choose its own start. Here the phases are fixed and we ask whether any common physical word survives.

For m returns, restrict to primes p>10010m. All endpoints divided by 6 are integers in [0,10010m]. At each fixed phase a prime kills at most one distinct endpoint, and it kills exactly the choices that contain that endpoint. Each optional endpoint belongs to a single choice block; all endpoints at joints are mandatory. Thus the entire fixed-phase bank is feasible iff each individual block retains one choice. Any failure is detected by at most three named phase guards, the number of choices in the largest block. This rank is **sharp for every m**: in the first ternary block the three physical offsets 21558,21618,20358 remove different single choices. Assign each to a different prime phase by CRT. Every two phase guards leave a word, and all three leave none.

The exact number of inclusion-minimal bad sets of distinct targeted offsets for m returns is:
```
size 1 : 143m+1
size 2 : 218m
size 3 : 75m
```
Endpoint at the common joint of successive returns counts once. A ternary choice block has masks (in bit order of its three choices) 1,2,3,4,6 with multiplicities 5,1,4,5,4, apart from mandatory offsets. Its minimal pair types are (1,6),(3,4),(3,6), contributing 56, and its only minimal triple type is (1,2,4), contributing 25. Each binary block contributes 5×5=25 minimal pairs. There are three ternary and two binary blocks per return. A minimal set cannot meet two different blocks, since a failure already occurs in a single block. Every counted constraint set represents genuine fixed phase labels for independently chosen distinct large primes; it does not claim that primes can realize the endpoint pattern.

Replay after the linked five-block generation:
```js
const count=[0,0,0,0], seen=new Set();
for (const B of blocks) {
  const T=(1<<B.length)-1, M=[];
  for(const x of new Set(B.flat())) {
    const s=B.reduce((n,A,i)=>n+(A.includes(x)?1<<i:0),0);
    if(s===T)seen.add(x);else M.push(s);
  }
  for(let k=1;k<=B.length;k++) {
    function walk(A,i) {
      if(A.length===k) {
        if(A.reduce((a,b)=>a|b,0)===T&&A.every((_,i)=>A.reduce((s,x,j)=>j===i?s:s|x,0)!==T))
          count[k]++;
        return;
      }
      for(let j=i;j<M.length;j++)walk([...A,M[j]],j+1);
    }
    walk([],0);
  }
}
if(seen.size!==144||JSON.stringify(count)!=="[0,0,218,75]")throw Error("offset antichain");
```
The finite transition dictionary is the same as [named contact routing](./split-witt-doubling-named-contact-routing-cycle-space.md) in that projection forgets a labeled constraint, but the rank comes from independent blocks here, not cycle-space rank. No conclusion about small primes, unmarked admissibility, or Gilbreath's prime-2 wall follows.
