# Six early wheel cuts plus fifteen off-wall rows certify the entire 8,192-gap panel

Starting from prime 3 and cap 36, use the measured source residues modulo 8, and the measured **off-wall** residues modulo 8 only through difference row 15. No exact gaps, additional exact prime anchors, or positive-depth wall colors are supplied. At cuts **{3,4,5,6,7,8}**, check the reconstructed endpoint against primes 3, 5, and 7, allowing equality to the testing prime. All **8,191** later walls on the finite panel are certified. This combines the [wall-free wheel](https://github.com/eliottcassidy2000/math/blob/ccb6ec87c75abe24ab5d71703f91728d77736ac6/research/heraclitus-gilbreath-wall-free-six-wheel-cuts-sharp.md) with the [charge-215 sparse tail](https://github.com/eliottcassidy2000/math/blob/11c6c21d76fed9ce156b2bb293a281abbe809609/research/gilbreath-wall-depth-charge-215-and-menu-floor-210.md). Neither alone supplies this combination of guarantees.

## What passes from one certificate to the other

1. Run the integer right-diagonal automaton, truncating at difference depth 15 and testing measured colors only at off-wall cells. Track one flag: a wall in depths 1–15 exceeded 1, **or** one of the first three half-gaps differed from the *proposed* seed `(1,1,2)`. This seed is not an observation. At append **17**, two flagged states survive; at append **18**, none do (peak 205 states). Thus both seed and early wall bounds follow. The lookahead reads only colors from the permitted rows; it does not use colors from difference row 16 or beyond.
2. In the now-certified early wall, each entry is exactly its parity. That parity is already determined by the source residues: absolute differences reduce to XOR, so at depth r it is the XOR of source parities at submasks of r. Supply these **deduced**, not measured, wall colors to the cone preparation, along with the certified seed.
3. Run the pinned [full-width replay](https://github.com/eliottcassidy2000/math/blob/a73eeed3e3538685d3f74e0f8d3d8dd46b36b30b/04-computation/gilbreath-wall-only-27-full-panel-replay.js) with its single depth change `[21,7,8] → [21,7,3]`. It returns `{verified:8191}`. Equivalently in the colored-row generation replace every positive-depth `r[0]` by the submask XOR described above, which equals the file's measured residue on the admitted input. After the prescribed deep checks end the continuation uses exact shared-middle two-row gates, not a claimed full binary reset.

The same early replay passes all 15 six-cut banks from the wall-free wheel note by append 32. The bank displayed here is the only one of those 15 that finishes as early as append 18. The old 19 spliced counterexamples still certify the **six-cut lower bound among cuts 1–9**: a splice matching the stronger depth-64 off-wall input also matches this weaker depth-15 input. The lower bound is for that wheel and menu, not for other predicates. No consecutiveness or prime-11 no-skipping premise is needed here.

This is a finite supplied-color certificate, not a proof for all primes. A next compression question is whether individual named divisibility predicates, rather than complete cuts, can supply both the seed and the wall at this same interface.

## Early replay

```js
function primePanel() {
 const marked=[], composite=new Uint8Array(90000);
 for(let p=2;marked.length<8194;p++) if(!composite[p]) {
   marked.push(p); for(let q=p*p;q<composite.length;q+=p) composite[q]=1;
 }
 if(marked.at(-1)!==84053) throw Error("wrong panel");
 return marked.slice(2).map((p,i)=>(p-marked[i+1])/2);
}
const N=8192, D=15, P=[3,5,7], actual=primePanel();
const subsets=(k)=>Array.from({length:512},(_,mask)=>Array.from({length:9},(_,i)=>i+1).filter(i=>mask&(1<<(i-1)))).filter(x=>x.length===k);
const step=(old,u)=>{
 const d=[u]; for(let j=0;j<Math.min(old.length,D);j++) d.push(Math.abs(d[j]-old[j]));
 return d;
};
const rejects=(p)=>P.some(q=>p!==q&&p%q===0);
function scan(K,bank,track) {
 let data=[], live=[{d:[],prime:3,bad:false}], max=1, offWallDepth15=0;
 const last=bank.at(-1)??0, check=new Set(bank);
 for(let n=1;n<=K;n++){
   data=step(data,actual[n-1]); const next=new Map();
   for(const {d,prime,bad} of live) for(let u=data[0]%8||8;u<=36;u+=8) {
     const p=prime+2*u;
     if(check.has(n)&&rejects(p)) continue;
     const f=step(d,u);
     if(f.some((x,j)=>j!==0&&n!==j+1&&((x-data[j])%8!==0))) continue;
     const danger=track&&(bad||((n<=D+1&&f.at(-1)>1)||(n<=3&&u!==[1,1,2][n-1])));
     if(n>D+1) row64=Math.max(row64,f[D]);
     const phase=n>=last?0:p<=7?p:7+p%105+1;
     const key=String.fromCharCode(...f)+"|"+phase+"|"+Number(danger);
     if(!next.has(key)) next.set(key,{d:f,prime:n>=last?0:p,bad:danger});
   }
   live=[...next.values()]; if(!live.length) throw Error("lost measured tape");
   max=Math.max(max,live.length);
 }
 return {bad:live.filter(s=>s.bad).length,max,row64};
}

const b=[3,4,5,6,7,8];
for(const n of [17,18]) console.log(n,scan(n,b,true));
```
