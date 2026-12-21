# A parity-reset certificate for the capped Gilbreath lane

Use the [double-step lane and terminal diamond](https://github.com/eliottcassidy2000/math/blob/f356270eefb5c533c361bd86cbf6025cc301fab3/research/euclid-gilbreath-terminal-diamond-height-veto.md). At a slice with $n+1$ heights $h_i$ and $n$ gates $g_i$, the next height is $F_c(a,b)=||a-c|-|b-c||$ with $c=g_i$, and the gate row evolves by adjacent XOR. Suppose $0\le h_i\le3$ and the height parities are all equal at this slice. Only the parities, not the heights, need to be read.

* If the common parity is **even**, then any nonzero gate on that slice forces terminal height exactly **zero**. For the all-zero gate row the terminal height is twice the Pascal XOR of the bits $h_i/2$.
* If the common parity is **odd**, then any **nonconstant** gate row forces terminal height exactly **zero**. For either constant gate row the terminal height is twice the Pascal XOR of the bits $(h_i-1)/2$.
* Without uniform parity on the original slice, propagate its parity row by adjacent XOR alone. The test can be applied wherever the parities first become uniform (or at any later slice).

These conditions exactly characterize forced zero given arbitrary magnitudes compatible with the specified uniform parity, cap and gate row: whenever the gate criterion fails, the first input high bit alone can make terminal height 2.

## Why a single marked gate suffices

On even inputs $a,b\in\{0,2\}$, the gate 1 maps both possible values to 1 before subtraction, so it kills the output. The gate 0 acts as XOR on the half-heights. A nonzero apex therefore requires an all-zero-gate path, following a nonzero predecessor at each step. Such a path can exist only on the identically zero gate cone. Indeed, in reverse, an all-zero gate row implies that its preceding row is constant, and the path supplies one zero in that row. Starting at the apex and repeating forces every gate to be zero. With all gates zero, the half-height dynamics is ordinary Pascal XOR, whose extreme coefficient is 1.

For odd inputs $a,b\in\{1,3\}$, both gates act identically: $F_c(a,b)=|a-b|$. The first height step is unmasked XOR on the high bits and leaves all heights even. Its gate row is the adjacent XOR of the original gate row, nonzero precisely when the original gates are nonconstant; apply the even result. When it is zero the same Pascal formula holds including the first unmasked step. In general $F_c(a,b)\bmod2=(a+b)\bmod2$, independently of $c$, so the time of the reset is visible from parity alone.

## Consecutive-prime replay

On [Euclid's two-million-prime panel](https://github.com/eliottcassidy2000/math/blob/8605cb13f9dc25b5ea5984e33aa29d996a0e7e3f/research/euclid-gilbreath-actual-prime-two-million-gate-filter.md), use each window's odd height parities and the existing cap. Among the 1,436, 190, and 7 surviving path-filter cases at depths 6, 10 and 16, the test certifies zero in 79, 3 and 0 cases. The numbers *not* already caught by the terminal diamond are 72, 3 and 0. All 13 hot cases remain. This is a finite panel certificate and neither bounds height in general nor proves the Gilbreath wall.

## Archive connections

* [Zeckendorf carry chambers and Rule 90 transport](https://github.com/eliottcassidy2000/math/blob/c2d36cf6f155c0d6910fce19dc70e0803f2a6984/research/hadamard-zeckendorf-exact-carry-mesh-and-rule90-transport.md): transport the exact parity field while retaining a separate integer mark. Here the retained mark is only the cap.
* [Tournament Ferrers Hall profiles](https://github.com/eliottcassidy2000/math/blob/c2d36cf6f155c0d6910fce19dc70e0803f2a6984/05-knowledge/results/tournament_ferrers_hall_arbitrary_profile_ballot_determinant_20261210.md): a path obeys a global condition, not independent tests at unrelated addresses. Here one putative live path fixes the entire gate cone.
* [Lacunary Hasse reads and Pascal matching](https://github.com/eliottcassidy2000/math/blob/c2d36cf6f155c0d6910fce19dc70e0803f2a6984/research/ramanujan_project11_lacunary_hasse_pascal_matching.md): existence of a path and survival of its coefficient in the residue field are distinct. After the gate veto, the surviving magnitudes still use the binomial coefficients modulo two.

### Replay (JavaScript)

```js
function scan(limit=2e6){
let a=new Uint8Array(limit+1); for(let p=2;p*p<=limit;p++)if(!a[p])for(let j=p*p;j<=limit;j+=p)a[j]=1;
let depths=[10,30,60,100,122,150],Ts=[6,10,16],d=new Uint32Array(151),idx=-1,B=34,hist=depths.map(()=>new Uint16Array(B)),stat={};
let p0=3;
for(let p=5;p<=limit;p+=2)if(!a[p]){let v=(p-p0)/2;p0=p;idx++;for(let i=0,m=Math.min(idx,d.length-1);i<=m;i++){let c=d[i];d[i]=v;v=Math.abs(v-c);}
for(let s=0;s<depths.length;s++){let j=depths[s],buf=hist[s];buf[idx%B]=d[j];for(let T of Ts){let i0=idx-2*T-1;if(i0<j)continue;let h=[],g=[],m=1,ok=true;for(let i=0;i<=T;i++){let w=buf[(i0+2*i)%B];if(w>1){ok=false;break;}if(i)g.push(w);let z=buf[(i0+2*i+1)%B];if(z>3){ok=false;break;}h.push(z);m=Math.max(m,z);}
if(!ok||m<2)continue;let z=stat[T]??={count:0,pass:0,diamond:0,pveto:0,newBoth:0,hot:0,uniform:0};z.count++;let cost=Array(T+1).fill(0),dia=false,pveto=false,uniform=false;
for(let n=T;n>=1;n--){dia ||= n===3&&g[0]===1&&g[1]===0&&g[2]===1;let q=h[0]&1, un=h.every(x=>(x&1)===q);uniform||=un;if(un)pveto||=q?g.some(x=>x!==g[0]):g.some(Boolean);
h=g.map((c,i)=>Math.abs(Math.abs(h[i]-c)-Math.abs(h[i+1]-c)));cost=g.map((c,i)=>Math.min(cost[i],cost[i+1])+c);g=g.slice(1).map((c,i)=>c^g[i]);}
if(pveto&&h[0]>0)throw Error("veto failed");
if(cost[0]<=m-2){z.pass++;z.diamond+=dia;z.pveto+=pveto;z.newBoth+=pveto&&!dia;z.uniform+=uniform;}z.hot+=h[0]>1;
}}}return stat}
console.log(scan());
```
