# Sixteen-runner skew bound below 0.44134 by marked endpoint probes

This improves the [first-pocket bound 0.4434](https://github.com/eliottcassidy2000/math/blob/316eda150006b32481c8460f21c0e0fcb8c7aa1e/research/lonely-runner-sixteen-first-lap-integer-pocket-fence.md) in exactly its zero-axis region with u≤3/5. It does not claim to remove a modular gate or solve the conjecture. The move is to keep a named time at the boundary of a safe interval, as in the [phase observer atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/prime-clock-time-tomography/README.md), and require every such time to have a blocker. Compare the distinct [prime-31 endpoint method](https://github.com/eliottcassidy2000/math/blob/d9eee02799ec60c08b9f04cc7feada75dc22d3d0/research/lonely-runner-p31-signed-endpoint-cycle-gates.md): no residue or primality assumption is used here.

Normalize the fastest moving speed to 1. The remaining speeds are l, u and twelve intermediate coordinates, in [l,u]. Let φ(y)=y^(1/15)/(1+y), and let q=φ(1/14), its global maximum. The inherited shape expression is 15 times the product of φ at the fourteen speeds. The relaxed bound is P(u,l)=15q^12φ(u)φ(l). When a middle speed is ≥15/m>1/14, improve it by the factor φ(15/m)/q.

## One probe in each nonempty pocket

The old pocket j gives u≥A=15/(16j+1) and l≤B=1/(16j−1). In pockets j=2 through 9, respectively, take m=63,81,97,111,113,129,159,175. At normalized time m/16 the fastest speed is at distance 1/16 because m≡±1 mod 16. The first two closed safe intervals for any other speed y are [1/m,15/m] and [17/m,31/m]. These m satisfy A≥17/m and B≤15/m. Hence a counterexample must have l<1/m, u>31/m, or some middle speed >15/m (it could lie in a later bad interval, which only strengthens the necessary inequality). By monotonicity of φ below and above 1/14, the three upper bounds are P(A,1/m), P(31/m,B) and P(A,B)φ(15/m)/q. All are below 0.44134; the largest is the middle-speed cap at j=8, about 0.441330104. Pockets 10 through 14 satisfy the bound already without another probe. Beyond 14, the independent optimal u is 1/14 and the cap decreases with j, as in the previous calculation.

## Two probes when the common first safe interval is empty

Now l<u/15. Set F(u)=P(u,u/15), increasing up to the root of 30−208u−28u²=0 and decreasing afterwards, by differentiating. The root is between 0.14153 and 0.14154.

- If u≤17/159 or u≥31/159, bound directly by F at the relevant endpoint.
- If l≤1/143, the bound is F(15/143). For u below 15/143 use the increase of F; for u above it use the decrease of φ(u) with the fixed cap φ(1/143).
- If 17/159≤u≤17/143 remains, probe m=159. Both extreme speeds are safe, so a middle speed exceeds 15/159. Bound by F(17/143)φ(15/159)/q.
- Otherwise probe m=143. Both extremes are safe (u≤31/159<31/143, l≥1/143 and l≤1/25<15/143), so a middle speed exceeds 15/143. Bound by max F times φ(15/143)/q.

All these caps are below 0.44134. The bounds and interval checks are exact: the replay raises the shape to the fifteenth power and uses integer cross multiplication.

```js
const gt=([a,b],[c,d])=>a*d>b*c;
const mul=([a,b],[c,d])=>[a*c,b*d];
const pow=([a,b],n)=>[a**BigInt(n),b**BigInt(n)];
const ph=([a,b])=>[a*b**14n,(a+b)**15n];
const pref=mul([15n**15n,1n],pow(ph([1n,14n]),12));
const cost=(u,l,m)=>m?mul(mul([15n**15n,1n],pow(ph([1n,14n]),11)),mul(mul(ph(u),ph(l)),ph([15n,m]))):mul(pref,mul(ph(u),ph(l)));
const check=(v)=>{if(!gt(pow([22067n,50000n],15),v))throw Error('bound');};
const F=([a,b],m)=>cost([a,b],[a,15n*b],m);
const probes=[63n,81n,97n,111n,113n,129n,159n,175n];
for(let j=2n;j<=14n;j++){
 let A=[15n,16n*j+1n],B=[1n,16n*j-1n];
 if(j>=10n){if(gt([1n,14n],A))A=[1n,14n];check(cost(A,B));continue;}
 const m=probes[Number(j)-2];
 if(![1n,15n].includes(m%16n)||gt([17n,m],A)||gt(A,[31n,m])||
   gt(B,[15n,m])||gt([1n,14n],[15n,m])||gt([1n,14n],A)||
   gt(B,[1n,14n]))throw Error("probe region");
 check(cost(A,[1n,m]));check(cost([31n,m],B));check(cost(A,B,m));
}
const D=100000n, a=14153n,b=14154n;
const poly=x=>30n*D*D-208n*x*D-28n*x*x;
if(poly(a)<=0||poly(b)>=0)throw Error("empty maximizer");
for(const rat of [[17n,159n],[15n,143n],[31n,159n]])check(F(rat));
check(F([17n,143n],159n));
const phiUpper=(r)=>[b*(r*D)**14n,(a+r*D)**15n];
const pref11=mul([15n**15n,1n],pow(ph([1n,14n]),11));
check(mul(pref11,mul(mul(phiUpper(1n),phiUpper(15n)),ph([15n,143n]))));
```

## Three archive transfers

- [Beatty–Pell staircase addresses](https://github.com/eliottcassidy2000/math/blob/1fb5f5d00a363ecf1fbc6ddbce8bf7d6173aceac/07-reflections/beatty-pell-crossover-word-and-lrc-address-ledgers.md): retain the integer lap and two boundary marks, analogous to retaining the Pell carry rather than just the visible side token.
- [Unit-norm rotations](https://github.com/eliottcassidy2000/math/blob/1fb5f5d00a363ecf1fbc6ddbce8bf7d6173aceac/07-reflections/the-unit-norm-group-the-rotation-rank-and-the-cyclotomic-floor-s699.md): field count is not a count of independent phases. Likewise the two probes use a common normalized time axis, not independent hypothetical times per runner. This uses the archive's correction, not its speculative chromatic formula.
- [Golay packing audit](https://github.com/eliottcassidy2000/math/blob/1fb5f5d00a363ecf1fbc6ddbce8bf7d6173aceac/07-reflections/sphere-packing-eight-twentyfour.md): the corrected note separates perfection of the length-23 code from the extended length-24 code. Our analogous scope check is that a bound for the marked pocket is not global modular gate clearance.
