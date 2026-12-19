# A chronological singleton audit needs three cells available per tick

For the 143 distinct public elementary-rule singleton diagrams, read cells of ticks 1 through 4, in nondecreasing time order, with adaptive choices. [Unrestricted recorded panels](https://github.com/eliottcassidy2000/math/blob/e4a8e8fb6616c72312b473c3f6e2fc5dc7a1a7eb/research/gauss-elementary-singleton-orbits-minimum-cell-panels.md) need 8 reads with feedback, and [chronological panels](https://github.com/eliottcassidy2000/math/blob/60842f97140fa267689944500efed78521903318/research/euler-elementary-singleton-chronological-read-budget.md) also attain 8. The sharp extra constraint is **at most three reads at any one tick**, simultaneously with the eight-read maximum. Two at a tick cannot suffice, even with an arbitrarily late horizon.

Under a uniform prior on the 143 *diagram classes* and the three-cell per tick cap, the optimal average through tick 4 is exactly **1035/143**. One optimal strategy has leaf depths 6, 7 and 8 for respectively 4, 101 and 38 classes. Allowing more than eight reads on some branches does not improve the average in this model; with the cap three, 12 is the absolute maximum across four ticks, and the exact recursion at 12 gives the same optimum. This is not the rule-uniform prior and does not distinguish two rules with identical diagrams.

## A collapsing four-rule family forces the quota

Use Rules 7, 19, 21 and 23. At tick 1 their three inner bits are, respectively, 110, 101, 011 and 111, while every exterior bit is 1. At tick 2 the whole row is 0 in all four cases. All four rules give 1 on 000 and 0 on 111, so the future is the same alternating uniform background forever. On the Rule-23 answer path the other three candidates each differ at exactly one *different* tick-1 cell. All three must be observed. No later read, or rereading an identical neighboring exterior bit, can replace them.

The same family rules out guaranteeing correct classification after **one erased or wrong raw-cell read** for a single public diagram, if each physical cell can be sampled at most once and there is no independent rerun. Erase the unique distinguishing inner cell of Rules 7 and 23, or change its value in one history. Their remaining bits are identical even at unbounded times. This is a data obstruction, not a lower bound limited to the search horizon.

## Upper bound and mean certificate

Represent the currently possible classes by a bitset S. A state carries remaining total reads k, earliest allowed tick t and reads already used at t. Try each candidate cell that respects chronological order and the quota; a constant answer cannot improve a strategy and is skipped. Each split costs |S| in the sum of all path lengths, then the two optimal subcosts. A singleton costs zero; a state with more than 2 to the power of the remaining possible number of reads is impossible. The following standalone replay reproduces the exact decisions and averages. It uses one exterior representative per tick.

~~~js
function step(r,s,b){
 const q=[];
 for(let j=-1;j<=s.length;j++) q.push(r>>((s[j-1]??b)*4+(s[j]??b)*2+(s[j+1]??b))&1);
 return [q,r>>(7*b)&1];
}
function trace(r,M){
 let s=[1],b=0,A=[];
 for(let t=0;t<=M;t++){A.push([s,b]);[s,b]=step(r,s,b);}
 return A;
}
function classes(M){
 const m=new Map();
 for(let r=0;r<256;r++){const key=JSON.stringify(trace(r,M));if(!m.has(key))m.set(key,[]);m.get(key).push(r);}
 return [...m.values()];
}

const cs=classes(4), pos=[];
for(let t=1;t<=4;t++)for(let x=-t;x<=t+1;x++)pos.push([t,x]);
const sig=cs.map(g=>{
 let a=0;const A=trace(g[0],4);
 pos.forEach(([t,x],i)=>{const [s,b]=A[t];if(s[x+t]??b)a|=1<<i;});
 return a;
});

const masks=pos.map((_,j)=>sig.reduce((s,x,i)=>s|((x>>j&1)?1n<<BigInt(i):0n),0n));
const count=x=>{let n=0;while(x){x&=x-1n;n++;}return n;},all=(1n<<143n)-1n;
function opt(Q,d){
const M=new Map(),V=new Map();
function best(S,k,t,m){const n=count(S);if(n<=1)return 0;if(n>2**Math.min(k,(5-t)*Q-m)||!k)return Infinity;
 const key=S+":"+k+":"+t+":"+m;if(M.has(key))return M.get(key);
 let v=Infinity,idx=-1;
 for(let i=0;i<pos.length;i++){const [u]=pos[i];if(u<t||u===t&&m===Q)continue;
 let A=S&masks[i],C=S^A,s=count(A);if(!s||s===n)continue;let nn=(u===t?m:0)+1;
 let a=best(A,k-1,u,nn);if(n+a>=v)continue;let c=best(C,k-1,u,nn);if(n+a+c<v){v=n+a+c;idx=i;}
 }M.set(key,v);V.set(key,idx);return v;
}
let z=best(all,d,1,0),depths=Array(13).fill(0),uses=Array(5).fill(0);
if(Number.isFinite(z)){
 const walk=(S,k,t,m,l)=>{let n=count(S);if(n===1){depths[l]++;return;}
 const i=V.get(S+":"+k+":"+t+":"+m),u=pos[i][0],nn=(u===t?m:0)+1,A=S&masks[i];uses[u]+=n;
 walk(A,k-1,u,nn,l+1);walk(S^A,k-1,u,nn,l+1);
 };walk(all,d,1,0,0);
}
return {Q,d,z,depths,uses,m:M.size};
}
const a=opt(3,8),b=opt(3,12);
if(a.z!==1035||b.z!==1035||a.depths.slice(6,9).join()!=="4,101,38")throw Error("audit budget");
~~~
