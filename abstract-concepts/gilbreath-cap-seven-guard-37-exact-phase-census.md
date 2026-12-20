# All 96 small-factor adjacency phases of the cap-seven nine-run

For the word `765154515673`, the sharp maximum-factor cutoff for an adjacency guard is 37, as in [Weil's six-word audit](https://github.com/eliottcassidy2000/math/blob/6f185045408174bb8ceb852aa5e2e1daa2de453e/research/weil-gilbreath-six-record-tapes-sharp-adjacency-guards.md) and [Neményi's full length-nine census](https://github.com/eliottcassidy2000/math/blob/3feae4688be214d1690e5ca62de678b0bd87ce4d/research/nemenyi-gilbreath-cap-seven-nine-residue-guard-frontier.md). Here the new result is the exhaustive phase census: **96** odd CRT classes modulo **7,420,738,134,810** guard all 43 unmarked even offsets while touching none of the 13 marked offsets. Their least positive representatives range from 10,210,625,813 to 7,300,270,399,313. Reflection of the marked template gives the same count by the bijection n ↦ −110−n on phase classes.

Through 31 the optimal outcome is exactly one unguarded hole, achieved by 47 phase tuples. The full deficit histogram (missing holes → phase tuples) is
```
{"1":47,"2":2491,"3":37314,"4":275702,"5":1139965,"6":2659478,"7":3462657,"8":2402039,"9":828493,"10":128894,"11":6920}
```
A separate thirteen-hole obstruction suffices to rule out 31. Its offsets are `6, 8, 20, 24, 44, 50, 54, 60, 80, 84, 96, 98, 108`. Its attainable unions through 31 contain every twelve-element deletion, but not the whole thirteen-element set. This is inclusion-minimal, not a claim of minimum cardinality among all obstructions.

At prime 37, the successful extensions by start residue are
```
{"3":4,"13":31,"14":3,"15":2,"17":7,"20":2,"27":13,"29":2,"30":3,"31":29}
```
A single 37-phase can hit at most two even offsets in a span of 110, since such offsets in the same residue class differ by a multiple of 74. Thus only the one- and two-hole deficits through 31 can give full guards. The all-phase census resolves that two-sided cutoff without assuming greedy phase alignment.

## Bounded primality test of the guarded starts

The 96 forward progressions give exactly **12,937** positive starts up through (10^{15}). Screening the marked sites by primes through 997 leaves three, and all have explicit composite marks. These are proper divisors, not equalities to a prime:

| Start | Mark offset | Divisor | Quotient |
|---:|---:|---:|---:|
| 30842189981783 | 48 | 1201 | 25680424631 |
| 240793006558613 | 48 | 2909 | 82775182729 |
| 673247159869793 | 104 | 1381 | 487506994837 |

There is **no all-prime start up through (10^{15}) in these forward classes**. This is not an exclusion of all starts of this word, nor of its reverse. The existing actual run at 591,027,781,433 uses a different phase and needs a large factor at offset +6.

## Replay

```js
const Z=[0,14,26,36,38,48,56,66,68,78,90,104,110], H=[2,4,6,8,10,12,16,18,20,22,24,28,30,32,34,40,42,44,46,50,52,54,58,60,62,64,70,72,74,76,80,82,84,86,88,92,94,96,98,100,102,106,108];
const P=[2,3,5,7,11,13,17,19,23,29,31,37];
const run=(z,H)=>{
 const P=[2,3,5,7,11,13,17,19,23,29,31,37];
 const bank=P.map(p=>Array.from({length:p},(_,r)=>r).filter(r=>z.every(a=>(a+r)%p)).map(r=>{let a=0,b=0;H.forEach((h,i)=>{if((h+r)%p===0){if(i<24)a|=1<<i;else b|=1<<(i-24);}});return {r,a,b};}));
 const allA=(1<<24)-1,allB=(1<<(H.length-24))-1;const pop=x=>{x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24;};
 const hist={},miss={},by37={},guard=[];let count=0;
 const phase=[];
 function go(j,a,b){
 if(j!==11){for(const q of bank[j]){phase[j]=q.r;go(j+1,a|q.a,b|q.b);}return;}
 const x=allA^a,y=allB^b,k=pop(x)+pop(y);
 hist[k]=(hist[k]||0)+1;
 if(k>2)return;
 const offsets=H.filter((_,i)=>i<24?(x>>i&1):(y>>(i-24)&1));
 const key=offsets.join(',');miss[key]=(miss[key]||0)+1;
 for(const t of bank[11])if(!(x&~t.a)&&!(y&~t.b)){
  count++;by37[t.r]=(by37[t.r]||0)+1;guard.push([...phase,t.r]);
 }
 }
 go(0,0,0);return {hist,miss,by37,count,guard};
};
const x=run(Z,H);
if(x.count!==96||JSON.stringify(x.hist)!=="{\"1\":47,\"2\":2491,\"3\":37314,\"4\":275702,\"5\":1139965,\"6\":2659478,\"7\":3462657,\"8\":2402039,\"9\":828493,\"10\":128894,\"11\":6920}")throw Error("phase count");
const core=[6,8,20,24,44,50,54,60,80,84,96,98,108];
let unions=new Set([0]);
for(const p of P.slice(0,-1)){
 const A=Array.from({length:p},(_,i)=>i).filter(r=>Z.every(z=>(z+r)%p));
 const W=new Set(A.map(r=>core.reduce((m,h,i)=>(r+h)%p?m:m|1<<i,0)));
 unions=new Set([...unions].flatMap(m=>[...W].map(w=>m|w)));
}
const full=(1<<core.length)-1;
if(unions.size!==4405||unions.has(full)||!core.every((_,i)=>unions.has(full^(1<<i))))throw Error("core");
const bank=x.guard.map(B=>{
 let a=0,M=1;P.forEach((p,i)=>{while(a%p!==B[i])a+=M;M*=p;});
 if(M!==7420738134810||Z.some(h=>P.some(p=>(a+h)%p===0))||H.some(h=>P.every(p=>(a+h)%p)))throw Error("CRT");
 return a;
});
if(new Set(bank).size!==96)throw Error("duplicate");
const primes=[];for(let p=2;p<=997;p++)if(primes.every(q=>q*q>p||p%q))primes.push(p);
let total=0, res=[];
for(const a of bank)for(let n=a;n<=1e15;n+=7420738134810){
 total++;if(primes.every(p=>Z.every(h=>(n+h)%p)))res.push(n);
}
if(total!==12937||JSON.stringify(res.sort((a,b)=>a-b))!=="[30842189981783,240793006558613,673247159869793]")throw Error("sieve");
for(const [n,h,p,q] of [[30842189981783,48,1201,25680424631],[240793006558613,48,2909,82775182729],[673247159869793,104,1381,487506994837]])
 if(!res.includes(n)||!Z.includes(h)||p*q!==n+h||p<=1||q<=1)throw Error("composite certificate");
console.log({classes:x.count, hist:x.hist, by37:x.by37, total, residual:res});
```

## Three archive transfers
- [Knight-frame forcing](https://github.com/eliottcassidy2000/math/blob/0fba6c30eeeec05e4c6f3ec5002349c8f9fa1bc3/05-knowledge/results/chessboard_weave_20261006.md): a local forbidden configuration can be checked without carrying the full board. The exact analogue is the thirteen-offset core, whose every one-hole deletion passes.
- [Hexagonal covering via an arithmetic lift](https://github.com/eliottcassidy2000/math/blob/b2849466d4a750a087ce49b87868e6166cce14b4/05-knowledge/hypotheses/HYP-3704-three-routes-to-the-zeta6-covering-radius.md): moving the gap problem to a quotient suggests separating geometry of the omitted offsets from the actual height sweep. Here the CRT lifts are exact; the archive's broader covering question is not invoked.
- [Fixed-Hamilton-path staircase](https://github.com/eliottcassidy2000/math/blob/c81ebafa90713acb2c8c7dca53184c89490f6f94/07-reflections/two-models-staircase-recursion.md): retaining the marked order makes strip-by-strip induction possible. Here retaining the named hole mask makes the twelve prime layers composable; a deficit count alone does not tell whether 37 can close it.
