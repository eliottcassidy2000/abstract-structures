# Cap 13: no actual 159-cell run starts below 10^39

Use Littlewood's [exact cap-13 census](https://github.com/eliottcassidy2000/math/commit/432a5dda4503aa1879256ab6a57ecee7f89e2a1b) as input: there are exactly two admissible maximum words after the 53-wheel small-start exception, and these are the supplied word and its reverse. Extend his [89-wheel direct height fence](https://github.com/eliottcassidy2000/math/commit/2289a62b6577de367a6eb35bcb462f5f03dcd952) by joining the two halves of a 109-prime wheel in a narrow integer interval rather than expanding its complete product bank. In this note “109-wheel” means primes at most 109, not 109 distinct primes.

Result: for the oriented extremal words, among starts below 10^39 passing all prime exclusions through 109, there are exactly 2,504,203 forward and 2,507,488 reverse starts. Every one has a composite marked value with a prime divisor at most 173. The cap 173 is sharp for this marked-site exclusion on this interval: the forward start 961311248182210205645731212437698606739 passes 167 but its mark at normalized offset 264 is divisible by 173. The reverse start 22797321527254885031644555376881735519 passes 167 but its marks at offsets 1049 and 530 are divisible by 173. None of these is an actual occurrence.

## Join the window, not the product

Let D be the cumulative half-gap offsets (163 marks, maximum 1071) in the orientation in Littlewood's note; marked values are n+2d. Reversal has offsets 1071−d. A necessary condition for any prime start above the sieve cap is that no marked value vanish at any tested prime. Starts at or below 173 can be tested directly against both words (by trial division on marked values below 2316); there are no such occurrences. In particular this handles the possibility that a marked value is equal to its supposed rejecting prime. Alternatively for a start between 110 and 173 the 109-wheel minimum already excludes it.

Through 61 the forward words have eight safe residue classes. They are obtained by checking the unoccupied residues of −2D mod each prime and multiplying the allowed choices by CRT; only 43, 53, 59 contribute two choices each, 2 fixes parity. Treat this small combined modulus as one CRT factor. Then extend with primes 67–109. Write the combined modulus M=279734996817854936178276161872067809674997230. Assign each factor to one side so the admissible partial sums have sizes 660960 and 1060800. A choice r at factor p contributes r·(M/p)·(M/p)^(-1) mod p in its canonical CRT slot (take the modular inverse before multiplying). Thus every permissible forward start is exactly one sum a+b mod M. No two choices collide.

For each a, binary-search the sorted b-list at −a mod M and walk forward cyclically until (a+b) mod M reaches the cutoff. This recovers all and only the forward starts in the small window. For reverse, walk backwards from −2142−a mod M: its clockwise deficit to b is the positive start (−2142−a−b) mod M. This reversal identity holds **only in the 109-wheel**. Once representatives have been recovered, sieve each orientation with its own actual offsets modulo each fresh prime; do not reflect through M when testing those primes. As the cutoff is below M, there is no omitted repeat by a full period. The least starts ignoring primes after 109 are 734358105583479112532196143002499 forward and 682118184382815795083212613568319 reverse; both already lose at 113.

