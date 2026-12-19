# All 256 Wolfram rules: center controls and a dyadic transfer obstruction

The [three Rule 30 prize questions](https://www.rule30prize.org/) concern the infinite center of a single impulse: eventual periodicity, equal limiting frequencies, and the computation-time question. This census addresses none of those infinite statements by itself. It gives exact finite comparators and an all-depth structural obstruction to importing the standard Gilbreath parity shortcut. It complements the [Rule 30 characteristic-language card](https://github.com/eliottcassidy2000/abstract-structures/blob/b712239caf8b8202e04b77bf3726043025557323/abstract-concepts/rule30-quiet-prefix-left-clock-and-observable-split.md), whose observer is not the center.

## Center census and all-rule two-step census

Time zero is included. Across the 256 elementary rules, the numbers of distinct center prefixes at lengths 8, 16, 32, 64, 256, 1024, 4096 are 31,35,35,35,35,35,35. This does **not** claim 35 infinite sequences. For the Rule 30 trace specifically, only 30 and 86 agree through time 6, and 86 is its reflection, hence agrees for all time by symmetry of the impulse and observation. The last other matches to break were 175 and 245 at time 6, and 62 and 118 at time 5. Rule 30 has 2,028 ones in the first 4,096 center entries; this is not a limit result.

Say a rule decimates at two steps if its two-step value on a five-cell window depends only on the first, third, and fifth input cells. Exactly 28 rules qualify:
```
0,5,8,10,15,51,60,64,80,85,90,95,102,105,150,153,160,165,
170,175,195,204,239,240,245,250,253,255.
```
Of these, 12 give exactly the same truth table on the coarse grid (0,60,90,102,150,153,165,170,195,204,240,255). The comparison allows nonlinear controls that decimate accidentally, not just additive linear rules.

## A marked obstruction at every depth, not just two steps

In the moving frame let U(x)_i=x_i XOR (x_(i+1) OR x_(i+2)); the output U^t(x)_0 is ordinary Rule 30 on the full ordered dependency interval 0,…,2t. At the all-zero configuration its Boolean mixed difference in input coordinates 1 and 2t is exactly one for every t≥1.

To see it, telescope updates at index zero. Under a flip at input 1, U^s(x)_1 always toggles by left permutivity and U^s(x)_2 never changes. Thus the one-bit difference of the output in address 1 is the XOR over 0≤s<t of 1 XOR U^s(x)_2. Flipping input 2t affects none of the terms for s<t−1 by the light cone. At s=t−1 it changes the one remaining term: from the all-zero board a single impulse at 2t propagates on the fastest left edge two positions per U-step (the local motif 001 maps to 1). This proves the mixed difference.

So no exact coarse grid consisting solely of every d-th input from the left endpoint, d≥2, determines this family of full-cone outputs at any finite positive depth. This rules out that specific shortcut; it is **not** a lower bound for computing the fixed single-impulse center entry.

## Why the Gilbreath shortcut is different

Every nonconstant sitewise binary factor φ of integer absolute difference on {0,…,H}, with H≥1, is parity or its complement. Indeed a factor's two-input update is symmetric; its two diagonal entries both equal φ(0), and its off-diagonal entry must be the opposite (otherwise setting one input to zero forces φ constant). After removing φ(0) this is exactly XOR. The pair (n,1) implies ψ(n)=ψ(n−1) XOR ψ(1); nonconstancy forces ψ(1)=1. In particular the [inverse-Pascal hot-prefix framework](https://github.com/eliottcassidy2000/abstract-structures/blob/6f7f83022c48edfc627d0f239348306149b5d7c9/abstract-concepts/gilbreath-shiu-exit-pascal-heat-persistence.md) and forward parity decimation do not transport to Rule 30 through a sitewise binary quotient of absolute difference. On a dyadic ring of width 2^s, the parity operator D=I+S even satisfies D^(2^s)=0; dividing the integer state after each such block gives eventual zero for every bounded integer edge. That is an exact control, not a model for the center prize.

## Replays

```js
function two(r,x){
 const a=(r>>(x&7))&1, b=(r>>((x>>1)&7))&1, c=(r>>((x>>2)&7))&1;
 return (r>>(a|(b<<1)|(c<<2)))&1;
}
const good=[],self=[];
for(let r=0;r<256;r++){
 const a=new Int8Array(8).fill(-1); let fail=false;
 for(let x=0;x<32;x++){
  const i=(x&1)|((x>>1)&2)|((x>>2)&4), y=two(r,x);
  if(a[i]>=0&&a[i]!==y)fail=true;
  a[i]=y;
 }
 if(!fail){good.push(r);if(a.reduce((m,y,i)=>m+(y<<i),0)===r)self.push(r);}
}
if(good.length!==28||self.length!==12)throw Error("decimation");
const T=4096,M=(1n<<BigInt(2*T+3))-1n,K=1n<<BigInt(T+1), seq=[];
for(let r=0;r<256;r++){
 let x=K,s="";
 for(let t=0;t<T;t++){
  s+=(x&K)?"1":"0";
  const l=(x<<1n)&M,b=x,c=x>>1n,L=l^M,B=b^M,C=c^M;
  const a=[L&B&C,L&B&c,L&b&C,L&b&c,l&B&C,l&B&c,l&b&C,l&b&c];
  x=0n;for(let i=0;i<8;i++)if((r>>i)&1)x|=a[i];
 }
 seq.push(s);
}
const lengths=[8,16,32,64,256,1024,4096];
if(lengths.map(t=>new Set(seq.map(s=>s.slice(0,t))).size).join()!=="31,35,35,35,35,35,35")throw Error("prefix");
if(seq.map((s,r)=>s.slice(0,7)===seq[30].slice(0,7)?r:-1).filter(r=>r>=0).join()!=="30,86")throw Error("Rule 30");
```

## Affine center controls and the 4–8 split

All 16 affine elementary rules have eventual single-impulse center period at most two. Subtract the spatially uniform background, whose bit itself has period at most two after one step. The perturbation evolves by multiplication by A X⁻¹+B+C X in the binary Laurent polynomial ring. Its center at time n is the constant coefficient. Halve the time by Frobenius when n is even; when n is odd the factor A X⁻¹+B+C X follows an even-exponent polynomial, so only B contributes to the constant coefficient. Hence the defect center is 1 for n=0, and B for every n>0. In particular no affine control supplies a proof of center aperiodicity.

Enumerating all input words of lengths 9 and 17 shows that the four- and eight-step decimators are the same 20 rules: 0,8,15,51,60,64,85,90,102,105,150,153,165,170,195,204,239,240,253,255. These are the 16 affine rules plus four constant-square degeneracies. Each resulting coarse rule at depth four is affine, and its square gives exactly that same coarse rule on the doubled grid (equivalently the depth-four background offset has already stabilized if it is constant). Therefore these 20 persist at every larger dyadic depth. The finite census excludes any other rule at depth four or eight; it does not exclude a new nonaffine collapse at a later dyadic depth in general. Rule 30 is excluded at every depth by the mixed difference above.

To replay the additional census, for t=4 and 8 and each of the 2^(2t+1) input words, repeatedly apply the local rule to all consecutive triples, shortening the word by two at each update. For each of the eight assignments at positions 0,t,2t verify whether the final bit stays constant over the omitted inputs.
