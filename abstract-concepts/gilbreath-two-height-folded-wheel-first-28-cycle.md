# Folding the high-plateau wheel: first 28-gap cycle at cap 153

Use the [zero-alternating cycle card](./gilbreath-zero-alternating-plateau-first-wheel-cycle.md) as the input and keep its exact height and phase marks. The older state graph required two gap ports and checked both separately. Folding the larger-step edge allows the positive rail to be searched directly.

For half-gaps in [1,H], assume the second row is constant c≥ceil(H/2). As before the first row alternates a,b=a+c. In an indefinitely repeatable word every gap has a neighbor at distance b, so it lies uniquely at x or x+b with 1≤x≤H−b. The two strips are separated by an integer gap 2b+1−H≥2a+1. Thus a small move of size a never crosses strips. One two-gap transition from (residue r, low address x, strip s) uses the half-gaps x+sb, y+sb with y=x±a; checks both new prime residues; and arrives at (r+2(x+y+2sb) mod W,y,1−s). Conversely lifting such a transition and adjoining the unique b-move gives the correct original walk. Cycles are therefore equivalent rather than just necessary. A positive a can contribute only when a≤H−b−1, which implies 2a<c.

**Exact first cap.** On W=3×5×7×11=1155, the first cap with a cycle is **H=153**, with the unique height pair **a=15, b=96** (so c=81). An explicit, primitive 28-gap word starts at residue 479, advances 4620, and has half-gaps:
```
27 12 108 123 27 12 108 123 27 42 138 153 57 42
138 123 27 42 138 123 27 42 138 153 57 42 138 123
```
The next wheel prime, 13, bounds this *named* repetition to at most 46 gaps over all phases; it does not rule out other cycles at cap 153. At fixed (a,c) the folded graph only gains states as H grows, so we first test H=2c, then binary-search the smallest H for any cycle. Checking c up to 160 suffices for a smallest cap ≤153 since every possible c must be below H. As a cross-check, the code recovers exactly the earlier first cap 72 and its two pairs for W=105.

**Why the old four-gap model misses it.** Every four-gap repeat has heights h,h+a,h+a+b,h+b up to rotation and reflection. Its period in prime units is 4L where L=2h+a+b. Each prime in the wheel must divide L, otherwise repetitions visit all residues. Yet L=H_used+h with h≤H_used/2, so H_used must be at least ceil(2W/3)=770 before any such four-gap repeat can work for W=1155. The 28-gap word avoids this penalty by achieving the required period advance across multiple lower addresses. In contrast to a period equality, the individual endpoints still need the wheel checks.

```js
function firstMacro(P,cmax){
 const W=P.reduce((a,b)=>a*b,1), rr=[];
 const R=Uint8Array.from({length:W},(_,r)=>{if(P.every(p=>r%p)){rr.push(r);return 1}return 0});
 const Q=Array.from({length:2*cmax+1},(_,x)=>Uint16Array.from({length:W},(_,r)=>(r+2*x)%W));
 function has(H,a,c){
  const b=a+c,L=H-b;if(L<1)return null;
  if(a>=L&&a>0)return null;
  const B=new Uint8Array(2*L*W), S=[];let wit;
  function f(r,x,s){
   const i=(s*L+x-1)*W+r;let k=B[i];
   if(k===1){wit=S.slice(S.findIndex(v=>v[0]===i)).map(v=>v.slice(1));return true;}
   if(k===2)return false;
   const mm=Q[x+s*b][r];
   if(!R[mm]){B[i]=2;return false;}
   B[i]=1; S.push([i,r,x,s]);
   let y=x+a,v;
   if(y<=L){v=Q[y+s*b][mm];if(R[v]&&f(v,y,1-s))return true;}
   y=x-a;
   if(a&&y>=1){v=Q[y+s*b][mm];if(R[v]&&f(v,y,1-s))return true;}
   S.pop();B[i]=2;return false;
  }
  for(let x=1;x<=L;x++)for(const r of rr)for(let s=0;s<=1;s++)if(f(r,x,s))return wit;
  return null;
 }
 let Hbest=2*cmax+1, hits=[];
 for(let c=1;c<=cmax&&c+1<=Hbest;c++){
  for(let a=0;2*a<c&&a+c<Hbest;a++){
    let upper=Math.min(2*c,Hbest), w=has(upper,a,c);if(!w)continue;
    let lo=a+c+1, hi=upper;
    while(lo<hi){const t=(lo+hi)>>1;if(has(t,a,c))hi=t;else lo=t+1;}
    if(hi<Hbest){Hbest=hi;hits=[];}
    hits.push({a,c,wit:has(hi,a,c)});
  }
 }
 return {P,cmax,Hbest,hits};
}
const m=firstMacro([3,5,7],72), n=firstMacro([3,5,7,11],160);
if(m.Hbest!==72||m.hits.map(x=>x.a+":"+x.c).join()!=="1:37,0:39"||
 n.Hbest!==153||n.hits.map(x=>x.a+":"+x.c).join()!=="15:81")throw Error("bracket");
const h=n.hits[0], b=h.a+h.c;
const g=h.wit.flatMap((v,i)=>[v[1]+v[2]*b,h.wit[(i+1)%h.wit.length][1]+v[2]*b]);
const E=[0];for(let j=0;j<g.length*17;j++)E.push(E.at(-1)+2*g[j%g.length]);
const m13=g.map((_,s)=>Math.max(...Array.from({length:13},(_,r)=>
 E.findIndex((_,j)=>(r+E[j+s]-E[s])%13===0)))-1);
if(g.length!==28||E[28]!==4620||Math.max(...m13)!==46||
 [3,5,7,11].some(p=>E.slice(0,29).some(d=>(h.wit[0][0]+d)%p===0)))throw Error("witness");
```

The upper construction is an infinite local-wheel tape, not an infinite prime gap pattern. The finite exclusion is for the depth-two high-plateau shape, not the leading Gilbreath wall.
