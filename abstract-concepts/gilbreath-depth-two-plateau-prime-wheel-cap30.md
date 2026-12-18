# High depth-two plateaus in actual prime half-gaps: a 22-gap ceiling

Start with the [Pascal footprint card](./gilbreath-pascal-footprint-zero-run-crossing.md), which separates a row certificate from information about its input, and the [actual-prime parity census](https://github.com/eliottcassidy2000/math/blob/cfa3fb00fe681f2a9101447f5c9472b2bad7745f/research/weil-gilbreath-actual-parity-census-and-large-divisor-barrier.md), which uses a large-divisor count but leaves fixed small moduli open.

**Statement.** Let a block of consecutive odd primes, all greater than 7, have half-gaps at most 30. If its full second absolute-difference row is constant at c≥15, the block has at most **22 half-gaps**, i.e. **20 cells at depth two**. The 3×5×7 wheel alone proves it and is sharp for that relaxed model. Including every additional prime test still leaves exactly two length-22 words (one the reversal of the other). This is not an assertion that either occurs for actual consecutive primes. Through 10,000,000 the largest such actual block starting at or above 13 has six half-gaps, witnessed by the block 7,589,269 to 7,589,363 with half-gaps (2,3,19,18,2,3), c=15.

**Why a two-state mark is sufficient.** The first absolute-difference row is in [0,29]. Since consecutive entries in it differ in absolute value by c, all are congruent mod c. For c≥15 that interval has at most two representatives a,a+c of any residue. Thus the first row alternates them, with both starting phases allowed. A 2c-span would already exceed 29. The starting prime and all later primes must avoid 0 mod 3,5,7, which can be tested by carrying one residue per prime and deleting the start class that would put the newest endpoint at 0. The integer half-gap remains in [1,30]; the next one is obtained by adding or subtracting the marked a or a+c. This is not a linearization of absolute differences modulo odd primes.

**Exact replay.** Each search node represents a signed half-gap word with its surviving starting residue classes recorded separately for each wheel prime. The CRT makes this test exact for the wheel. The code checks a uniform bound for all 120 pairs (a,c) and both phases. The two extremal words on the extended wheel have span 738. They pass all larger prime tests automatically: there are only 23 endpoint offsets, so a prime greater than 23 cannot be covered. Through the wheel 3×5 alone, for instance, (a,c)=(0,15) can alternate half-gaps 15,15,30,30 forever because every gap is divisible by 15.

```js
function scan(ps){
 const mask=ps.map(p=>((1<<p)-1)&~1), counts=Array(24).fill(0), top=[];
 const M=Array(30).fill(0);
 function step(g,z,K,h,b,a,c){
   const v=z+2*h;
   const S=K.map((m,i)=>m&~(1<<((ps[i]-v%ps[i])%ps[i])));
   if(S.some(m=>!m))return;
   g.push(h);
   if(g.length>=23)throw Error("counterexample");
   counts[g.length]++; M[c]=Math.max(M[c],g.length);
   if(g.length===22)top.push(g.slice());
   const D=b?a+c:a;
   for(const j of new Set([h+D,h-D]))if(j>=1&&j<=30)step(g,v,S,j,1-b,a,c);
   g.pop();
 }
 for(let c=15;c<30;c++)for(let a=0;a+c<30;a++)
   for(let h=1;h<=30;h++)for(let b=0;b<=1;b++)step([],0,mask,h,b,a,c);
 return {M:M.slice(15),top,counts};
}
const w=scan([3,5,7]), s=scan([3,5,7,11,13,17,19,23]);
if(w.M.join()!=="22,17,10,20,12,17,18,17,8,17,10,4,7,4,3"||
 s.top.length!==2||s.top[0].join()!==[...s.top[1]].reverse().join()||
 s.top[0].reduce((a,b)=>a+2*b,0)!==738)throw Error("census");
console.log(s.top);
```

For an independent finite actual-prime replay, sieve through ten million, keep primes from 13 upward, and make a sliding second-difference row of the half-gaps. A run starts only when the three underlying half-gaps are all at most 30 and its second difference is at least 15; extend until that value changes or the cap is violated. The longest matched six base gaps.

**Scope.** Larger heights and lower c allow three or more first-row levels and need more than this one phase bit. The two surviving wheel words are prime-admissible, not realized consecutive-prime words. This is a bound on a restricted shape of the actual array, not on the leading Gilbreath entry.


## Actual 22-gap exclusion through starting prime 10¹⁴

Neither direction of the extremal word can even have 23 prime endpoints when the start is at most 10¹⁴. Thus the earlier 22-gap ceiling improves to **21 gaps in this finite range**. Checking for an intervening prime is unnecessary because each surviving candidate has a composite listed endpoint.

For each direction the wheel through 29 has 6,240 permitted classes mod 6,469,693,230. Starting at 501, the interval contains respectively 96,449,715 and 96,449,677 wheel candidates. Sieving through 499 leaves 77 forward and 50 reverse candidates. Trial division supplies a proper factor ≤1789 in a listed endpoint of every one; the largest first factor needed by direction is 1609 and 1789. Starts 11–500 are handled directly (they cannot be removed just for equaling a sieve prime). All arithmetic in the replay remains exact as integers below 2⁵³.

```js
function crtSweep(gs,N){
 const offset=[0];for(const x of gs)offset.push(offset.at(-1)+2*x);
 const ps=[];for(let p=2;p<=500;p++)if(!ps.some(q=>p%q===0))ps.push(p);
 const A=ps.map(p=>{let x=new Uint8Array(p).fill(1);for(const d of offset)x[(p-d%p)%p]=0;return x});
 let R=[0],W=1;const split=10;
 for(let k=0;k<split;k++){const p=ps[k],z=[];for(const a of R)for(let j=0,x=a;j<p;j++,x+=W)if(A[k][x%p])z.push(x);R=z;W*=p;}
 let totals=new Float64Array(ps.length+1),surv=[];
 for(const r of R){let n=r+Math.max(0,Math.ceil((501-r)/W))*W;
  for(;n<=N;n+=W){
   totals[split]++;
   let k=split;while(k<ps.length&&A[k][n%ps[k]]){totals[++k]++;}
   if(k===ps.length)surv.push(n);
  }
 }
 return {W,residues:R.length,counts:[split,...[29,31,37,41,47,53,97,199,499].map(p=>[p,totals[ps.indexOf(p)+1]])],prefix:totals[split],surv};
}
const g=[24,27,9,6,24,27,9,6,24,21,3,6,24,21,3,6,24,27,9,12,30,27];
for(const [j,G] of [g,[...g].reverse()].entries()){
 const {W,residues,prefix,surv}=crtSweep(G,10**14);
 if(W!==6469693230||residues!==6240||prefix!==[96449715,96449677][j]||surv.length!==[77,50][j])throw Error("sieve ledger");
 const O=[0];for(const h of G)O.push(O.at(-1)+2*h);
 let biggest=0;
 for(const n of [...Array.from({length:490},(_,i)=>i+11),...surv]){
   let d=2;while(d<=1789&&!O.some(o=>n+o>d&&(n+o)%d===0))d++;
   if(d>1789)throw Error("untested candidate "+n);
   if(n>500)biggest=Math.max(biggest,d);
 }
 if(biggest!==[1609,1789][j])throw Error("proper divisor ledger");
}
```

This is a finite bound and neither proves that the 21-gap length is realized nor improves the global ceiling from the 3×5×7 wheel.
