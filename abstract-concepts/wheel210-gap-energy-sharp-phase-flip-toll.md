# A sharp wheel-210 gap-square bound with parity changes

[Euclid's squared-gap floor](https://github.com/eliottcassidy2000/abstract-structures/blob/1a917cbc94ba5d728ad7baace064bc9cfe328eb5/abstract-concepts/alternating-prime-wheel-sharp-gap-square-budget.md) can be transferred without deleting any primes. Let Q be the sum of squared ordinary gaps in a strip of 2n gaps with all vertices coprime to 210. Let C count successive half-gap bits that **agree** (equivalently, boundaries of the mismatch runs relative to either alternating template). Then
`5Q + 1422 C ≥ 548 n − 1854`.
The coefficient 1422 is best possible with slope 548 and any bounded intercept, on wheel integers. Neither the number of wrong bits nor the length of a wrong burst enters directly. A long reversed-phase burst contributes only at its observed boundaries. For C=0 use Euclid's smaller intercept 1600.

## Exact finite certificate

A state (a,p) consists of a wheel unit and the parity expected on the next half-gap. Between a and b, choose the least strictly positive g congruent to b−a mod 210 and to 2p mod 4. The edge to (b,1−p) has cost 5g²−274. A flip edge (a,p)→(a,1−p) costs 1422. Every strip maps to a path in this graph by picking its initial bit and inserting one flip exactly when successive actual gap parities agree. Its physical gap is never smaller than the least positive one. An integer potential h with h(b)≤h(a)+cost proves the bound by telescoping; max h−min h=1854. Here is a standalone verifier in JavaScript, including the actual potential.

```js
const gcd = (a,b) => { while (b) [a,b]=[b,a%b]; return a; };
const R = Array.from({length:210},(_,i)=>i).filter(i=>gcd(i,210)===1);
const h = [-1054,-1408,-1182,0,-254,-608,-94,-448,-702,-1136,-542,-896,-990,0,-254,-496,-590,-944,-270,-784,-1038,0,-878,-1232,-1326,0,-94,-432,-686,-1280,-1374,-48,-1054,-1568,-1822,-400,-494,-1008,-174,-688,-782,-816,0,-736,0,-336,-830,0,-510,-1024,-1278,0,-1118,-1472,-318,-1072,-1166,0,-846,-1360,-1454,-32,-286,-800,-126,-480,-574,-1008,-1262,-80,-174,-528,-622,-816,-302,-816,-1070,0,-910,-1264,-1358,0,-254,-864,-958,-1312,-638,-1152,-1406,0,-1246,-1600,-1854,-592,-366,-800];
let checks=0;
for (let a=0;a<R.length;a++) for (let p=0;p<2;p++) {
  const i=2*a+p;
  if (h[i^1]>h[i]+1422) throw Error("flip");
  checks++;
  for (let b=0;b<R.length;b++) {
    let g=(R[b]-R[a]+210)%210 || 210;
    if (g%4!==2*p) g+=210;
    if (h[2*b+(1-p)]>h[i]+5*g*g-274) throw Error("step");
    checks++;
  }
}
if (checks!==4704 || Math.max(...h)-Math.min(...h)!==1854) throw Error("scope");

const gaps=[4,6,8,6,4,6,2,4,6,8,6,4,6,8,6,4,6,12,2,12,6,4,6,8,6,4,6,8,6,4,2,6,4,6,8,6];
let x=103,C=0,Q=0;
for (let i=0;i<gaps.length;i++) {
  const g=gaps[i];
  x+=g; Q+=g*g;
  if (g%4===gaps[(i+1)%gaps.length]%4) C++;
  if (gcd(x,210)!==1) throw Error("unit");
}
if (x!==313 || Q!==1404 || C!==2 ||
    5*Q+1422*C!==274*gaps.length) throw Error("sharp cycle");
```

The cycle has 36 gaps, 2 flips counted cyclically, span 210 and squared cost 1404. Repeating it proves sharpness of the flip coefficient (the difference between cyclic and linear boundary counts stays bounded). This is not a claim of consecutiveness, a prime-run upper bound, or an upper bound in Erdős's empty-window problem.

## Three archive connections

- [Burst tariffs](https://github.com/eliottcassidy2000/abstract-structures/blob/25be1ca6a51282f425686b441dde4c9a5bb5c034/abstract-concepts/alternating-half-gap-exact-burst-tariffs.md): the phase toll should be paid at a seam, not at every flipped position. Here no deletion is needed, so squared gaps never merge.
- [Adjacent hot carries](https://github.com/eliottcassidy2000/math/blob/09e4cae3c19c27232ad2e83effe639c76fd4e75/research/gilbreath-adjacent-hot-carries-exact-reset-budget.md): one carried state transfers an exact local budget into the next stage.
- [Offset heights on endpoint graphs](https://github.com/eliottcassidy2000/abstract-structures/blob/a49774278a39084155ffa6d38ad3bedbd73a2643/abstract-concepts/relative-offset-two-length-exact-height.md): keeping the connecting graph is what supplies the sharp constant, not just a summary statistic such as a gcd or a run length.
