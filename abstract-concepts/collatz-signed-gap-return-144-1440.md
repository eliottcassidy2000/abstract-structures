# The 0110 open gap has two different return clocks: 144 and 1440 odd steps

[The target-adjacency ledger](https://github.com/eliottcassidy2000/math/blob/7b88f8442eead3545591de1bbe2d614730cb1bc5/research/collatz-0110-split-target-adjacency-one-residue.md) leaves the prospective minimum \(m=25339+24576u\) and named site \(p=45217+49152u=2m-5461\). Their next odd sites, respectively, are \(y=(3m+1)/2\) and \(x=(3p+1)/4=y-4096\). The [separate descent chart](https://github.com/eliottcassidy2000/math/blob/745c2eb2edf52b8416e6ec30f5d2673749813bfc/research/collatz-0110-fifth-split-double-descent-to-depth-30.md) probes both named sources for an actual dip below \(m\). Here we test a different way to contradict adjacency: find an odd reverse ancestor strictly in \((x,y)\) of either named source, with the whole intervening path at or above \(m\).

## Exact guard fence

The step count includes the one final step from the named source into its endpoint. No odd seed strictly in \((x,y)\) can reach the given endpoint within the horizon, while staying at or above m, in the following ranges:

| Odd-step horizon | Endpoint | Uniform sufficient m | All u at least | Last numerical screen competitor (odd steps, halvings) |
|---:|:---|---:|---:|:---|
|144|x (down)|297179|12|(94,149)|
|144|y (up)|1309800|53|(53,84)|
|1440|x (down)|3122252|127|(971,1539)|
|1440|y (up)|62524525|2544|(665,1054)|

These are sharp **integer ceilings of the displayed logarithmic screen**, not claims about the first actual orbit or optimal fences for the stipulated progression. In particular the shortest close return allowed by a one-sided inequality can be very different in the two directions.

To prove it, write \(r\) for the actual number of odd steps, \(H\) for total halvings, and \(\delta=H\log2-r\log3\). If \(z\) is the starting site and \(w\) is the endpoint,
\[
 \delta=\log(z/w)+\sum_{i=0}^{r-1}\log(1+1/(3z_i)).
\]
The sum is positive and below \(r/(3m)\). Since \(z\) and both endpoints are odd, \(|z-w|\le4094\); therefore \(|\log(z/w)|<G=8188/(3m-8191)\), using \(x=(3m-8191)/2\) as the smaller possible height. For \(w=x\), necessarily \(0<\delta<G+r/(3m)\); for \(w=y\), necessarily \(-G<\delta<r/(3m)\). At fixed \(r\), only \(\lfloor r\log_2 3\rfloor\) and \(\lceil r\log_2 3\rceil\) need checking: any farther integer makes the applicable inequality strictly worse. The replay brackets both logarithms by directed rational sums, checks the first excluded integer base and exhibits a numeric surviving competitor at the integer below it. The screen is monotone in \(m\); it does not install a parity word or construct a survivor.

## Why this follows the archive

The [marked phase rotation](https://github.com/eliottcassidy2000/math/blob/fd8d9703a24355dfe9361e8f06a39d325278a8b7/research/riemann-collatz-log-phase-rotation-reciprocal-budget.md) separates the real phase rotation from its small positive carry. The [inverse seam analysis](https://github.com/eliottcassidy2000/abstract-structures/blob/dde0d4171d5dffbde762689478df3c08d46cbbfa/abstract-concepts/collatz-0110-inverse-seam-order-wrap-and-depth-eight.md) shows an actual order reversal on a cut, so one should not pool the upward and downward errors just because the start interval is the same. The [144/1440 endpoint-mixing test](https://github.com/eliottcassidy2000/math/blob/1cd10e1aa496a9b4f8d20d9c804c2226163467fe/research/riemann-collatz-144-1440-terminal-mixing.md) used 144 and 1440 as moduli; here they are horizons for a separate signed test.

More generally, the same two-logarithm lower bound used in the [phase-gated count](https://github.com/eliottcassidy2000/math/blob/c2fbc24e963d016328cc183b3d05e36516e4d562/research/collatz-long-cycle-phase-gated-excursion-density.md) means that on this fixed-width gap, any such path of length \(r\) needs \(m=O(r^{14.3})\). So every bounded-depth search by this mechanism misses the entire sufficiently large end of the progression. This is a limit on short reverse witnesses against adjacency, not an obstruction to first descent tests or unbounded-depth witnesses. A next useful competition is to test the few signed near-resonant lengths first at heights where the screen still permits them, before enumerating their inverse words.

## Exact replay

```js
const S=10n**50n,N=90n;
function log(a,b){
 const p=a-b,q=a+b;let low=0n;for(let j=0n;j<N;j++){const k=2n*j+1n;low+=2n*S*p**k/(k*q**k);}
 const k=2n*N+1n, num=2n*S*p**k, den=k*q**(k-2n)*(q*q-p*p);
 return [low,low+N+(num+den-1n)/den];
}
const [l2,u2]=log(2n,1n),[l3,u3]=log(3n,1n);
function audit(cap, max, up, argT, argH){
 let hit=false;
 for(let t=1n;t<=cap;t++){
   let h=t*l3/u2;
   if(h+1n<=(t*u3/l2))throw Error("floor");
   const negL=t*l3-h*u2, negU=t*u3-h*l2;
   const posL=(h+1n)*l2-t*u3,posU=(h+1n)*u2-t*l3;
   if(negL<=0||posL<=0)throw Error("sign");
   const tests=up ? [[h,negL,negU,1n,0n],[h+1n,posL,posU,0n,t]]
                  : [[h+1n,posL,posU,1n,t]];
   for(const [j,l,u,g,c] of tests){
    const check=(m,d)=>d*3n*m*(3n*m-8191n)-S*(g*8188n*3n*m+c*(3n*m-8191n));
    if(check(max,l)<0n)throw Error("not excluded");
    if(t===argT&&j===argH&&check(max-1n,u)<0n)hit=true;
   }
 }
 if(!hit)throw Error("nonsharp integer ceiling for screen");
 const T=(max-25339n+24575n)/24576n;
 console.log([cap,up,max,T,argT,argH].map(String).join(" "));
}
audit(144n,297179n,false,94n,149n);
audit(144n,1309800n,true,53n,84n);
audit(1440n,3122252n,false,971n,1539n);
audit(1440n,62524525n,true,665n,1054n);
```
