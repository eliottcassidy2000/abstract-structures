# A binary Gilbreath wall has its first backwards spectrum holes at five columns

The [sparse-pulse lemma](https://github.com/eliottcassidy2000/abstract-structures/blob/2aaae66ef8a57528f0f3f0bd5570e21f69af5a27/abstract-concepts/gilbreath-arbitrary-sparse-binary-tail-pulse-budget.md) propagates a binary guard left. The [cap-two gate](https://github.com/eliottcassidy2000/abstract-structures/blob/bdb39f2722dbb1cbb2bb169cc5d3401c3d38d700/abstract-concepts/gilbreath-cap-two-alternating-pulse-interval-gate.md) shows what can obstruct that propagation. In the reverse direction, a finite trace at the actual left wall gives constraints on integer heights to its right; the parity and Pascal maximum alone are not sufficient.

Let (x_j(t+1)=|x_j(t)-x_{j+1}(t)|) with column zero the half-gap wall, and let (E) shift forward in time. Define the nonnegative deficit
```
D_j(t) = x_j(t) + x_j(t+1) - x_(j+1)(t).
```
Each deficit is either zero (incoming right value at least the current left value) or (2x_j(t+1)) (incoming right value at most the current left value). Thus over the **integers**:
```
x_d(t) = (1+E)^d x_0(t) − Σ_(j=0)^(d−1) (1+E)^(d−1−j) D_j(t).
```
This gives the exact weighted deficit from the Pascal upper limit; no positive and negative defects compensate. The bound is sharp for every finite left trace: choose the larger inverse at every cell. If the left trace is binary, choosing the smaller inverse everywhere is legal and gives the binary XOR output, so the smallest height is exactly the parity. These two extremizers say nothing about intervening heights.

## First holes

For a binary left trace of length (d+1) the attainable output in column (d) need not fill that parity interval. Up to (d=4) all traces do fill it. The first two holes at (d=5) are:
```
left trace 001100: maximum 20, parity even, missing 16.
left trace 011100: maximum 25, parity odd,  missing 21.
```
There are exactly six hole-bearing binary traces at distance six and twenty at distance seven.

For the hole at 16, start from the all-sum rows for `001100`:
```
001100
01210
1331
464
10 10
20
```
To lose exactly 4 at the output, the first nonzero sign defect (or defects, if several occur on the first affected row) must cost at most 4, with each cost weighted by its remaining Pascal coefficient. The only such first choice is to replace the last 4 in `464` by 2, from the source pair `3,1`. This costs 2. After that choice every later nonzero defect costs at least 4, so the total cannot be 4. The other hole and the all-trace cutoff admit the short exhaustive replay below. The obstruction is an integer compatibility condition: simple modular checks and the sharp Pascal maximum both permit the missing value.

```js
function spectrum(top){
 let S=[top];
 while(S[0].length>1){
  const T=new Map();
  for(const w of S){
   const line=[];
   function extend(i){
    if(i+1===w.length){T.set(line.join(),line.slice());return;}
    const [a,b]=[w[i],w[i+1]];
    line.push(a+b);extend(i+1);line.pop();
    if(b>0&&a>=b){line.push(a-b);extend(i+1);line.pop();}
   }
   extend(0);
  }
  S=[...T.values()];
 }
 return S.map(a=>a[0]).sort((a,b)=>a-b);
}
for(let d=1;d<=7;d++){
 const holes=[];
 for(let a=0;a<2**(d+1);a++){
  const w=Array.from({length:d+1},(_,i)=>a>>i&1);
  const S=spectrum(w), H=[];
  for(let i=S[0];i<S.at(-1);i+=2)if(!S.includes(i))H.push(i);
  if(H.length)holes.push([w.join(''),H]);
 }
 console.log(d,holes.length,d===5?holes:[]);
}
```

This is complete because the scalar equation (b=|a-c|) has exactly the nonnegative solutions (c=a+b) and, when (a\ge b), (c=a-b). Each generated triangular array is an actual finite forward difference trajectory from its initial row. The saturation example does not rely on treating cells as independent.

Both six-bit traces really occur in the leading half-gap time column of the consecutive primes below 10,000: `011100` first starts at depth 20, with column-five height 1; `001100` first starts at depth 32, with height 0. In the finite replay with column five present over all six observed times, their occurrence counts were 21 and 19, respectively, and every corresponding column-five height was the binary minimum. Thus these are actual prime-wall motifs; the forbidden large heights are model obstructions, not observed close calls. This does not prove the leading column stays binary.
