# Gap budget and minimum composite guards for depth-five zero-charge bursts

This extends the [cap-threshold census](https://github.com/eliottcassidy2000/abstract-structures/blob/0f35808c99e483b1a143856e442440ed37709bb8/abstract-concepts/gilbreath-depth-five-zero-charge-cap-threshold-and-six-spacing-prime-screen.md), with the same conventions: a complete block is spacing 4 or paired spacings 3,5; the threshold is 2 in half-gap units and row zero is not counted. The first and last marks include their whole six-gap cones. The additional budgets below are separate minima, not asserted jointly attained.

| Complete successive spacings | Fully admissible words at gap cap 14 | Fewest gaps of 14 | Fewest gaps greater than 8 | Shortest span |
|---:|---:|---:|---:|---:|
| 2 | 15 | 0 | 3 | 82 |
| 3 | 111 | 1 | 5 | 126 |
| 4 | 53 | 1 | 8 | 156 |
| 5 | 31 | 2 | 10 | 208 |
| 6 | 6 | 3 | 12 | 246 |
| 7 | 4 | 4 | 18 | 296 |

Thus two successive zero-charge spacings are impossible at cap 14 with only two gaps above 8. Three spacings already need five such gaps. These are admissibility statements. To replay use the function F from the cap-threshold note and, for each k=2,…,7, compute the two minima over F(7,k). The complete 1155-wheel graph bounds k by 7; a fully admissible vector is filtered at every remaining prime through 31.

## Two cap-ten maximizers

| Half-gaps | Span | Unique cheapest guard |
|---|---:|---:|
| `2 3 1 5 4 3 2 1 5 4 3 2 1 5` | 82 | 273337 mod 1009470 |
| `4 3 5 1 2 3 4 5 1 2 3 4 5 1` | 86 | 160940543 mod 300690390 |

A guard is an odd start residue modulo an even squarefree modulus. Each marked site stays coprime to the modulus; each even-offset interloper is assigned a divisor of the modulus, and the odd-offset interlopers are even. The listed classes force all interlopers composite for starts above the largest guard prime. They do not force any marked site prime.

The span-82 graph has only three interlopers remaining after fixing the 3,5,7,11 wheel, at offsets 16,54,64. Outside that wheel, only 19 can cover two at once (16 and 54), and 23 is the cheapest distinct prime allowed at 64. At span 86 the residual offsets are 18,38,68,78,80. Only 31 can cover two, namely 18 and 80, and 17,13,19 cover the other three. The complete search below allows *omitting* small primes from the guard and proves the same minima are global over all even squarefree moduli. Uniqueness refers to the residue, not a particular assignment order of interlopers to primes.

For exhaustiveness, within the supplied modulus bounds there are at most eight odd guard primes (the product of the nine smallest already exceeds either bound). A guard prime above the span covers at most one interloper and no marked site in that interloper's class. Replace a prime above 200 by an unused prime between the span and 200; there are more than eight. Therefore no minimal guard uses a prime above 200.

The span-82 modulus **1,009,470** is exactly the same as in the [row-zero-cold span-62 shift-five calculation](https://github.com/eliottcassidy2000/math/blob/9c70287a3eae2732439fea07dbe6802a7783c8ca/research/riemann-gilbreath-shift-five-depth-five-short-frontier.md). The residues differ: 273337 versus 736061. The shared modulus is explained here by the same guard primes, not by equivalent difference triangles.

No all-marked-prime start exists through 10^13 for either cap-ten word. At starts ≤997 direct trial division handles the small-prime exceptions. The 31-wheel then leaves, after prime-divisor screens through 997, 283 and 265 starts respectively. Every one fails the base-two strong probable-prime test at a marked site. In the two optimal guard classes alone, the stronger ceiling is 10^15: prime-divisor screens through 1201 leave 363 and 15 starts respectively, and each fails the same test. Failure is a compositeness certificate, not a probabilistic primality claim.

## Three archive inputs

* [Petersen's marked 3×5 atlas](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/petersen_3_5_15_flat_and_spc_20261208/README.md) separates totals from labeled fibers. Here the first budget counts exact 14s and the second retains the entire class of gaps above 8.
* [The mod-19 Collatz gate](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/collatz_19_tournament_six_seven_gate_20261208/README.md) reminds us why a common modulus is not a common itinerary. For these two guarded prime tapes the residue differs even though the period agrees.
* [The 55-path induced tower](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/micro_macro_descent_atlas_20261205/LEVEL-11-FROBENIUS-AND-THE-FIFTY-FIVE-TOWER.md) distinguishes an extremal count from compatible nested witnesses. Here the shortest span and smallest exceptional-gap count are computed separately; no joint optimizer is assumed.

## Exact replay for guards and sieve

```js
function guard(O,limit){
 let ps=[];for(let n=2;n<=200;n++)if(ps.every(p=>n%p))ps.push(n);
 const R=Array.from({length:O.at(-1)/2},(_,i)=>2*i).filter(o=>!O.includes(o));
 const opts=R.map(()=>[]);const a=R.length;
 for(const p of ps.slice(1)){
  const seen=new Set(O.map(o=>o%p));
  for(const b of new Set(R.map(o=>o%p)))if(!seen.has(b)){
   const ix=R.flatMap((o,i)=>o%p===b?[i]:[]),mask=ix.reduce((v,i)=>v|(1<<i),0);
   const g={p,b,mask};for(const i of ix)opts[i].push(g);
  }
 }
 let best=limit/2+1,sol=[],nodes=0;
 function f(mask,P,gs){
  nodes++;if(!mask){if(P<best){best=P;sol=[];}if(P===best)sol.push(gs);return;}
  let ch;for(let m=mask;m;m&=m-1){const i=31-Math.clz32(m&-m),S=opts[i].filter(g=>P*g.p<=best&&!gs.some(h=>h.p===g.p));if(!S.length)return;if(!ch||S.length<ch.length)ch=S;}
  for(const g of ch)if(P*g.p<=best)f(mask&~g.mask,P*g.p,[...gs,g]);
 }
 f((1<<a)-1,1,[]);return {M:2*best,sol:sol.map(gs=>{let n=1,M=2;for(const {p,b} of gs){while((n+b)%p)n+=M;M*=p;}return[n,M,gs.map(g=>[g.p,g.b]).sort((a,b)=>a[0]-b[0])];}),nodes};
}
function scan(O,limit,n0,M0){
 const primes=[];for(let i=2;i<=1201;i++)if(!primes.some(p=>i%p===0))primes.push(i);
 const allowed=p=>Array.from({length:p},(_,a)=>O.every(o=>(a+o)%p!==0));
 let A=[n0],M=M0;
 for(const p of primes.filter(p=>p<=31&&M0%p)){
  const good=allowed(p);A=A.flatMap(a=>Array.from({length:p},(_,k)=>a+M*k).filter(b=>good[b%p]));M*=p;
 }
 const g=[37,41,43].map(p=>[p,allowed(p)]);let candidates=0,S=[];
 for(const a of A)for(let n=a;n<=limit;n+=M)if(n>1201){candidates++;if(g.every(([p,b])=>b[n%p]))S.push(n);}
 const trail=[];for(const p of primes.filter(p=>p>31)){
  const good=allowed(p);S=S.filter(n=>good[n%p]);trail.push([p,S.length]);if(!S.length)break;
 }
 return {M,classes:A.length,candidates,trial:trail.slice(0,8),last:trail.at(-1),survivors:S};
}
function sprp(n,base){let N=BigInt(n),d=N-1n,k=0;while(!(d%2n)){d/=2n;k++;}let v=1n,a=BigInt(base);for(;d;d>>=1n,a=a*a%N)if(d&1n)v=v*a%N;if(v===1n||v===N-1n)return true;for(let i=1;i<k;i++){v=v*v%N;if(v===N-1n)return true;}return false;}
function freeScan(O,limit){
 const primes=[];for(let i=2;i<=997;i++)if(!primes.some(p=>i%p===0))primes.push(i);
 const allowed=p=>Array.from({length:p},(_,a)=>O.every(o=>(a+o)%p!==0));
 let A=[0],M=1;
 for(const p of primes.filter(p=>p<=31)){
  const good=allowed(p);A=A.flatMap(a=>Array.from({length:p},(_,k)=>a+M*k).filter(b=>good[b%p]));M*=p;
 }
 let candidates=0,S=[];
 for(const a of A)for(let n=a;n<=limit;n+=M)if(n>997){candidates++;S.push(n);}
 const trail=[];for(const p of primes.filter(p=>p>31)){
  const good=allowed(p);S=S.filter(n=>good[n%p]);trail.push([p,S.length]);if(!S.length)break;
 }
 return {M,classes:A.length,candidates,trial:trail.slice(0,8),last:trail.at(-1),survivors:S};
}
const W=[[2,3,1,5,4,3,2,1,5,4,3,2,1,5],[4,3,5,1,2,3,4,5,1,2,3,4,5,1]];
const limits=[1009470,300690390];
const prime=n=>{if(n<2)return false;for(let j=2;j*j<=n;j++)if(n%j===0)return false;return true;};
for(const [i,w] of W.entries()){
 const O=w.reduce((a,h)=>(a.push(a.at(-1)+2*h),a),[0]);
 const {M,sol}=guard(O,limits[i]), n=sol[0][0];
 if(M!==limits[i]||new Set(sol.map(r=>r[0])).size!==1)throw Error("guard");
 for(let j=2;j<=997;j++)if(O.every(o=>prime(j+o)))throw Error("small survivor");
 for(const [f,ret] of [[997,freeScan(O,1e13)],[1201,scan(O,1e15,n,M)]]){
  if(ret.survivors.some(x=>O.every(o=>sprp(x+o,2))))throw Error("strong survivor");
  console.log(i,M,n,f,ret.survivors.length);
 }
}
```
