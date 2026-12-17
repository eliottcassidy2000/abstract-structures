# At the mod-12 erasure optimum, the first gate must use one prime

For zero, one, two or three flagged erasures, let the read budget be respectively 6, 7, 8 or 9, with no rereads. At the full coefficient palette the exact set of viable first queries is **the three mod-2 tests and the four mod-3 tests**. No mod-4 leaf, mod-6 mixed panel or mod-12 cell can start a shortest strategy. All seven still work at the relevant minimum coefficient heights 1, 2, 3 and 6. In particular this classifies the opener, rather than only attaining one strategy or repeating the budget.

See the [joint erasure frontier](https://github.com/eliottcassidy2000/abstract-structures/blob/7cb60056a3db567e2c2931b25dea545fd7b45333/research/project03-mod12-adaptive-erasure-height-frontier.md) for the state recurrence, clean lower bound, and historical sources, and the [independent noisy frontier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/302a37a4192868d9a164438904cf97d114581cca/sources/project03-mod12-adaptive-coefficient-height-noisy-frontier.md) for the silent-error budgets (not addressed here). The result does not classify later gates or transfer to the Lean angle.

Exact replay: the nested loops enumerate d in [2,3,4,6,12], and the first seven distinct masks are precisely the three and four local classes. Force index I at the initial state. If the adversary erases it, the next state has X nonempty and the forcing guard drops away. The truthful branches have smaller S and likewise are not forced. Full height rules out the other 42 first gates at all smaller heights, so only seven winning checks at the actual minimum heights are then needed.

```js
function win(H,e,K,I){
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a), P=new Map(), m=12;
for(let x=0;x<m;x++)for(let y=0;y<m;y++)if(gcd(gcd(x,y),m)===1){ const a=Math.min(...[1,5,7,11].map(c=>m*(c*x%m)+c*y%m));P.set(a,[Math.floor(a/m),a%m]);}
const R=[...P.values()], M=new Set();
for(const d of [2,3,4,6,12])for(let a=-H;a<=H;a++)for(let b=-H;b<=H;b++)if(gcd(gcd(a,b),d)===1)M.add(R.reduce((m,[x,y],i)=>(x*a+y*b)%d===0?m|(1<<i):m,0));
const A=[...M],B=A.map((a,i)=>1n<<BigInt(i)); const memo=new Map();let calls=0;
const pop=a=>{let n=0;while(a){++n;a&=a-1}return n};
function f(S,X,e,k){if(!(S&S-1))return true;if(k<=e||pop(S)>2**(k-e))return false;
const id=(X<<32n)|BigInt(S*256+16*e+k);
if(memo.has(id))return memo.get(id);calls++;
const L=[];
for(let i=0;i<A.length;i++){if(X&B[i]||S===(1<<24)-1&&X===0n&&i!==I)continue;const a=S&A[i],b=S^a;if(a&&b)L.push([i,a,b,Math.max(pop(a),pop(b))]);}
L.sort((x,y)=>x[3]-y[3]);
for(const [i,a,b,z] of L)if(z<=2**(k-1-e)&&f(a,X,e,k-1)&&f(b,X,e,k-1)&&(!e||f(S,X|B[i],e-1,k-1))){memo.set(id,true);return true}
memo.set(id,false);return false}
const yes=f((1<<24)-1,0n,e,K);return yes
}
for(const [h,e] of [[1,0],[2,1],[3,2],[6,3]]) {
 const k=6+e;
 for(let i=0;i<49;i++) if(win(6,e,k,i)!==(i<7)) throw Error("full palette "+[e,i]);
 for(let i=0;i<7;i++) if(!win(h,e,k,i)) throw Error("height bound "+[e,i]);
}
```
