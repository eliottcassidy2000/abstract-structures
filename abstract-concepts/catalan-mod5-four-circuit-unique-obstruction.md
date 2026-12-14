# The physical four-port deletion obstruction is unique

Extend [Hadamard's four-port witness](https://github.com/eliottcassidy2000/math/commit/33c44f9ee8864e22059ee019bfa8e5bba82fbfbf). With scaled cost L=(0,8,11,14,12), take any four nonzero labels a and a relation c of full support over F5. Among the affine alternatives a+tc that erase at least one port, the optimum is strictly more expensive than a **only** if a=(1,1,1,1) and c is a permutation of (1,2,3,4). In that case the gap is exactly five. This classifies the local pivot obstruction, not the global optimum for all marked hosts.

The following finite certificate retains the entire class, not just its largest loss differential. It checks all 65,536 ordered pairs; the 24 witnesses differ only by relation scaling and permutation of the four ports. Every other four-column relation permits a deletion at no greater price.

```js
const L=[0,8,11,14,12], lift=i=>Array.from({length:4},(_,j)=>1+((i>>(2*j))&3));
let witness=0;
for(let i=0;i<256;i++)for(let j=0;j<256;j++){
  const a=lift(i), c=lift(j), cost=v=>v.reduce((s,x)=>s+L[x],0);
  const cuts=[1,2,3,4].map(t=>a.map((x,k)=>(x+t*c[k])%5)).filter(v=>v.includes(0));
  const gap=Math.min(...cuts.map(cost))-cost(a);
  const expected=a.every(x=>x===1)&&new Set(c).size===4;
  if((gap>0)!==expected||(expected&&gap!==5)) throw Error([a,c,gap]);
  witness+=Number(expected);
}
if(witness!==24) throw Error(witness);
```

In particular a *minimum-support* optimum whose support contains a four-column circuit must use label 1 on all four involved ports and that circuit must have all four relation values distinct up to overall scaling. This follows because otherwise deleting along the circuit either lowers cost or retains cost with smaller support. Consequently every port with label 2, 3, or 4 lies on no four-circuit contained entirely in the chosen support. This restriction uses the physical marked costs, not the dimensions of the quotient alone, and makes no claim about longer circuits or unrestricted Erdős #600.