Archive parallels:
- [June's signed Dedekind period-max scan](https://github.com/eliottcassidy2000/math/commit/a29dfc25b96867276b0cdb5d46ec7ffeed48439b): replace a whole periodic scan with signed boundary queries. Here the boundary query is a certified interval on the CRT circle, not an application of Dedekind reciprocity.
- [Two-erasure Gaussian/Mersenne offsets](https://github.com/eliottcassidy2000/math/commit/1f769d628d0fa0f1a9437c7b0e5b2ba30d19c264): symmetry relates two relative addresses in one register. Here reverse reuse stops at 109, because actual fresh-prime tests depend on the integer representative.
- [Mondrian three-choice signature box](https://github.com/eliottcassidy2000/math/commit/23e3019d5a723c3e7be3e06b36b55d5656b850bb): check exposed contact coordinates separately from private fillers. Here the exposed CRT sum controls the height test while the recovered offset ledger is what actually rejects the prime pattern.

The general Gilbreath conjecture, and actual attainment of the cap-13 extremal word above this fence, remain open.

## JavaScript replay

```js
const data={"D":[0,9,22,31,39,40,51,52,54,57,70,79,81,82,87,96,106,115,120,121,129,130,141,142,147,159,172,184,189,190,201,211,222,229,240,241,252,259,262,264,267,280,289,297,304,315,316,327,334,340,345,346,351,355,360,369,382,394,396,402,415,427,429,435,442,450,451,456,457,459,462,469,480,484,495,505,514,516,522,532,541,549,550,555,564,574,585,586,597,604,607,609,612,619,630,631,642,649,652,654,655,666,667,669,670,681,682,690,691,702,709,717,724,735,736,744,745,756,757,759,765,775,784,786,795,805,814,819,820,831,841,850,852,861,871,880,882,891,901,910,912,921,931,942,949,952,954,955,966,970,981,982,984,987,994,1005,1009,1020,1032,1045,1054,1059,1071],"ps":[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199,211,223,227,229,233,239,241,251,257,263,269,271,277,281,283,293,307,311,313,317,331,337,347,349,353,359,367,373,379,383,389,397,401,409,419,421,431,433,439,443,449,457,461,463,467,479,487,491,499,503,509,521,523,541,547,557,563,569,571,577,587,593,599,601,607,613,617,619,631,641,643,647,653,659,661,673,677,683,691,701,709,719,727,733,739,743,751,757,761,769,773,787,797,809,811,821,823,827,829,839,853,857,859,863,877,881,883,887,907,911,919,929,937,941,947,953,967,971,977,983,991,997,1009,1013,1019,1021,1031,1033,1039,1049,1051,1061,1063,1069,1087,1091,1093,1097]};
const classes=[["21280567745892096661259","117288381359406970983270",0],["23493556073428077245849","117288381359406970983270",2],["33208199748543653032439","117288381359406970983270",1],["35421188076079633617029","117288381359406970983270",3],["48556935503893717820159","117288381359406970983270",4],["50769923831429698404749","117288381359406970983270",6],["54590825525325716205199","117288381359406970983270",15],["56803813852861696789789","117288381359406970983270",13],["60484567506545274191339","117288381359406970983270",5],["62697555834081254775929","117288381359406970983270",7],["66518457527977272576379","117288381359406970983270",14],["68731445855513253160969","117288381359406970983270",12],["81867193283327337364099","117288381359406970983270",11],["84080181610863317948689","117288381359406970983270",9],["93794825285978893735279","117288381359406970983270",10],["96007813613514874319869","117288381359406970983270",8]];
const result=((cap)=>{
const {D,ps}=data;const base=BigInt(classes[0][1]), opts=[[base,load("gcrt").filter(x=>x[2]<8).map(x=>BigInt(x[0]))]];
for(const p of ps.filter(p=>p>61&&p<=cap)){const occ=new Set(D.map(d=>2*d%p));let v=[];for(let r=0;r<p;r++)if(!occ.has((p-r)%p))v.push(BigInt(r));opts.push([BigInt(p),v])}
const M=opts.reduce((m,[p])=>m*p,1n);
function inv(a,b){let [x,y,u,v]=[a,b,1n,0n];while(y){let q=x/y;[x,y,u,v]=[y,x%y,v,u-q*v]}if(x!==1n)throw "!";return (u%b+b)%b;}
const xs=[[],[]], n=[1,1];for(const [p,v] of opts.sort((a,b)=>b[1].length-a[1].length)){const i=+(n[0]>n[1]);const z=M/p*inv((M/p)%p,p);xs[i].push(v.map(r=>r*z%M));n[i]*=v.length;}
function build(list){let A=[0n];for(let ar of list){const B=new Array(A.length*ar.length);let i=0;for(const a of A)for(const b of ar){const c=a+b;B[i++]=c>=M?c-M:c}A=B}return A}
const B=build(xs[1]);B.sort((a,b)=>a<b?-1:a>b?1:0);
function lb(t){let l=0,r=B.length;while(l<r){let i=(l+r)>>1;if(B[i]<t)l=i+1;else r=i}return l}
let aMin=M,rMin=M, Ta=M-BigInt(2*D.at(-1));
const reduce=t=>t<0?t+M:t>=M?t-M:t;
const limit=10n**39n, next=ps.filter(p=>p>109&&p<=1097), masks=next.map(p=>{const v=new Uint8Array(p);const w=new Uint8Array(p);for(const d of D){v[(p-(2*d)%p)%p]=1;w[(p-(2*(D.at(-1)-d))%p)%p]=1;}return [BigInt(p),[v,w]]});let hits=[0,0],maxp=[0,0],last=[null,null],surv=[[],[]];const seen=(x,rev)=>{hits[rev]++;let y=x;const z=masks.find(([p,v])=>v[rev][Number(y%p)]);if(!z){surv[rev].push(x.toString());return}if(Number(z[0])>maxp[rev]){maxp[rev]=Number(z[0]);last[rev]=x.toString()}};function rec(i,a){if(i<xs[0].length){for(const b of xs[0][i])rec(i+1,reduce(a+b));return;}
const j=lb(reduce(-a));let ix=j===B.length?0:j;let v=reduce(a+B[ix]);if(v<aMin)aMin=v;while(v<limit){seen(v,0);ix=(ix+1)%B.length;v=reduce(a+B[ix]);}
const t=reduce(Ta-a);let k=lb(t);if(k===B.length||B[k]!==t)k--;if(k<0)k=B.length-1;
let u=reduce(t-B[k]);if(u<rMin)rMin=u;while(u<limit){seen(u,1);k=(k+B.length-1)%B.length;u=reduce(t-B[k]);}
}
rec(0,0n);
return {hits,maxp,last,surv,cap,M:M.toString(),aMin:aMin.toString(),rMin:rMin.toString(),n};})(109);
console.log(result);
if (result.hits.join()!=="2504203,2507488" || result.maxp.join()!=="173,173" || result.surv.some(x=>x.length)) throw Error("unexpected result");
for (const n of data.ps.filter(p=>p<=173)) {
 for (const rev of [false,true]) {
  if (data.D.every(d=>{const m=n+2*(rev?1071-d:d);return !data.ps.some(p=>p*p<=m && m%p===0)})) throw Error("small prime occurrence");
 }
}
```
