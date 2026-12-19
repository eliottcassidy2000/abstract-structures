# A threshold at cut 204 fails globally, and an exact mixed-erasure menu

All results here are for finite Gilbreath information models, not statements about the actual primes beyond the tested data. Start with endpoint 3 and positive half-gaps at most 36, matching their true residues mod 8. An append updates the right diagonal by z[0]=gap and z[j+1]=|old[j]-z[j]|. The prepended wall 1 remains 1 through a startup if each new off-wall tip is at most 1. A bad tape is a tape with a startup tip greater than 1.

## Seven measured colors: cut 204 is the first upper-threshold break after cut 5

Combining the [first 84 cuts](https://github.com/eliottcassidy2000/math/blob/76fb5f7c6b5d15bd09ffb992b6f883fa5f02a555/research/gilbreath-single-upper-threshold-all-first-84-sites.md) with the exact test here, all cuts 5–203 certify the depth-86 startup using the threshold “endpoint < true endpoint + 16”. For cuts 85–86, the positive excess at cut 5 cannot decrease before these cuts: the true half-gaps are their least positive representatives mod 8 there. For 87–203 the minimum endpoint excess of any bad history consistent with the measurements available at that cut is exactly 16.

At cut 204 this threshold fails, even with every later measured color supplied. In the true half-gap tape modify only the following append indices (index 1 is the gap 3 to 5):

| append | true half-gap | replacement |
|---:|---:|---:|
| 1 | 1 | 9 |
| 204 | 9 | 1 |
| 205 | 1 | 9 |
| 206 | 2 | 10 |
| 207 | 3 | 11 |
| 208 | 1 | 9 |
| 209 | 3 | 11 |
| 210 | 2 | 10 |
| 211 | 1 | 9 |
| 212 | 2 | 10 |

The first tip is 9. At cut 204 the endpoint is the true endpoint 1277, so the altered tape passes the threshold. At append 213 the complete right diagonal through depth 86 agrees in integers. Continue with every original later half-gap: the retained diagonal stays identical. This witness is not a competing sequence of consecutive primes; it only has to pass the seven-color and selected-threshold observations. The endpoint excess after splice is 128, not zero; confusing endpoint equality with diagonal equality would miss the counterexample. Failure at 204 does not imply failure at every later cut.

The exhaustive minimization keeps just the least endpoint excess per (integer right diagonal, historical-bad flag), since every next-gap choice and off-wall observation depends only on the diagonal. For the cut-204 witness, freeze the accumulated excess at that cut but continue moving the diagonal.

## Nine measured colors: all failed subsets admit integer splices

The [original mixed menu](https://github.com/eliottcassidy2000/math/blob/ba02fce4b8c7bcc02b84be5135962f84b9fa0327/research/gilbreath-startup-mixed-erasure-menu-exact.md) has seven optional wheel-primality sites 8,10,14,16,17,19,22 (trial primes through 47), and the two bits at append 29, depth 13, masks 2 and 4. A separate optional comparison is “endpoint after append 5 < 32”, from the [threshold analysis](https://github.com/eliottcassidy2000/math/blob/d7d9408cbfc2f941c2c34be798e714842774d9de/research/hadamard-gilbreath-one-upper-bit-no-primality.md).

The exact minimum menu sizes for zero, one, two, and three flagged losses become **1, 5, 7, 9**, with respectively **1, 7, 3, 2** optimal choices. Four losses cannot be tolerated even with all ten observations. The threshold alone accepts the genuine tape and rejects every bad history, so the positive-loss costs are exactly one plus the old costs with one fewer loss. The extra point here is that **every** failing retained subset in either menu already admits a bad history whose full retained depth-83 diagonal is the genuine diagonal at append 84. Thus later matching colors cannot rescue these subsets in the model. The scan tracks all observation subsets as flags and ORs them at merge. Flagging the history separately prevents losing genuine violations upon splice.

## Replays (JavaScript)

```js

function mixed(withThreshold,end=100,extraSites=[],extraBits=[]){
const sites=[8,10,14,16,17,19,22,...extraSites].sort((a,b)=>a-b),bits=[[29,13,2],[29,13,4],...extraBits],C=sites.length+bits.length+(withThreshold?1:0),B=2**C,full=(1n<<BigInt(B))-1n,kill=Array(C).fill(0n);
const p=[],sv=new Uint8Array(10000);for(let v=2;p.length<end+2;v++)if(!sv[v]){p.push(v);for(let j=v*v;j<sv.length;j+=v)sv[j]=1;}
for(let b=0;b<B;b++)for(let i=0;i<C;i++)if(b>>i&1)kill[i]|=1n<<BigInt(b);
const ps=[3,5,7,11,13,17,19,23,29,31,37,41,43,47],T=83;
const step=(d,u)=>{let z=[u];for(let j=0;j<Math.min(d.length,T);j++)z.push(Math.abs(d[j]-z[j]));return z;};
let a=[],live=[{d:[],p:3,b:false,m:full}],hi=0n,lo=0n,pl=[];
for(let n=1;n<=end;n++){
 a=step(a,(p[n+1]-p[n])/2);const next=new Map(),idx=sites.indexOf(n);
 for(const {d,p:pp,b,m} of live)for(let u=a[0]&7||8;u<=36;u+=8){
  const f=step(d,u);
  if(f.some((v,j)=>j&&j<=9&&j!==n-1&&((v^a[j])&7)))continue;
  const p=pp+2*u,q=n<sites.at(-1)?p:0;let z=m;
  if(idx>=0&&ps.some(l=>l!==p&&p%l===0))z&=~kill[idx];
  for(let k=0;k<bits.length;k++)if(n===bits[k][0]&&((f[bits[k][1]]^a[bits[k][1]])&bits[k][2]))z&=~kill[sites.length+k];
  if(withThreshold&&n===5&&p>=32)z&=~kill[C-1];
  const bad=b||(n<=84&&f.at(-1)>1),key=String.fromCharCode(...f)+'|'+q+'|'+Number(bad);
  const old=next.get(key);
  if(old)old.m|=z;else next.set(key,{d:f,p:q,b:bad,m:z});
 }
 live=[...next.values()];
 if(n>=84){let h=0n,l=0n;for(const x of live)if(x.b){h|=x.m;if(x.d.every((v,j)=>v===a[j]))l|=x.m;}if(n===84)hi=h;lo|=l;pl.push([n,h.toString(16),lo.toString(16)]);}
}
const names=[...sites,...bits.map(a=>a.join(':')),...(withThreshold?['p5<32']:[])],dec=b=>names.filter((_,i)=>b>>i&1),o=(bad,mask)=>Number((bad>>BigInt(mask))&1n);
function optimize(bad){
const memo=new Map();
function pass(b,e){if(!e)return !o(bad,b);const key=b+'|'+e;if(memo.has(key))return memo.get(key);let ok=true;if(!b)ok=!o(bad,b);else for(let k=b;k;k&=k-1)if(!pass(b^(k&-k),e-1)){ok=false;break;}memo.set(key,ok);return ok;}
return Array.from({length:5},(_,e)=>{let min=C+1,opts=[];for(let b=0;b<B;b++){const s=dec(b);if(s.length>min||!pass(b,e))continue;if(s.length<min){min=s.length;opts=[];}opts.push(s);}return [e,min,opts.length,opts.slice(0,15)];});
}
return {C,high:optimize(hi),low:optimize(lo),same:hi===lo,first:pl.find(x=>x[2]===hi.toString(16))?.[0],trace:pl.map(([n,h,l])=>[n,h===hi.toString(16),h===l])};
}

function thresholds(N=400,L=7,R=86){
const p=[],c=new Uint8Array(42000);for(let v=2;p.length<N+2;v++)if(!c[v]){p.push(v);for(let j=v*v;j<c.length;j+=v)c[j]=1;}
const step=(a,u)=>{const b=[u];for(let j=0;j<Math.min(a.length,R);j++)b.push(Math.abs(a[j]-b[j]));return b;};
let data=[],live=[{d:[],bad:false,h:0,s:''}],records=[],zero=null,window=[];
for(let n=1;n<=N;n++){
 const u0=(p[n+1]-p[n])/2;data=step(data,u0);
 const next=new Map();
 for(const {d,bad,h,s} of live)for(let u=u0&7||8;u<=36;u+=8){
  const f=step(d,u);if(f.some((v,j)=>j>0&&j<=L&&j!==n-1&&((v^data[j])&7)))continue;
  const b=bad||(n<=R+1&&f.at(-1)>1),key=String.fromCharCode(...f)+Number(b),old=next.get(key),r=h+(u-u0)/8;
  if(!old||old.h>r)next.set(key,{d:f,bad:b,h:r,s:s+String.fromCharCode(u)});
 }
 live=[...next.values()];
 if(n>=R+1){
   let l=Infinity,rejoin=Infinity,x=null;
   for(const v of live)if(v.bad){l=Math.min(l,v.h);if(v.d.every((z,j)=>z===data[j])&&v.h<rejoin){rejoin=v.h;x=v;}}
   if(n>=87)records.push([n,p[n+1],u0,l,rejoin]);
   if(l<=0&&window.length===0)window.push(n);
   if(rejoin<=0){zero={n,diff:rejoin,gaps:Array.from(x.s,y=>y.charCodeAt(0)),mark:p[n+1]};break;}
 }
}
return {records,zero,firstLocalNo:window[0]};
}
console.log(mixed(false,84));
console.log(mixed(true,84));
console.log(thresholds(204,7,86).records);
```
