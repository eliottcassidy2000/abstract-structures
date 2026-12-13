# Gilbreath wheel barriers: how many gaps of ten are unavoidable?

Start from the [mod-30 single-splice permanent front](https://github.com/eliottcassidy2000/math/commit/d066f60eff67d9a668ddac78a58184ea063b2dca), the [four-zero grid and folded carry](./figurate-four-zero-grid-curried-gilbreath-carry.md), and the [depth-31 height-three cutoff](https://github.com/eliottcassidy2000/math/commit/88af63f82aac375fdd4a22432fac36a68c92f2b8). Here the marked datum is where a rare gap crosses the *ordered* wheel, not how it contributes to the later comparison array.

## Exactly 24 gaps per exceptional gap, up to the endpoint term

On the 210-wheel (coprime to 2,3,5,7), there are 48 allowed offsets per period. The only consecutive wheel-unit pairs at distance 10 are 1→11 and 199→209, with all shifts by 210. The small-gap corridors between those barriers have 45 and 1 gaps respectively.

Any increasing tape of wheel units with gaps at most 10 can cross a barrier only by that exact 10-step. It cannot jump over its endpoints, since the barrier already uses the entire cap. Inside each corridor it can use no more gaps than walking every unit in order. If k is an upper budget on the number of size-10 gaps, the exact maximum total number of gaps is therefore

    k + 45 ceil((k+1)/2) + floor((k+1)/2)
      = 24k + 45   if k is even,
        24k + 23   if k is odd.

Indeed the number of crossed barriers is at most k, the bound is increasing in that number, and walking through the long corridor first and then crossing exactly k barriers attains it. Some other 10-jumps skip interior units, but can never make the optimum larger. Thus a single cap violation (one size-10 gap among gaps otherwise ≤8) allows **at most 47 total gaps** on the 210-wheel, and any infinite capped-10 tape on that wheel has lower density of tens at least 1/24, sharp on the consecutive unit tape. This rules out a sparse-10 infinite countermodel at this cap after 7 is enforced; it says nothing about unbounded gaps or taller later rows produced by other inputs. For a block of actual consecutive primes above seven with gaps at most ten the same bound holds by necessity, not sufficiency.

A sharper test for the particular washout background in the splice: if the normalized top tape is capped at 3 (raw gaps ≤8) and its first absolute differences are all 1, the exact 210-wheel maximum is 13 top gaps. Check the 75 states (current unit residue, following gap) with transitions that change normalized height by exactly one. The graph is acyclic, and a longest path has 13 states, starting at residue 11 with normalized word 0101232123210. This is a wheel word, not necessarily consecutive primes; it excludes the semi-infinite flat background used by the mod-30 splice.

## Larger wheels and an actual lower-depth witness

More generally fill in every skipped wheel unit: subdivision never raises the gap cap. Thus the exact path-length maximum at a given wheel is the longest run of successive allowed-unit gaps of size at most the cap; a single gap above the cap cuts the periodic graph. A finite scan gives:

| Largest wheel prime | max gap count at raw cap 8 | max gap count at raw cap 10 |
|---:|---:|---:|
| 7 | 45 | unbounded |
| 11 | 42 | 267 |
| 13 | 41 | 106 |
| 17 | 41 | 93 |
| 19 | 40 | 83 |

These are *input lengths*, not the time at which height 2 is lost. In a separate actual-prime scan below 20,000,000, the deepest height-2 apex among all windows of consecutive primes above 17 with gaps at most 10 was at depth 13. One maximizing normalized word is 42040404204042, starting at prime 4201. The same scan found deepest heights 3 and 4 at depths 10 and 1 respectively. This is finite evidence and a lower bound on any true all-prime cap-10 binary cutoff, not a proof of one.

## Replay

```js
function wheel(primes,cap){
 const W=primes.reduce((a,p)=>a*p,1), U=[];for(let r=0;r<W;r++)if(primes.every(p=>r%p))U.push(r);
 const n=U.length, gaps=U.map((r,i)=>(U[(i+1)%n]-r+W)%W);
 if(gaps.every(g=>g<=cap))return [W,null,U];
 let run=0,best=0;for(let j=0;j<2*n;j++){run=gaps[j%n]<=cap?run+1:0;best=Math.max(best,run);}
 return [W,best];
}
const ps=[2,3,5,7,11,13,17,19];
const a=[4,5,6,7,8].map(k=>[wheel(ps.slice(0,k),8)[1],wheel(ps.slice(0,k),10)[1]]);
if(JSON.stringify(a)!=="[[45,null],[42,267],[41,106],[41,93],[40,83]]")throw Error("wheel barriers");
```

```js
function scan(X,cap=10){
 const A=new Uint8Array(X+1);for(let p=3;p*p<=X;p+=2)if(!A[p])for(let j=p*p;j<=X;j+=2*p)A[j]=1;
 let last=3,old=0,segments=0,checked=0,G=[],rec={}; const best={2:-1,3:-1,4:-1};let n=0;
 function flush(){if(!G.length)return;segments++;let row=G.slice();for(let t=0;row.length;t++){for(let j=0;j<row.length;j++){let a=row[j];checked++;if(a>=2&&t>best[a]){best[a]=t;let p=old;for(let k=0;k<j;k++)p+=2*(1+G[k]);rec[a]=[t,p,G.slice(j,j+t+1).join("")];}}
 row=row.slice(1).map((z,j)=>Math.abs(z-row[j]));}G=[];}
 for(let p=5;p<=X;p+=2)if(!A[p]){n++;let d=p-last;if(last<=17||d>cap)flush();else {if(!G.length)old=last;G.push(d/2-1);}last=p;}flush();
 return {X,n,segments,checked,rec};
}
const scanResult=scan(20000000);
if(scanResult.checked!==1013810 || scanResult.rec[2].join()!=="13,4201,42040404204042" ||
   scanResult.rec[3][0]!==10 || scanResult.rec[4][0]!==1)throw Error("prime scan");
```
