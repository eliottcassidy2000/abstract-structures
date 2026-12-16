# The primorial lower bound and variable-ratio Pascal seams

An extension of the [two-block fixed-ratio result](https://github.com/eliottcassidy2000/math/blob/aecec2bb469aea08a631fe8e21dd0874fe72a951/research/gilbreath-mixed-pascal-seam-exact-all-prime-wheel-scale.md) and [third-block study](https://github.com/eliottcassidy2000/math/blob/85d270ea440e2d8d7468e5613494acd68673e83d/research/gilbreath-alternating-full-alternating-third-wheel.md). The [two-cut versus three-cut atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/c8562de89788b34f2a4708e55397170228f3bde2/concepts/guarded-computation/singleton-clock-homometric-two-cut-decks.md) suggests keeping the translated third block rather than treating its footprint in isolation.

Let b=2k be a dyadic width at least 8. Take A=(C+K,C)^k and F=(C+5K)^b, with positive even C,K, 3 not dividing C, and C<3K. Use P for the primorial through b+1, **including 3**, and D=C+5K for the largest gap. For both AF and AFA the left edge begins (C+K,K,0,…,0,4K), first exceeding C+K at depth b. The extra A does not enter that cone. Admissibility means the prefix sums including zero omit at least one residue at every prime.

**Two blocks.** Admissibility forces P|D for every width. This lower bound is attained at every dyadic width 8 through 4096; the replay below verifies exact witnesses, not just survival of a small-prime subset. Beyond those widths the equality is not claimed. There is a separate exact law for the primes that are forced into *both* parameters C,K by the small wheels:

- 2 is always forced, and 3 is not.
- For 5≤p≤b+1, put r=4/9 mod p in [0,p−1]. Both C and K must be zero mod p precisely in the range p−k≤r≤k+1. Outside that range, the p-wheel permits any K once D is zero mod p.

Indeed F alone fills a p-wheel unless p|D for p≤b+1. When D=0 mod p with p≥5 and K nonzero, divide the A addresses by −9K. They are [0,k] and r+[0,k−1] cyclically. Only the second interval can cover [k+1,p−1]. It covers it exactly when r≤k+1 and r+k−1≥p−1. This condition also covers p≤k+1, where the first interval already fills. For 3, the D=0 test leaves A an alternating pair of opposite unit steps (and the full block stationary). For p>b+1, a nonzero K is locally possible: set D=0 so at most b+1 addresses remain. Those separate choices can be combined modulo the relevant primes by CRT; an open interval 5K<D<8K can be met in any prescribed residue classes by taking K sufficiently large.

**Three blocks.** The same P|D now also forces (P/3)|K. Once D=0 at a prime p≤b+1, F is stationary and the two A's concatenate as (C+K,C)^b. Their b+1 pair-end addresses have step 2D−9K. For p≠3 this fills unless K=0 (including p=2); for p=3 the unit-filler branch has K nonzero and still works. Thus write S=P/3, D=3tS, K=JS. The exact search reduces to integers t,J with 3t/8<J<3t/5 and 3 not dividing J. Only primes b+1<p≤3b+1 remain, and S is a unit in each, so test the tiny gaps with D=3t,K=J. Result: at widths 8,16,32,64,128,256 the exact minimum multipliers t are **13,13,12,32,351,623**, with winning J respectively 5; 5 or 7; 5; 17; 175; 355. The width-8 value reproduces the earlier third-block calculation. For example, width 32 costs twelve primorials rather than the two-block one.

A constant-size wheel description works without fixed ratio: set E=2D−9K and B to be the union of the two arithmetic progressions {iE:0≤i≤k} and {D−4K+iE:0≤i<k}. The AFA residues are exactly B, kE+{jD:0≤j≤b}, and kE+bD+B, in union. In particular the formula works when E=0 mod p, where dividing by E would lose the seam. For AF delete the last translated B. The carrier is the actual gap sequence, the mark is the first-hit address, and appending a block keeps the mark but changes the simultaneous wheel. None of the admissible tapes is asserted to be realized by consecutive primes.

## Exact integer replay

```js

const prime=n=>{for(let d=2;d*d<=n;d++)if(n%d===0)return false;return n>1;};
const primes=n=>Array.from({length:n-1},(_,i)=>i+2).filter(prime);
function good(b,p,D,K,r){
 const seen=new Uint8Array(p);seen[0]=1;let x=0,size=1;
 for(let i=0;i<r*b;i++){
   x=(x+D-((i<b||i>=2*b)?(i%2?5:4)*K:0))%p;if(x<0)x+=p;
   if(!seen[x]){seen[x]=1;if(++size===p)return false;}
 }return true;
}
const pair=[],triple=[];
for(let b=8;b<=4096;b*=2){
 const low=primes(b+1), D=low.reduce((a,p)=>a*BigInt(p),1n);
 const G=low.filter(p=>p!==3&&!good(b,p,0,1,2)).reduce((a,p)=>a*BigInt(p),1n);
 const high=primes(2*b+1).filter(p=>p>b+1);
 let j=D/(8n*G)+1n, skipped=0;
 for(;;j++,skipped++){
  const K=j*G;if(5n*K>=D)throw Error('no two-block witness');
  if(K%3n&&high.every(p=>good(b,p,Number(D%BigInt(p)),Number(K%BigInt(p)),2)))break;
 }pair.push(skipped);
 if(b>256)continue;
 const q=primes(3*b+1).filter(p=>p>b+1);let best=[];
 for(let t=1;!best.length;t++){
  for(let J=Math.floor(3*t/8)+1;5*J<3*t;J++){
   if(J%3&&q.every(p=>good(b,p,3*t%p,J%p,3)))best.push([t,J]);
  }
 }triple.push(best);
}
if(String(pair)!=='1,2,2,2,24,2,16,0,1,3')throw Error(pair);
if(JSON.stringify(triple)!=='[[[13,5]],[[13,5],[13,7]],[[12,5]],[[32,17]],[[351,175]],[[623,355]]]')throw Error(JSON.stringify(triple));

```
