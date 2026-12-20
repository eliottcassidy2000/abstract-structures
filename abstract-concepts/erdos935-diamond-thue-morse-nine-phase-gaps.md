# Exact replay of the first nine binary phase gaps

The [eight-state survivor check at 7/17](https://github.com/eliottcassidy2000/abstract-structures/blob/7f4c071bce44dd5416d04812d7460684ba623732/abstract-concepts/erdos935-diamond-phase-third-gap.md) is one finite step of the classical symmetric-hole period-doubling picture; see [Glendinning–Sidorov, §4.3](https://arxiv.org/pdf/1302.2486#page=20). Here the transfer is to the *recurring aggregate label disagreement* of the marked grid. This note gives an exact integer certificate through nine distinct positive limsup values, not a new period-doubling theorem for the doubling map.

Let w_k be the first 2^k Thue–Morse bits interpreted as an integer (start at digit zero), and a_k=w_k/(2^(2^k)−1). The first nine positive values of the recurring binary-grid disagreement are exactly 2a_k for k=1,…,9. Thus after 14/17 come 212/257 and 54062/65537. The endpoint orbit at a_k has length 2^k and centered peak exactly a_k. The allowed open-cell graph at a_k has 2^k vertices and cycle components of lengths 1,1,2,4,…,2^(k−1), all simple. An orbit with strictly smaller limsup must eventually stay in this graph and hence in one simple component. Doubling expansion gives at most one periodic orbit per simple cycle. The two fixed loops refer to the origin through its two open-sided itineraries; the other cycles already have the earlier Thue–Morse witnesses. Thus no other value enters below the ninth threshold. The code uses the full periodic denominator even when the fraction reduces, and also checks the exact endpoint peak.

```js
function run(k){
let l=1<<k,w=0n;for(let j=0;j<l;j++){let c=0;for(let x=j;x;x&=x-1)c^=1;w=(w<<1n)+BigInt(c)}const q=(1n<<BigInt(l))-1n,N=2n*q;
let x=w, count=0, peak=0n; do {let r=x<q-x?x:q-x;if(r>peak)peak=r;x=(2n*x)%q;count++;}while(x!==w);if(count!==l||peak!==w)throw Error('boundary '+k);
const set=new Set([0n,N,N/2n]);for(let x of [2n*w,N-2n*w])while(!set.has(x)){set.add(x);x=(2n*x)%N}
const xs=[...set].sort((a,b)=>a<b?-1:a>b?1:0), I=xs.slice(0,-1).map((a,i)=>[a,xs[i+1]]).filter(([a,b])=>b<=2n*w||a>=N-2n*w);
const adj=I.map(([a,b])=>I.flatMap(([c,d],i)=>{let shift=a>=N/2n?N:0n;return c>=2n*a-shift&&d<=2n*b-shift?[i]:[]}));
function reach(s){const out=new Set([s]),q=[s];for(let i=0;i<q.length;i++)for(let t of adj[q[i]])if(!out.has(t)){out.add(t);q.push(t)}return out}
const reachs=I.map((_,i)=>reach(i)), done=new Set, cycles=[];for(let i=0;i<I.length;i++)if(!done.has(i)){let s=[...reachs[i]].filter(j=>reachs[j].has(i));s.forEach(j=>done.add(j));const within=s.map(j=>adj[j].filter(t=>s.includes(t)).length);if (within.every(x=>x===1))cycles.push(s.length);else if(s.length>1||within[0])throw Error('nonsimple '+k);}
cycles.sort((a,b)=>a-b);const want=[1,1,...Array.from({length:k-1},(_,i)=>2**(i+1))];if(cycles.join()!==want.join())throw Error('cycle '+k);return [I.length,cycles];
}
for(let k=1;k<=9;k++)console.log([k,...run(k)])
```

The first two distinct period-doubling cycles predate this application. No conclusion about actual prime blocks or entropy-tail optima follows.
