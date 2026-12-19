# Fixed-width Rule 30 edge sources have a dyadic two-clock

In the actual single-impulse Rule 30 orbit, write the update as the linear Rule 150 operator L=1+X+X⁻¹ plus the adjacent-product source S_t(i)=u_t(i)u_t(i+1), as in the [stationary Duhamel decomposition](https://github.com/eliottcassidy2000/math/blob/e0c6002c1e53f7201a529536c2057043eebffb6d/research/fermat-rule30-stationary-dyadic-forcing-clock.md). Retain only the sources on a fixed finite set of moving rays i=εt+d, ε=±1. Evolve those sources under L and read the resulting contribution at any fixed site I and times m·2^k+δ with fixed integers m≥1 and δ. **The contribution is eventually two-periodic in k.** For the high-X strip at the center and δ≥0 it is eventually constant. The low-X strip already attains genuine alternation with rays d=1,2,3.

This concerns the actual orbit sampled for its sources; it neither replaces its nonlinear update nor classifies the complete center signal. Unlike a finite early-source cutoff, every retained ray continues indefinitely.

## Wing recursion

In inward distance j from i=t on the high-X edge, the next bit is the old bit at j XOR the OR of the bits at j−1,j−2, with negative inward distances zero. Inductively the first w bits are periodic from time zero with power-of-two period: integrating each periodic toggle can at most double the period. On the low-X edge i=−t+j the next bit is the bit at j−2 XOR the OR of the bits at j−1,j. Over a period of the earlier coordinates, the map on bit j is either constant or a permutation of two bits. Thus the first w bits are eventually periodic with power-of-two period. The adjacent products on any fixed strip inherit the corresponding assertion.

## Cartier certificate

For one ray, let a_s be its pulse at time s, let h be its preperiod, and let P=2^p be a multiple of its eventual period. Enlarge P so that h+|d−I|+|δ|+2<P. The pulse series is B(v)/(1−v^P), deg B≤P+h−1. Over F₂ the shifted linear response is

    t^(1−δ) X^(d−I) B(tX^ε) / ((1−tL)(1−tX^ε)^P).

The output in question is the coefficient of t^(mP') X^0 for P'=2^k. Write the response over Q^P for Q=(1−tL)(1−tX^ε) by multiplying the numerator by (1−tL)^(P−1). The time exponents are strictly between −P and 3P and space exponents strictly between −3P and 3P. Let D keep precisely terms with both exponents even and halve their exponents. Since Q^P=Q(t^P,X^P), applying D p times leaves a numerator over Q supported on time degrees 0,1,2 and space exponents −2,…,2. Each further operation sends the numerator N to M(N)=D(NQ). The 15-dimensional box is invariant. The replay verifies M⁴=M² on every basis monomial for each sign, proving the claimed bound after p+2 reductions. For the high-X edge with I=0 and δ≥0, the source is purely periodic and nonzero rays have d≤0. The initial exponent bounds improve to −P<time<2P and −2P<space<2P, giving a six-dimensional invariant box where M³=M².

For the low-X example, the first five inward bits read as the binary masks 1,7,19,27,19,27,…, so P=8 is valid for the three selected rays (h=2). The two-clock certificate applies from k=5; the replay below checks opposite values there and at k=6. Therefore the alternation is exact, not a finite pattern guess.

```js
for(const e of [-1,1]){
 const Q=[[0,0],[1,-1],[1,0],[1,1],[1,e],[2,e-1],[2,e],[2,e+1]];
 for(const r of [1,2]){
  const W=2*r+1, n=W*(r+1), apply=v=>{
    let z=0;
    for(let j=0;j<n;j++)if(v>>j&1){
     let u=(j/W)|0,x=j%W-r;
     for(const [a,b] of Q)if(!((u+a)&1)&&!((x+b)&1))
      z^=1<<(((u+a)/2)*W+(x+b)/2+r);
    }
    return z;
  };
  for(let j=0;j<n;j++){
    const v=apply(apply(1<<j)),w=apply(v);
    if(v!==(r===1?w:apply(w)))throw Error("Cartier relation");
  }
 }
}
const U=x=>((x<<2)^(x|(x<<1)))&31;
if([1,7,19,27,19].slice(0,4).some((x,i)=>U(x)!==[7,19,27,19][i]))throw Error("wing");
const n=4096,z=1n<<4104n;let x=z,v=0n,sample="";
for(let t=0;t<=n;t++){
 if(t&&!(t&(t-1)))sample+=(v&z)?"1":"0";
 const S=(x&(x>>1n))&(14n<<BigInt(4104-t));
 v=v^(v<<1n)^(v>>1n)^S;
 x=(x<<1n)^(x|(x>>1n));
}
if(sample!=="0101010101010")throw Error(sample);
```

The [Rule 30 prizes](https://rule30prize.org/) concern the full fixed-seed center. The open forcing problem is now specifically about the spatially widening interior, which is not controlled by this wing calculation.
