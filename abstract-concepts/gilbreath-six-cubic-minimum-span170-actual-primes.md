# The minimum-span cubic escape occurs on consecutive primes

The [span-170 wheel floor](https://github.com/eliottcassidy2000/abstract-structures/blob/6dc988185f1ed35037520b6f58bfe401706327c0/abstract-concepts/polynomial-digit-carry-color-sign-safe-block.md) and [span-180 actual witness](https://github.com/eliottcassidy2000/math/blob/c60900636fa2b596f4d953a18b3ae7cba2de51c3/research/nemenyi-gilbreath-six-cubic-consecutive-prime-witness.md) left two candidates for the least span. The smaller one is attained:

    330304769, 330304847, 330304879, 330304889, 330304901, 330304939

The gaps are (78,32,10,12,38). Their signed second differences are (24,24,24), so both fourth differences of the six prime positions vanish exactly. For each of the six one-point deletions the whole half-gap absolute difference board has ten positive, pairwise distinct entries. The resulting minimum is **170**, using the earlier complete wheel-floor search (the exceptional small starts are checked directly below). This is an interior-board result, not Gilbreath's leading wall or a prime tuple conjecture.

## Independent verification

Here are the flattened half-gap boards in deletion order:
- (16, 5, 6, 19, 11, 1, 13, 10, 12, 2)
- (55, 5, 6, 19, 50, 1, 13, 49, 12, 37)
- (39, 21, 6, 19, 18, 15, 13, 3, 2, 1)
- (39, 16, 11, 19, 23, 5, 8, 18, 3, 15)
- (39, 16, 5, 25, 23, 11, 20, 12, 9, 3)
- (39, 16, 5, 6, 23, 11, 1, 12, 10, 2)

The search used a segmented sieve, restricting to the four span-170 shapes and reflections. The final certificate below does not rely on the sieve, probable primality, or a search bound. It trial-divides every integer in the closed window and checks the exact boards. It also checks the small initial primes that a wheel veto might miss. For a start greater than five the earlier span floor uses only moduli 2,3,5, since six marks cannot fill any larger prime modulus.

```js
const p=[330304769,330304847,330304879,330304889,330304901,330304939];
function prime(n){if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;}
function check(a){
  let d=a.slice(1).map((x,j)=>x-a[j]);for(let k=0;k<3;k++)d=d.slice(1).map((x,j)=>x-d[j]);
  if(d.some(x=>x!==0))return false;
  return a.every((_,i)=>{
    let b=a.filter((_,j)=>i!==j),g=b.slice(1).map((x,j)=>x-b[j]),S=new Set;
    while(g.length){for(let x of g){if(x===0||S.has(x))return false;S.add(x)}
      g=g.slice(1).map((x,j)=>Math.abs(x-g[j]));}
    return S.size===10;
  });
}
let found=[];for(let n=p[0];n<=p.at(-1);n++)if(prime(n))found.push(n);
if(String(found)!==String(p)||!check(p))throw Error("bad witness");
const small=Array.from({length:30},(_,i)=>i).filter(prime);
for(let i=0;i<3;i++)if(check(small.slice(i,i+6)))throw Error("small start");
console.log(found);
```

This uses a marked shape search in the [Gilbreath host atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/25893a17b4f83509aff962ae3c6e0613649e1663/abstract-concepts/gilbreath-four-prime-near-quadratic-parabola-host.md): unlike search over arbitrary windows, the shape and its reflection are fixed before testing primality and adjacency.

## Complete earliest-start scan through one billion

The witness is also the **unique** span-170 consecutive window among starts below 1,000,000,000. In the two original templates and then their reflections, respectively 2,596, 3,259, 2,613 and 3,126 starts above seven place primes at all six marked positions. The middle-site count rejects every such start except 330,304,769. Since the scan includes that witness, this also certifies the earliest start globally; it does not exclude later witnesses.

The residue filter below uses moduli 2, 3, 5, 7 and only skips a potential exceptional start if a marked site is one of those primes. Direct inspection handles 2, 3, 5, 7. The six successive primes from 7 are 7,11,13,17,19,23 so that start is far below the required span and cannot match a template. Each segment includes an 86-position odd halo to test all sites through start+170.

```js
const S=[[0,38,50,60,92,170],[0,42,56,66,96,170]]; S.push(...S.map(a=>a.map(x=>170-x).reverse()));
const N=1e9,M=1<<22;let primes=[];for(let p=3;p*p<=N+170;p+=2)if(!primes.some(q=>q*q<=p&&p%q===0))primes.push(p);
let W=210, wheel=S.map(a=>Array.from({length:W},(_,n)=>n).filter(n=>[2,3,5,7].every(p=>a.every(d=>(n+d)%p))));
let hit=[], raw=[0,0,0,0],checked=0;
main:for(let lo=1;lo<N;lo+=2*M){let L=Math.min(M,Math.ceil((N-lo)/2)),out=new Uint8Array(L+86);if(lo===1)out[0]=1;
for(let p of primes){let n=Math.max(p*p,Math.ceil(lo/p)*p);if(n%2===0)n+=p;for(let j=(n-lo)/2;j<out.length;j+=p)out[j]=1;}
for(let k=0;k<4;k++)for(let a of wheel[k]){let n=lo+((a-lo)%W+W)%W;for(let j=(n-lo)/2;j<L;j+=W/2){if(S[k].some(x=>out[j+(x>>1)]))continue;raw[k]++;let cc=0;for(let i=j;i<=j+85;i++)cc+=1-out[i];if(cc===6){hit.push([lo+j*2,S[k],S[k].map(x=>lo+j*2+x)]);}}}
checked=lo+2*L-2;
}
hit.sort((a,b)=>a[0]-b[0]);console.log({N,checked,hit,raw});
```
