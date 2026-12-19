# A uniform Rule 30 source-mark certificate from the moving left clock

The [inverse-cascade result](https://github.com/eliottcassidy2000/abstract-structures/blob/e5c7f1ad91ad647299115b31a4898e13c212d797/abstract-concepts/rule30-finite-run-depth-and-inverse-cascade.md) counts the minimum number of one-runs at small depths without limiting width. The [left-clock lift](https://github.com/eliottcassidy2000/abstract-structures/blob/b712239caf8b8202e04b77bf3726043025557323/abstract-concepts/rule30-quiet-prefix-left-clock-and-observable-split.md) makes a different exact bound possible at far larger depths: **for every nonzero finite seed and every time t≥246,693, there are at least 13,128 distinct one-runs whose starting addresses lie in the first 53,208 cells measured from the moving left edge**. The clock has sixteen phases at that width, and the count ranges from 13,128 to 13,343 over them. That minimum is sharp for the stated left prefix, although not claimed sharp for full rows. No simulation up to time 246,693 or enumeration of all seeds is needed.

## Phase lift with a uniform transient budget

Normalize the leftmost 1 to column 0. At each step that edge advances left by one and stays 1. In its moving coordinates the update is

    c_j(t+1) = c_(j−2)(t) XOR (c_(j−1)(t) OR c_j(t)),

with the two negative columns zero. An existing recurrent prefix has named period p and last two columns a(t),b(t). If b is nonzero somewhere in its cycle, the next column's state resets at each tick with b=1, so there is a single compatible periodic lift. To enter that lift from any bit state requires at most `1 + longest cyclic zero run of b` ticks once the prefix has settled. That is independent of its phase at entry. If b is identically zero, the column is a binary toggle: both possible states are periodic immediately once the prefix settles. A net odd toggle doubles the period and retains a single orbit; a net even toggle splits into two. The calculation below stays before the previously found first split.

Sum the reset delays over the included columns; add zero for toggle columns. By induction, after this time the entire prefix is on one of its recurrent phases, for every choice of the original finite row. Count starts of one-runs in each phase, including the first column. Each counted start belongs to a distinct full-row run. Every recurrent phase can be attained at every prescribed time by taking its predecessor phase in the cycle and using those finite prefix bits as the seed, with zeros on the right. Thus the phase extrema are not estimates.

| Left prefix width | Sufficient time | Period | Least number of starts |
| ---: | ---: | ---: | ---: |
| 100 | 320 | 8 | 22 |
| 1,000 | 4,215 | 16 | 238 |
| 4,096 | 18,434 | 16 | 1,004 |
| 16,384 | 75,725 | 16 | 4,033 |
| 53,208 | 246,693 | 16 | 13,128 |

The Rule 90 split marks the *end* of each such run, not its start. Thus the theorem bounds the total number of nonzero forcing cells in each sufficiently late row; a final run reaching beyond the counted prefix may put its mark outside. It gives neither a lower bound for the number of forces in a masked bulk candidate nor their parity. It also does not extrapolate the observed approximate quarter density to greater widths. This is a rigorous arbitrary-seed, all-later-times statement at named widths, not a fixed-impulse center result.

## Replay

```js
function guide(W){
 let C=[[0],[1]],p=1,tau=0,summary=[];
 const targets=new Set([4,9,21,30,50,100,128,200,256,401,500,1000,2000,4096,8192,16384,32768,53208]);
 const bit=(a,t)=>a[t%a.length];let countBound=-1,front=[];
 for(let w=1;w<=W;w++){
  if(w>=2){
   const a=C[w-2],b=C[w-1],q=p;
   let first=0,c=0;
   if(b.some(x=>x)){
    let gap=0,streak=0;for(let t=0;t<2*p;t++){
     if(bit(b,t))streak=0;else gap=Math.max(gap,++streak);
    }
    tau+=gap+1;
    for(let t=0;t<p;t++)c=bit(a,t)^(bit(b,t)|c);first=c;
   }else{
    let odd=a.reduce((z,u)=>z^u,0);
    if(a.length!==p&&(p/a.length)%2===0)odd=0;
    if(!odd)throw Error("branch "+w);
    p*=2;
   }
   const z=[];c=first;
   for(let t=0;t<p;t++){z.push(c);c=bit(a,t)^(bit(b,t)|c);}
   if(c!==first)throw Error("closure "+w);
   C.push(z);
  }
  if(targets.has(w)){
    let ns=[];for(let phase=0;phase<p;phase++){
     let n=0;
     for(let j=1;j<=w;j++)if(bit(C[j],phase)&&!bit(C[j-1],phase))n++;
     ns.push(n);
    }
    summary.push({w,tau,p,min:Math.min(...ns),max:Math.max(...ns)});
  }
 }
 return summary;
}
console.log(guide(53208));
```
