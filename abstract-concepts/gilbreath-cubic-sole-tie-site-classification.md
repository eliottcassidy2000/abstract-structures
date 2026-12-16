# Which comparison can be the sole tie in the cubic board?

This extends the [96 vs. 462 benchmark](https://github.com/eliottcassidy2000/math/blob/3e36b4c8272a1e2e97eef86e54ba1a04010835d3/research/fermat-gilbreath-one-minority-tie-sharp-span-96-versus-462.md) using the [atlas inverse-summation method](https://github.com/eliottcassidy2000/abstract-structures/blob/a2891ca4163828f9bd1ceac473288c01a1e265d9/abstract-concepts/gilbreath-midpoint-sign-sharp-span-and-prime-admissibility.md). Exactly one comparison ties, and it carries a minority label; the other two minority comparisons genuinely reverse. The four possible marked chambers below exhaust the cases up to reflection. In each, the wheel minimum is unique.

| Row-4 marks | Row-6 mark | Sole tie | Unrestricted span | Wheel span | Half-gaps at wheel minimum |
|---|---:|---|---:|---:|---|
| 0,3 | 1 | (4,0) | 422 | 462 | 1,2,4,8,15,28,60,113 |
| 0,3 | 0 | (6,0) | 474 | 612 | 3,4,6,12,23,43,80,135 |
| 0,3 | 0 | (4,0) | 542 | 678 | 1,3,6,12,23,45,90,159 |
| 1,2 | 0 | (6,0) | 874 | 1080 | 3,4,6,15,39,83,148,242 |

In particular, the middle pair can have a literal single tie, but **only at row 6**, and the shortest one costs more than twice the global wheel minimum. The weak model allows additional cases precisely because the parent-magnitude order may cease being strict. Endpoint admissibility does not establish consecutive-prime realization; this does not imply any theorem about the anchored prime wall.

## Proof and exhaustive replay

Orient the sign labels so that positive labels are the majority; use right minus left. By the cubic minimum-sign characterization in the benchmark, the two marked sites at row 4 form one of the two pairs shown. Row 5 is strictly increasing in the sense that its positive entries are the three successive increments u,v,w of the row-4 magnitudes (A,A+u,A+u+v,A+u+v+w). Thus the only possible tie in row 4 is column 0. Row 6 has signed values v−u and w−v; a tie in its second column would leave the first value positive, forcing a negative sign in row 7 and is impossible. These observations give exactly the four candidate charts; the table gives a witness for each.

Given the four row-4 magnitudes, recover row 3 by signed prefix sums. Shift its minimum to one, then add a nonnegative common shift. Invert rows 3, 2 and 1 by ordinary prefix sums starting respectively at 1+l, 1+y and 1+x. The total half-gap sum at zero shifts is 92 plus the row-3 weights (35,20,10,4,1). The four shift costs are 70,56,28,8. If the half-span is at most C, each row-3 entry is at most C divided by its weight, so the successive row-4 magnitudes are bounded by C/20,C/10,C/4,C respectively. The loop bounds use only necessary consequences of these estimates. Test whether the nine cumulative offsets fill classes mod 3,5,7; parity is automatic and no larger prime has at most nine classes.

```js
function full(C,S){
 const W=[35,20,10,4,1],out=[];
 for(const ij of [[0,3],[1,2]])for(const k of [0,1])for(const [h,j] of [[4,ij[0]],[4,ij[1]],[6,k]]){
 let best=C+1,raw=C+1,ws=[]; const s=[0,1,2,3].map(i=>ij.includes(i)?-1:1);
 function test(A,u,v,w){
 if(h===6?(u!==v||(k===0?w<v+S:S===1||w!==v)):
 k===0?(u<=v||w<=v||w<u+S):(w>=v||v<=u||w>u-S))return;
 const r=[A,A+u,A+u+v,A+u+v+w];
 for(let i=0;i<4;i++)if(h===4&&i===j?r[i]!==0:r[i]<(s[i]<0?1:S))return;
 const p=[0];for(let i=0;i<4;i++)p.push(p[i]+s[i]*r[i]);
 const lo=Math.min(...p),a=p.map(x=>x-lo+S);
 const base=(S?92:8)+a.reduce((z,x,i)=>z+x*W[i],0);
 raw=Math.min(raw,base);
 for(let t=0;base+70*t<=Math.min(C,best);t++)for(let l=0;base+70*t+56*l<=Math.min(C,best);l++)
 for(let y=0;base+70*t+56*l+28*y<=Math.min(C,best);y++)for(let x=0;base+70*t+56*l+28*y+8*x<=Math.min(C,best);x++){
 const cost=base+70*t+56*l+28*y+8*x;
 let z=a.map(v=>v+t);for(const b of [S+l,S+y,1+x]){let q=b;z=[q,...z.map(v=>q+=v)];}
 let q=0;const off=[0,...z.map(v=>q+=2*v)];
 if([3,5,7].some(m=>new Set(off.map(v=>v%m)).size===m))continue;
 if(cost<best){best=cost;ws=[];}ws.push([z,off]);
 }}
 if(h===4){for(let u=S;u<=C/10;u++)for(let v=S;u+v<=C/4;v++)for(let w=S;u+v+w<=C;w++){
 const A=[0,-u,-u-v,-u-v-w][j];if(A>=0)test(A,u,v,w);
 }}else if(k===0||!S){for(let A=S;A<=C/20;A++)for(let u=S;A+u<=C/10&&A+2*u<=C/4;u++)for(let w=u+S;A+2*u+w<=C&&(k===0||w===u);w++)test(A,u,u,w);}
 out.push([ij.join(""),k,h,j,raw<=C?2*raw:null,best<=C?2*best:null,ws]);
 }
 return out;
}
const out=full(540,1).filter(r=>r[4]!==null);
const expected=[[542,678],[474,612],[422,462],[874,1080]];
if(JSON.stringify(out.map(r=>r.slice(4,6)))!==JSON.stringify(expected)
  ||out.some(r=>r[6].length!==1)) throw Error(JSON.stringify(out));
console.log(out);
```
