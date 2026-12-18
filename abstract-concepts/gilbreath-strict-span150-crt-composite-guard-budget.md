# Shortest strict Gilbreath tapes: shared CRT composite guards

The [strict span-150 boards and their interloper hypergraphs](https://github.com/eliottcassidy2000/abstract-structures/blob/285125ea5c3f485c1d9286b7a2881f724bd56482/abstract-concepts/gilbreath-strict-span150-prime-interloper-histograms.md) are
A=(0,1,25,36,124,142,145,150) and B=(0,1,22,40,121,144,145,150), together with their reflections. At an odd start x the marks are x+2h. Here the optimization is the *opposite* of [maximizing the size of an admissible extra pool](https://github.com/eliottcassidy2000/math/blob/bb05ae9f41258265d7a04e962690b0495d4a12b8/research/gilbreath-span150-interloper-maximum-48-and-coherent-pools.md): cover every unmarked site by a fixed prime divisor, one residue class per prime, while avoiding every marked site. Unlike assigning each interloper its own large prime, this prices the shared CRT progression.

The marks force x=149 mod 210 for A and B. The 62 remaining possible interloper sites are those not blocked already by the 2,3,5,7 choices. A pair (p,r) below means x=−2r mod p; it kills exactly the remaining sites h=r mod p. We count only primes beyond 7.

| Board | Necessary number | Explicit sufficient number | Necessary largest prime | Explicit sufficient largest prime |
|---|---:|---:|---:|---:|
| A | 22 | 24 | 101 | 107 |
| B | 22 | 25 | 101 | 109 |

Reflection preserves both costs: reflect each residue along with its board. These are brackets, not claimed exact minima.

## Lower bounds

For the nine primes from 11 to 41, the maximum individual class sizes for A are (8,6,5,5,4,3,3,3,3) and for B (8,6,5,4,4,4,3,3,3). Every prime above 41 kills at most two remaining sites: each such prime below 151 is checked directly, while p>150 cannot occur as a difference between two sites. Exhaustively optimizing the union for exactly q of those nine small primes gives the bounds below (for q≤6 use the sum of the q largest individual capacities, which is sufficient):

| q | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| A bound | 0 | 8 | 14 | 19 | 24 | 28 | 31 | 32 | 35 | 37 |
| B bound | 0 | 8 | 14 | 19 | 23 | 27 | 31 | 32 | 34 | 37 |

For 21 guards in total add 2(21−q) to each entry: neither board can cover more than 61. If every guard is at most 97, padding the low choice to all nine primes shows at most 37 kills below 43, plus twice the twelve primes from 43 to 97, again 61. This proves both lower bounds without an assumed bound on the guard primes.

## Explicit progressions

- A: [[11,6],[13,5],[17,13],[19,3],[23,6],[29,4],[31,6],[37,10],[41,24],[43,42],[47,20],[53,49],[59,7],[61,45],[67,12],[71,16],[73,9],[79,21],[83,46],[89,54],[97,15],[101,40],[103,51],[107,19]].
- B: [[11,9],[13,5],[17,15],[19,8],[23,14],[29,10],[31,23],[37,25],[41,4],[43,24],[47,30],[53,52],[59,2],[61,20],[67,12],[71,16],[73,21],[79,36],[83,19],[89,23],[97,51],[101,72],[103,82],[107,7],[109,91]].

The starts are A: `1310188767719353615969818746120771620561229 mod 2566376117594999414479597815340071648394470`; B: `237071351455666833257036041990196894434941689 mod 279734996817854936178276161872067809674997230`. Each pair list uses distinct primes; checking that no mark occupies a listed residue and every interloper occupies at least one verifies the entire certificate. A fixed divisor makes the site composite for sufficiently large starts. At primes dividing the modulus all eight affine forms are nonzero; at every other prime the existing tuple admissibility carries over by the invertible affine change. Thus **Dickson's conjecture** would produce infinitely many consecutive realizations of each board along these explicit progressions. No unconditional primality of the marks is claimed.

## Replay of the lower bound

```js
console.log(JSON.stringify((() => {
const A=[0,1,25,36,124,142,145,150],B=[0,1,22,40,121,144,145,150];
const primes=[11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151];
const N=x=>{let n=0;while(x){x&=x-1n;n++;}return n;};
const out=[];
for(const o of [A,B]){
 const E=Array.from({length:151},(_,h)=>h).filter(h=>!o.includes(h)&&[3,5,7].every(p=>new Set([...o,h].map(y=>y%p)).size<p));
 const C=primes.map(p=>Array.from({length:p},(_,r)=>r).filter(r=>!o.some(h=>h%p===r)).map(r=>({r,b:E.reduce((b,h,i)=>b|(h%p===r?1n<<BigInt(i):0n),0n)})));
 const cap=C.map(cs=>Math.max(...cs.map(x=>N(x.b))));
 const result=[];
 for(let k=1;k<=9;k++){
  const tail=[...cap.slice(0,k),0];for(let j=k-1;j>=0;j--)tail[j]+=tail[j+1];
  let best=-1,count=0,winner=[],path=[];
  function walk(i,b,n){
   if(n+tail[i]<best)return;
   if(i===k){
    if(n>best){best=n;count=0;winner=[...path];}
    if(n===best)count++;
    return;
   }
   const list=C[i].map(({r,b:c})=>({r,c,n:N(c&~b)})).sort((x,y)=>y.n-x.n);
   for(const a of list){path.push(a.r);walk(i+1,b|a.c,n+a.n);path.pop();}
  }
  walk(0,0n,0);
  result.push({k,p:primes[k-1],best,count,winner});
 }
 const opt=[];
 for(const q of [7,8]){
   let best=-1,winner=[],path=[];
   function walk(i,j,b,n){
    if(j===q){if(n>best){best=n;winner=[...path];}return;}
    if(9-i<q-j)return;
    const ub=[...cap.slice(i,9)].sort((a,b)=>b-a).slice(0,q-j).reduce((a,b)=>a+b,0);if(n+ub<=best)return;
    for(const a of C[i].map(({r,b:c})=>({r,c,s:N(c&~b)})).sort((x,y)=>y.s-x.s)){path.push([primes[i],a.r]);walk(i+1,j+1,b|a.c,n+a.s);path.pop();}
    walk(i+1,j,b,n);
   }
   walk(0,0,0n,0);opt.push({q,best,winner});
 }
 out.push({result,cap,opt});
}
return out;
})(),null,2));
```

The union search visits every choice of distinct small primes and allowed residue classes. Pruning adds the largest remaining individual class sizes, an upper bound on additional coverage even when overlaps disappear. The guard lists above are direct witnesses and do not require optimizing heuristics to verify.
