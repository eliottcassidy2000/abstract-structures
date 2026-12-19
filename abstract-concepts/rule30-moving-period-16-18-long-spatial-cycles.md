# Rule 30: short moving-time clocks with spatial periods 128 and 45

Extend the [period-ten transparent curtain](https://github.com/eliottcassidy2000/abstract-structures/blob/dde18f3b92ae9c3979f2bcb52758c61305700e5e/abstract-concepts/wolfram-alternating-interface-period-ten-rule30.md) and [Shannon's exact column graph at periods 6 and 8](https://github.com/eliottcassidy2000/math/blob/13e863f7a65f87c4961f3d9fa4a27986d9c1ed0d/research/rule30-moving-period-six-and-eight-complete-right-tail-language.md). The two periods are properties of the moving comparison tail, **not** of the stationary prize column.

## Two verified infinite right tails

Use a zero left half and the indicated right half beginning at the origin; a parenthesized word is repeated indefinitely.

```
T=16: 10110010(01110100111111011011000100001111101010011101000110100010110010111001001010001111000000100101011100110000010111100011011001101101)^∞
T=18: 10110(000000111011111110010100100110101110000110001)^∞
```

The space loops are primitive (128 and 45), and the time trace at the marked boundary is primitive (16 and 18). Both yield the exact stationary center of the single impulse for all time. This explains why even a pure spatial period census past 24, or any census that disallows finite entrance words, need not find these cycles.

**Verification without graph code.** For a stem of length S and cycle of length P, form the stem followed by periodic bits through position S+P+2T−1. The moving local update (z_k\mapsto z_k\oplus(z_{k+1}\lor z_{k+2})) shortens this finite verifier by 2 each step. After T steps check bitwise equality on the first S+P sites. Beyond the stem the trajectory is spatially P-periodic at every step by locality, so this is an exact infinite return. For each t<T, require the first pair to be nonzero, and its first bit to be 1 for even t. That is the full two-site wedge criterion. By induction it guarantees agreement at every x<t forever, hence at x=0 for t>0; the seeds also agree at time 0.

## Reachable recurrent census, no spatial cutoff

For each marked moving time period T, a graph vertex (x,a) holds two neighboring T-bit time columns. Put (D(x)=x\oplus\mathrm{rot}(x)), where rotation reads the next time. Each edge goes to (a,b) with (a\lor b=D(x)). The marked start requires x to be all ones on even times and x OR a all ones. The total graph need not be allocated. Require (a\subseteq D(x)); then a potential successor b must contain (D(x)\setminus a), be contained in (D(a)), and its other bits can only occur in (a\cap D(a)). A failure of these necessary conditions removes only vertices with no infinite continuation. Enumerate reachable vertices and peel sinks. Partition the live graph into strongly connected components; an internal choice is a vertex with at least two successors inside its own component.

| Allowed moving time divides T | Surviving guarded starts | Live reachable vertices | Spatial component cycle lengths | Branch vertices | Internal choices |
|---:|---:|---:|:---|---:|---:|
| 2 | 3 | 6 | 1,2 | 2 | 0 |
| 4 | 3 | 6 | 1,2 | 2 | 0 |
| 6 | 9 | 42 | 1,2,10,10,10 | 2 | 0 |
| 8 | 11 | 46 | 1,2,4,4 | 2 | 0 |
| 10 | 3 | 6 | 1,2 | 2 | 0 |
| 12 | 9 | 42 | 1,2,10,10,10 | 2 | 0 |
| 14 | 3 | 6 | 1,2 | 2 | 0 |
| 16 | 27 | 318 | 1,2,4,4,128 | 2 | 0 |
| 18 | 27 | 186 | 1,2,10,10,10,45 | 2 | 0 |

In every row both branch vertices belong to the alternating loop. This last statement follows either from checking their two temporal columns or from the fact that the two alternating vertices survive and each branches already at T=2. The new long loops have no internal branching. These tests do not settle whether a higher T can have a branch inside a recurrent component.

## Replay

```js
const primitive=w=>{
 for(let p=1;p<=w.length;p++)if(w.length%p===0&&[...w].every((v,i)=>v===w[i%p]))return p;
};
const C=[
 [16,"10110010","01110100111111011011000100001111101010011101000110100010110010111001001010001111000000100101011100110000010111100011011001101101"],
 [18,"10110","000000111011111110010100100110101110000110001"]
];
for(const [T,stem,loop] of C){
 const P=loop.length, s=stem+loop.repeat(Math.ceil((P+2*T)/P));
 let row=[...s].map(Number), time="";
 for(let t=0;t<T;t++){
  if(!(row[0]|row[1])||(!(t&1)&&!row[0]))throw Error("guard");
  time+=row[0];
  row=row.slice(0,-2).map((b,i)=>b^(row[i+1]|row[i+2]));
 }
 if(row.join("")!==s.slice(0,row.length)||primitive(loop)!==P||primitive(time)!==T)throw Error("period");
}
function run(T,limit=600000){const N=2**T,M=N-1,E=new Map,R=new Map,Q=[],D=x=>x^((x>>>1)|((x&1)<<(T-1)));let ev=0;for(let j=0;j<T;j+=2)ev|=1<<j;const starts=[];
function add(x,a){const k=x*N+a;if(!E.has(k)){E.set(k,[]);Q.push(k);}return k;}
for(let p=M^ev;;p=(p-1)&(M^ev)){let x=ev|p,req=M^x,c=D(x);if(!(req&~c)){let free=c&x;for(let s=free;;s=(s-1)&free){const a=req|s;if(!((c^a)&~D(a)))starts.push(add(x,a));if(!s)break;if(Q.length>limit)return {T,overflow:Q.length,phase:"starts"};}}if(!p)break;}
for(let i=0;i<Q.length;i++){const k=Q[i],x=Math.floor(k/N),a=k%N,c=D(x),da=D(a),req=c^a,free=a&da;if(req&~da)continue;for(let s=free;;s=(s-1)&free){const b=req|s;if(!((da^b)&~D(b))){const l=add(a,b);E.get(k).push(l);if(!R.has(l))R.set(l,[]);R.get(l).push(k);}if(!s)break;}if(Q.length>limit)return {T,overflow:Q.length,phase:"bfs"};}
let deg=new Map(Q.map(k=>[k,E.get(k).length])),dead=Q.filter(k=>!deg.get(k));for(let i=0;i<dead.length;i++)for(const k of R.get(dead[i])??[]){const a=deg.get(k)-1;deg.set(k,a);if(!a)dead.push(k);}
const live=Q.filter(k=>deg.get(k)),seen=new Set,order=[];for(const k of live){if(seen.has(k))continue;seen.add(k);const st=[[k,0]];while(st.length){const p=st.at(-1),out=E.get(p[0]);if(p[1]===out.length){order.push(st.pop()[0]);continue;}const l=out[p[1]++];if(deg.get(l)&&!seen.has(l)){seen.add(l);st.push([l,0]);}}}
const comps=[],assigned=new Map;for(const k of order.reverse()){if(assigned.has(k))continue;const C=[k],id=comps.length;comps.push(C);assigned.set(k,id);for(let i=0;i<C.length;i++)for(const l of R.get(C[i])??[])if(deg.get(l)&&!assigned.has(l)){assigned.set(l,id);C.push(l);}}
const branch=live.filter(k=>deg.get(k)>1),int=branch.filter(k=>E.get(k).filter(l=>assigned.get(l)===assigned.get(k)).length>1),recurrent=comps.filter(C=>C.length>1||E.get(C[0]).includes(C[0]));
return {T,n:Q.length,l:live.length,starts:starts.filter(k=>deg.get(k)).length,branch:branch.length,int:int.length,cycs:recurrent.map(C=>C.length).sort((a,b)=>a-b),examples:int.slice(0,3).map(k=>[Math.floor(k/N),k%N]),D:E.size};
}
for(let t=2;t<=18;t+=2)console.log(run(t,900000));
```
