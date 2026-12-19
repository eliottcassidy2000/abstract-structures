# A 215-row witness, and a stronger 219-row trial

Two exact refinements of [the 219-row witness](https://github.com/eliottcassidy2000/math/blob/636f70d4320c58ff202fb4ea292b8f6c290a84ad/research/riemann-projective-strip-219-rows-beats-half-disk.md):

| positive rows | construction | certified upper bound | fixed-point estimate |
| --- | --- | ---: | ---: |
| 215 | same ellipse formula, cutoff 216 | −1.64703020 | −1.647030229273304 |
| 219 | adjusted rational widths | −1.64703146 | −1.647031463639328 |

Both beat the half-disk, which is above −1.64702961. The first row of the table reduces the known sufficient width; the second improves the unrestricted upper bound. Neither claims a minimum. The thickness of the strip and the coefficient are separate objectives. In the ellipse family, a floating-point scan of cutoffs 60–600 found separated winning pockets near 216–222, 325–331, and above 520. Those pockets are scouting data, not certified intervals or exclusions. The two profiles in the table are certified.

The following replay adapts Riemann's integer logarithm and square-root checker. Its analytic tail and roundoff bounds are unchanged (logarithm error <10⁻²⁹, energy error <10⁻¹⁹); the displayed comparisons have slack more than 10⁻⁹ for the quoted upper bounds. In the second trial, all that matters to the proof is the listed integer width vector. Each width is divided by W=Σφ(i)w_i; no optimizer is trusted. W is 103136683395 and 9999999991, respectively.

```js
function verify(H, supplied, ceiling){
const S=10n**35n, A=10n**9n;
function isqrt(n){let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){const y=(x+n/x)/2n;if(y>=x)return x;x=y;}}
const c=Array.from({length:Number(H)},(_,i)=>i);for(let p=2;p<c.length;p++)if(c[p]===p)for(let i=p;i<c.length;i+=p)c[i]=c[i]/p*(p-1);
const w=[0n];if(supplied)w.push(...supplied.map(BigInt));else for(let i=1n;i<H;i++)w.push(isqrt((A*A*(H*H-i*i))/(H*H*i*i)));
const q=w.map((a,i)=>a*BigInt(c[i])),W=q.reduce((a,b)=>a+b,0n);
function series(a,b){let z=(a-b)*S/(a+b),zz=z*z/S,t=z,R=0n;for(let k=1n;k<=89n;k+=2n){R+=t/k;t=t*zz/S;}return 2n*R;}
const ln2=series(2n,1n);
function L(a,b){let k=0n;while(a>=2n*b){b*=2n;k++;}while(a<b){a*=2n;k--;}return series(a,b)+k*ln2;}
let U=-3n*W*W*S;
for(let i=1;i<w.length;i++){
 U+=2n*q[i]*q[i]*L(w[i],W)+4n*W*q[i]*L(BigInt(i),1n);
 for(let j=1;j<i;j++){
  const u=w[j]+w[i],v=w[j]-w[i];
  U+=BigInt(c[i]*c[j])*(u*u*L(u,2n*W)-(v?v*v*L(v,2n*W):0n));
 }
}
const D=2n*W*W*S;
const piLow=314159265358979n, B=100000000000000n;
const disk=L(piLow,6n*B)-S;
if(!(100000000n*U< ceiling*D && 100000000n*disk> -164702961n*S))throw Error("failed");
return {W:String(W),scaledEnergy:String(U*10n**15n/D),diskLower:String(disk*10n**15n/S), wFirst:w.slice(1,8).map(String)};
}

console.log(verify(216n, null, -164703020n));
console.log(verify(220n, [95115918,47617327,31742664,23804230,19043184,15866384,13597869,11897410,10573199,9513228,8646928,7924724,7313461,6789374,6334115,5935916,5585290,5273349,4994082,4742572,4514434,4307035,4118002,3944566,3784786,3637281,3500546,3373524,3255391,3145006,3041676,2944807,2853540,2767523,2686383,2609677,2537198,2468539,2403227,2341111,2282097,2225833,2172139,2120857,2071684,2024611,1979608,1936411,1894895,1854990,1816557,1779581,1744031,1709732,1676587,1644593,1613676,1583815,1554995,1527081,1500044,1473860,1448406,1423704,1399745,1376465,1353882,1331951,1310581,1289776,1269567,1249896,1230735,1212062,1193801,1175979,1158611,1141651,1125112,1108967,1093164,1077725,1062655,1047895,1033429,1019279,1005418,991846,978575,965556,952778,940260,927974,915923,904106,892504,881132,869970,858981,848185,837602,827201,816975,806920,796995,787233,777660,768234,758952,749807,740777,731882,723136,714508,705987,697590,689300,681123,673064,665105,657257,649521,641873,634319,626866,619498,612229,605055,597948,590914,583973,577106,570304,563579,556913,550317,543811,537367,530985,524660,518377,512156,505999,499889,493828,487824,481863,475955,470113,464311,458554,452842,447153,441495,435880,430303,424773,419285,413815,408370,402961,397581,392238,386924,381613,376325,371080,365850,360635,355436,350240,345065,339919,334775,329625,324486,319355,314235,309137,304033,298926,293817,288684,283544,278398,273233,268058,262873,257655,252411,247169,241903,236608,231279,225875,220418,214944,209411,203814,198147,192371,186506,180550,174464,168245,161895,155370,148658,141757,134591,127159,119418,111209,102460,93052,82690,71047,57421,39832], -164703146n));
```

## Archive lenses

- [The discrete arc polarization lemma](https://github.com/eliottcassidy2000/math/blob/adcc06e29aa8a1e6906698d30cbc1adb17ab3f1b/01-canon/theorems/LEM-030-discrete-riesz-polarization-Zn.md): symmetry sorts the support without deciding how far it extends; here intervals are centered but the occupied heights are arithmetic.
- [The Lonely Runner all-scales discrepancy note](https://github.com/eliottcassidy2000/math/blob/adcc06e29aa8a1e6906698d30cbc1adb17ab3f1b/07-reflections/the-cost-of-all-scales-discrepancy-lonely-runner.md): checking one scale does not justify extrapolation to its neighbors. The cutoff sweep tests this idea, while the checker certifies only two points.
- [The archived 3-cycle independence-polynomial scan](https://github.com/eliottcassidy2000/math/blob/adcc06e29aa8a1e6906698d30cbc1adb17ab3f1b/05-knowledge/results/ip_3cycle_fast.out#L14-L19): the k=6 computation reports the exact coefficient 215 in place of a predicted 200. This is an independent occurrence of 215 and a reminder to retain exact row totients rather than average them away. No correspondence between the polynomial count and strip width is claimed.
