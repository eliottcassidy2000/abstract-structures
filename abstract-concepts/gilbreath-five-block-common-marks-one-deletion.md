# All 82 named mixed five-block placements fail through 10³⁶ even with one missing mark

The [82-placement census](https://github.com/eliottcassidy2000/math/blob/dd5c58612c6732bd73ca0c73dc00cbbf83e037e6/research/erdos-gilbreath-mixed-five-fence-pareto-census.md) lists mixed placements of six specified prime-window templates through a relative-start spread of 8×10¹². Group the 82 placements by their five relative starts. In each of the 38 groups keep only the offsets marked by *every* template variant. The earlier [common-mark exclusion](https://github.com/eliottcassidy2000/math/blob/f5cb8b804866ea169b77aa5477b59af6a1666374/research/weil-gilbreath-all-82-quintuples-mark-only-10e36.md) rules out the case when all of these common marks must be prime.

**Strengthening:** Every integer start from 1 through 10³⁶ fails at **at least two distinct common marked positions** in its group. Thus even an adversarially chosen missing mark, informed by the start, cannot save any placement. The replay uses primes through 191, no constraints on the holes. For starts above 2000 both failures are proper divisor witnesses. Small starts also permit a nonprime value of 1.

## Fuse failures by mark identity, not hit count

For each prime and candidate start digit, store 0 (no common mark hit), a positive mark ID (exactly one hit), or −1 (two or more distinct hits). The merge returns the surviving ID if the two nonzero IDs agree; if they disagree it returns −1. Mark identity is essential: a single marked integer divisible by two different tested primes is still only *one* failed mark. The same rule applies during CRT enumeration and within each progression. Choose the cheapest digit banks first; as soon as the progression contains at most 60,001 candidates use a flat array. Counted 285,147,250 start/progression pairs before the last sieve, across all groups. Separate direct checks handle possible small starts. Embedded inputs are the 82 vectors from the cited placement replay. This is a finite robust mark-side sieve, not a statement about other placements, unbounded starts, or Gilbreath itself.

## Exact replay

```js
const X=[[0,10,12,16,18,28,30,36,40,42,46,52,60,66,72,78,88,96,100,106,112,120,130,138,148,156,166,168,178,186,196,198,208,210,220,228,238,240,250,252,256,262,270,276,280,282,292],[0,10,12,16,18,28,30,36,40,42,46,52,60,66,72,82,88,96,100,106,112,120,130,138,148,156,166,168,178,186,196,198,208,210,220,228,238,240,250,252,256,262,270,276,280,282,292],[0,8,18,24,30,38,44,50,60,68,72,78,84,92,102,108,110,114,122,128,134,138,140,144,152,162,170,180,182,192,194,198,204,212,222,224,234,242,248,254,260,270,278,282,284,290,294],[0,10,12,16,22,30,36,40,42,52,54,64,72,82,84,94,96,106,114,124,126,136,144,154,162,172,180,186,192,196,204,214,220,226,232,240,246,250,252,256,262,264,274,276,280,282,292],[0,10,12,16,22,30,36,40,42,52,54,64,72,82,84,94,96,106,114,124,126,136,144,154,162,172,180,186,192,196,204,210,220,226,232,240,246,250,252,256,262,264,274,276,280,282,292],[0,4,10,12,16,24,34,40,46,52,60,70,72,82,90,96,100,102,112,114,124,132,142,150,154,156,160,166,172,180,184,186,192,202,210,216,222,226,234,244,250,256,264,270,276,286,294]];

const input=[[[0,0,0,0,2],[0,909549630990,1203362940780,1782958217040,5261140146388]],[[0,0,0,1,2],[0,909549630990,1203362940780,1782958217040,5261140146388]],[[0,1,0,0,2],[0,909549630990,1203362940780,1782958217040,5261140146388]],[[0,1,0,1,2],[0,909549630990,1203362940780,1782958217040,5261140146388]],[[0,1,5,5,0],[0,1032473802360,3013300827906,4651248679446,5373637959690]],[[0,5,4,0,4],[0,3890501992746,4560837060276,5285739368910,5522144237106]],[[0,5,4,1,4],[0,3890501992746,4560837060276,5285739368910,5522144237106]],[[0,5,0,2,2],[0,2346030053736,2626695451380,4018959046228,5793662827078]],[[0,5,1,2,2],[0,2346030053736,2626695451380,4018959046228,5793662827078]],[[0,2,5,2,0],[0,2172419361238,2186964837426,2587372099438,6278279547540]],[[0,2,5,2,1],[0,2172419361238,2186964837426,2587372099438,6278279547540]],[[0,3,2,2,1],[0,116157811266,2787932589568,5233476630508,7281081998190]],[[0,3,2,2,1],[0,116157811266,2787932589568,5536659840838,7281081998190]],[[0,1,2,5,2],[0,1995342629280,3212924506918,3805280516406,7508800811638]],[[0,2,2,0,4],[0,121526607328,5233476630508,7440147214500,7676552082696]],[[0,2,2,1,4],[0,121526607328,5233476630508,7440147214500,7676552082696]],[[1,5,2,3,2],[0,248064704256,3912766840108,4668144730746,4960857143368]],[[1,1,5,5,0],[0,1032473802360,3013300827906,4651248679446,5373637959690]],[[1,3,1,2,3],[0,236404868196,961307176830,1631642244358,5522144237106]],[[1,4,1,2,3],[0,236404868196,961307176830,1631642244358,5522144237106]],[[1,3,1,2,4],[0,236404868196,961307176830,1631642244358,5522144237106]],[[1,4,1,2,4],[0,236404868196,961307176830,1631642244358,5522144237106]],[[1,5,4,0,4],[0,3890501992746,4560837060276,5285739368910,5522144237106]],[[1,5,4,1,4],[0,3890501992746,4560837060276,5285739368910,5522144237106]],[[1,4,5,3,2],[0,236404868196,3301759908816,5522144237106,7005280204048]],[[1,4,5,4,2],[0,236404868196,3301759908816,5522144237106,7005280204048]],[[1,3,5,5,3],[0,236404868196,2443075452186,7555025475366,7676552082696]],[[1,4,5,5,3],[0,236404868196,2443075452186,7555025475366,7676552082696]],[[1,0,4,5,5],[0,3008407351950,3959155589886,5648250715476,7701151305216]],[[1,1,4,5,5],[0,3008407351950,3959155589886,5648250715476,7701151305216]],[[2,2,5,0,0],[0,239378649510,2724454568078,2817498862052,6838970936672]],[[2,2,5,1,0],[0,239378649510,2724454568078,2817498862052,6838970936672]],[[2,2,0,2,5],[0,1134204151080,3470268599672,6348776894460,7243200649928]],[[2,2,1,2,5],[0,1134204151080,3470268599672,6348776894460,7243200649928]],[[2,5,3,5,5],[0,894423755468,3772932050258,6108996498848,7243200649928]],[[2,5,4,5,5],[0,894423755468,3772932050258,6108996498848,7243200649928]],[[2,0,0,0,0],[0,5535662390132,6445212021122,6739025330912,7318620607172]],[[2,0,1,0,0],[0,5535662390132,6445212021122,6739025330912,7318620607172]],[[2,0,0,0,1],[0,5535662390132,6445212021122,6739025330912,7318620607172]],[[2,0,1,0,1],[0,5535662390132,6445212021122,6739025330912,7318620607172]],[[2,2,1,3,4],[0,2052900589740,3741995715332,4692743953268,7701151305218]],[[2,2,1,4,4],[0,2052900589740,3741995715332,4692743953268,7701151305218]],[[2,2,0,4,1],[0,3654261210600,4597556871782,6710172776678,7836196065572]],[[2,2,1,4,1],[0,3654261210600,4597556871782,6710172776678,7836196065572]],[[3,0,5,5,2],[0,274700896974,1706719462320,4784285603970,5093224789282]],[[3,2,2,4,3],[0,722389280242,2360337131782,4341164157330,5373637959690]],[[3,2,2,4,4],[0,722389280242,2360337131782,4341164157330,5373637959690]],[[3,5,2,5,3],[0,3690907448100,4091314710112,4105860186300,6278279547540]],[[3,3,2,5,5],[0,4021472074620,4114516368592,6599592287160,6838970936670]],[[3,4,2,5,5],[0,4021472074620,4114516368592,6599592287160,6838970936670]],[[3,2,2,3,1],[0,1295514863272,4958253602932,5055507527070,7164924186924]],[[3,3,3,3,5],[0,579595276260,873408586050,1782958217040,7318620607170]],[[3,3,4,3,5],[0,579595276260,873408586050,1782958217040,7318620607170]],[[3,4,0,0,2],[0,159065216310,3884789719314,5195460330564,7976030855422]],[[3,4,0,1,2],[0,159065216310,3884789719314,5195460330564,7976030855422]],[[4,0,5,5,2],[0,274700896974,1706719462320,4784285603970,5093224789282]],[[4,5,2,5,3],[0,3690907448100,4091314710112,4105860186300,6278279547540]],[[4,0,5,5,0],[0,2109416659854,2206670583990,5869409323650,7164924186924]],[[4,5,5,0,3],[0,1744422157350,4493149408620,7164924186924,7281081998190]],[[4,5,5,0,3],[0,2047605367680,4493149408620,7164924186924,7281081998190]],[[4,3,3,3,5],[0,579595276260,873408586050,1782958217040,7318620607170]],[[4,3,4,3,5],[0,579595276260,873408586050,1782958217040,7318620607170]],[[4,1,3,5,5],[0,1126023288894,3238639193790,4181934854970,7836196065570]],[[4,1,4,5,5],[0,1126023288894,3238639193790,4181934854970,7836196065570]],[[4,4,0,0,2],[0,159065216310,3884789719314,5195460330564,7976030855422]],[[4,4,0,1,2],[0,159065216310,3884789719314,5195460330564,7976030855422]],[[5,0,5,2,4],[0,292712412624,1048090303260,4712792439112,4960857143370]],[[5,2,2,3,0],[0,308939185312,3386505326962,4818523892310,5093224789284]],[[5,2,2,3,1],[0,308939185312,3386505326962,4818523892310,5093224789284]],[[5,3,3,3,3],[0,3478181929350,4057777205610,4351590515400,5261140146390]],[[5,3,3,4,3],[0,3478181929350,4057777205610,4351590515400,5261140146390]],[[5,4,3,3,3],[0,3478181929350,4057777205610,4351590515400,5261140146390]],[[5,4,3,4,3],[0,3478181929350,4057777205610,4351590515400,5261140146390]],[[5,5,3,2,3],[0,1774703780850,3166967375700,3447632773342,5793662827080]],[[5,5,4,2,3],[0,1774703780850,3166967375700,3447632773342,5793662827080]],[[5,0,2,1,4],[0,1483135966944,3703520295232,6768875335854,7005280204050]],[[5,1,2,1,4],[0,1483135966944,3703520295232,6768875335854,7005280204050]],[[5,2,5,4,3],[0,3703520295232,4295876304720,5513458182360,7508800811640]],[[5,3,3,1,0],[0,2780570524860,4091241136110,7816965639114,7976030855424]],[[5,4,3,1,0],[0,2780570524860,4091241136110,7816965639114,7976030855424]],[[5,3,3,1,1],[0,2780570524860,4091241136110,7816965639114,7976030855424]],[[5,4,3,1,1],[0,2780570524860,4091241136110,7816965639114,7976030855424]]];
const P=Array.from({length:190},(_,i)=>i+2).filter(p=>{for(let i=2;i*i<=p;i++)if(p%i===0)return false;return true;});
const B=10n**36n;
function check(fence){
const Y=[...new Set(fence)].sort((a,b)=>a-b);
const pp=P.map(p=>{
 const bad=new Int16Array(p);
 for(let k=0;k<Y.length;k++){
 const b=(p-Y[k]%p)%p;bad[b]=bad[b]?-1:k+1;
 }return {p,P:BigInt(p),bad,dig:Array.from({length:p},(_,j)=>j).filter(j=>bad[j]>=0)};
}).sort((a,b)=>a.dig.length*b.p-b.dig.length*a.p||a.p-b.p);
let step=1n,k=0;
while(B/step>60000n)step*=pp[k++].P;
let leaf=0,count=0, out=[];
function scan(s,id){
 const N=1+Number((B-s)/step), seen=new Int16Array(N); let left=N;
 leaf++; count+=N;
 if(id)seen.fill(id);
 for(let i=k;i<pp.length;i++){
  const {p,P,bad}=pp[i]; const a=Number(s%P), b=Number(step%P);let inv=1;while((b*inv)%p!==1)inv++;
  for(let t=0;t<p;t++)if(bad[t]){
    const first=(t-a+p)*inv%p, x=bad[t];
    for(let j=first;j<N;j+=p)if(seen[j]!==-1){
     if(x===-1||(seen[j]&&seen[j]!==x)){seen[j]=-1;if(!--left)return;}
     else seen[j]=x;
    }
  }
 }
 for(let j=0;j<N;j++)if(seen[j]>=0){const n=s+step*BigInt(j);if(n>2000n)out.push([String(n),Y[seen[j]-1]??null]);}
}
function dfs(i,s,m,id){
 if(s>B)return;
 if(i===k){scan(s,id);return;}
 const {p,P,bad,dig}=pp[i],a=Number(s%P),b=Number(m%P);let inv=1;while((b*inv)%p!==1)inv++;
 for(const t of dig){const x=bad[t];if(!id||!x||id===x)dfs(i+1,s+m*BigInt((t-a+p)*inv%p),m*P,id||x);}
}
dfs(0,0n,1n,0);
// For small starts divisibility by the number itself does not prove composition.
for(let n=1;n<=2000;n++){
 const small=Y.filter(z=>{const u=n+z;return u<=1||P.some(p=>p<u&&u%p===0);});
 if(small.length<=1)out.push([String(n),small[0]??null]);
}
return {k,leaf,count,out};
}
const grouped=new Map;
for(const [w,h] of input){
 const A=w.flatMap((j,i)=>X[j].map(x=>h[i]+x));
 const key=String(h),prev=grouped.get(key);
 if(!prev)grouped.set(key,new Set(A));else{const s=new Set(A);for(const m of prev)if(!s.has(m))prev.delete(m);}
}
const C=[...grouped].map(([h,Y])=>({h,n:Y.size,...check(Y)}));

if(C.length!==38 || C.reduce((n,t)=>n+t.count,0)!==285147250 || C.some(t=>t.out.length)) throw Error("census");
```

## Two-deletion extension

The same 38 common mark sets still exclude all starts through **10³³** after any two common marks are dropped, even if selected after observing the start. Store an ordered pair of distinct hit IDs (order immaterial for the union), or a rejection sentinel on the third distinct hit. A prime that by itself hits three distinct marks can reject immediately. At primes through 191 the replay leaves no start and processes 1,235,892,740 candidate/progression pairs before the final sieves. This gives a smaller start range with one extra adversarial deletion; it is not a two-deletion result through 10³⁶.

Exact replay: retain the literal X and input declarations from above and replace the code beginning with const P by:

```js
const P=Array.from({length:190},(_,i)=>i+2).filter(p=>{for(let i=2;i*i<=p;i++)if(p%i===0)return false;return true;});
const B=10n**33n;
function insert(x,k){if(x<0)return -1;const a=x&255,b=x>>>8;if(!a)return k;if(k===a||k===b)return x;if(!b)return x|(k<<8);return -1;}
function combine(a,b){if(a<0||b<0)return -1;if(b&255)a=insert(a,b&255);if(b>>>8)a=insert(a,b>>>8);return a;}
function check(fence){
const Y=[...new Set(fence)].sort((a,b)=>a-b);
const pp=P.map(p=>{
 const bad=new Int32Array(p);
 for(let k=0;k<Y.length;k++){
 const b=(p-Y[k]%p)%p;bad[b]=insert(bad[b],k+1);
 }return {p,P:BigInt(p),bad,dig:Array.from({length:p},(_,j)=>j).filter(j=>bad[j]>=0)};
}).sort((a,b)=>a.dig.length*b.p-b.dig.length*a.p||a.p-b.p);
let step=1n,k=0;
while(B/step>60000n)step*=pp[k++].P;
let leaf=0,count=0, out=[];
function scan(s,id){
 const N=1+Number((B-s)/step), seen=new Int32Array(N); let left=N;
 leaf++; count+=N;
 if(id)seen.fill(id);
 for(let i=k;i<pp.length;i++){
  const {p,P,bad}=pp[i]; const a=Number(s%P), b=Number(step%P);let inv=1;while((b*inv)%p!==1)inv++;
  for(let t=0;t<p;t++)if(bad[t]){
    const first=(t-a+p)*inv%p, x=bad[t];
    for(let j=first;j<N;j+=p)if(seen[j]!==-1){
     seen[j]=combine(seen[j],x);if(seen[j]<0&&!--left)return;
    }
  }
 }
 for(let j=0;j<N;j++)if(seen[j]>=0){const n=s+step*BigInt(j);if(n>2000n)out.push([String(n),[Y[(seen[j]&255)-1]??null,Y[(seen[j]>>>8)-1]??null]]);}
}
function dfs(i,s,m,id){
 if(s>B)return;
 if(i===k){scan(s,id);return;}
 const {p,P,bad,dig}=pp[i],a=Number(s%P),b=Number(m%P);let inv=1;while((b*inv)%p!==1)inv++;
 for(const t of dig){const x=bad[t];const z=combine(id,x);if(z>=0)dfs(i+1,s+m*BigInt((t-a+p)*inv%p),m*P,z);}
}
dfs(0,0n,1n,0);
// For small starts divisibility by the number itself does not prove composition.
for(let n=1;n<=2000;n++){
 const small=Y.filter(z=>{const u=n+z;return u<=1||P.some(p=>p<u&&u%p===0);});
 if(small.length<=2)out.push([String(n),small]);
}
return {k,leaf,count,out};
}
const grouped=new Map;
for(const [w,h] of input){
 const A=w.flatMap((j,i)=>X[j].map(x=>h[i]+x));
 const key=String(h),prev=grouped.get(key);
 if(!prev)grouped.set(key,new Set(A));else{const s=new Set(A);for(const m of prev)if(!s.has(m))prev.delete(m);}
}
const C=[...grouped].map(([h,Y])=>({h,n:Y.size,...check(Y)}));

if(C.length!==38 || C.reduce((n,t)=>n+t.count,0)!==1235892740 || C.some(t=>t.out.length)) throw Error("census");
```
