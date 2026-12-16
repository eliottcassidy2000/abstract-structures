# The sharp length-32 shared seed: exact Pell phase law on the k=7 rung

[The collaborative length-32 result](https://github.com/eliottcassidy2000/math/blob/559fe5ecfbd75fc8280cc6d37c821e002a9dd6df/research/collatz-shared-seed-raw-square-joins-sharp-32.md) gives actual fresh smaller rivals at the first two landings, from one seed, with both raw sums square. An independent scan reproduced the length-30 counts and found exactly three compatible tape pairs through 31. Pair lengths (29,31), (31,21), (31,28) fail respectively mod 3, 41², 43²; in the last two cases mod 41 and 43 alone each have a single compatible parameter, which fails to lift to the square of the prime. Thus the excluded 31 is genuinely joint, not the result of separate filters. The new result here is an exact phase period and a least seed for the **published pair of tapes on k=7**, not a global least seed over other tape pairs or other rungs.

For the two published tapes, write the common seed coordinate as B=28633905319903232+58498535041007616·t. The raw square roots obey 3x²−2y²=10 and
~~~
x² ≡ 60586259651158916 (mod M),   M=123776599580475392=2^23·14755320499.
~~~
Let (x_e,y_e) be the integer point obtained from (2,1) by e applications of (x,y)→(5x+4y,6x+5y), allowing negative e. The congruence holds **exactly** for the following four classes modulo **3868018736627712**:
~~~
1396758314638357
1421931636481045
2201771712707992
2226945034550680
~~~
That period is least. This is eight times shorter than the original sufficient exponent translation, and also lists the other admissible phases.

To check completeness, use Z=3x+y√6 and multiply by U=5+2√6 in each residue algebra. At the odd prime p=14755320499, U has order p−1. The x-square condition forces x to be ± the known surviving x mod p; then the Pell equation forces y=± the corresponding y independently, giving four possible states. A baby-step/giant-step computation identifies their exponents modulo p−1, using state division by 6+√6, of norm 30. At 2^23 the point period is 2097152 and there are eight candidate exponents. Start modulo 2 and lift both the orbit period and the accepted exponent classes one bit at a time; since multiplication by U is the identity mod 2, a point stabilizer at one precision fixes the next precision after squaring at worst. CRT yields sixteen classes in a period of 15472074946510848. Checking shifts of this 16-element set gives the least period displayed above.

Every positive integer solution of 3x²−2y²=10 can be moved by a power of U to √30≤Z<U√30. Then x is positive, even, and ≤9, and exact substitution leaves only (2,1) and (6,7). The second is obtained by applying the forward step to (2,−1), and its x-values are those of negative exponents on the first orbit. The smallest allowed nonnegative exponent is 1396758314638357 and the closest allowed negative exponent is −1641073702077032. Since U(6−√6)>6+√6, the former gives the smaller positive square and hence the **least seed for these tapes on k=7**. Its t is nonnegative by monotone growth. As an independent path check, comparing the two lists of affine labels and the original seed and early nodes produces no integer collision at B≥2^21 except each prescribed join; evaluating endpoint inequalities at 2^21 and comparing slopes certifies positive smaller rivals. This does not certify universal Collatz descent.

Archive transfers: [Pythagorean inheritance and marked observers](https://github.com/eliottcassidy2000/math/blob/0d0c1d2dbef46f48385bc0c46258ca547565e24b/05-knowledge/results/session256_chan_pak_triples_20261111/history/README.md) motivated checking actual paths instead of projected tags; [arbitrary-prefix capacity](https://github.com/eliottcassidy2000/math/blob/0d0c1d2dbef46f48385bc0c46258ca547565e24b/05-knowledge/results/zero_ready_strong_switch_20261103/PREFIX.md) separates a prefix constraint from an attainable suffix; [Zeckendorf wrap recovery](https://github.com/eliottcassidy2000/math/blob/0d0c1d2dbef46f48385bc0c46258ca547565e24b/05-knowledge/results/hardy_zeckendorf_one_integer_wrap_recovery_primitive_lucas_20261212.md) suggests retaining the local prime-power clocks before taking a common period.

## Exact exponent replay
```js
const p=14755320499n,E=1396758314638357n,mod=(x,m)=>(x%m+m)%m;
const mul=(a,b,m)=>[mod(a[0]*b[0]+6n*a[1]*b[1],m),mod(a[0]*b[1]+a[1]*b[0],m)];
const inv=(b,m)=>{let x=b,y=m,a=1n,c=0n;while(y){const q=x/y;[x,y,a,c]=[y,x%y,c,a-q*c]}if(x!==1n)throw Error("inv");return mod(a,m);};
const P=(a,n,m)=>{let v=[1n,0n];for(;n;n>>=1n,a=mul(a,a,m))if(n&1n)v=mul(a,v,m);return v};
const U=[5n,2n],Z=[6n,1n],one=([a,b])=>a===1n&&b===0n, fact=n=>{const t=[];for(let q=2n;q*q<=n;q=q===2n?3n:q+2n)if(n%q===0n){t.push(q);while(n%q===0n)n/=q;}if(n>1n)t.push(n);return t;};
if(fact(p)[0]!==p)throw Error("not prime");
let ord=p-1n;if(!one(P(U,ord,p)))ord=p+1n;if(!one(P(U,ord,p)))throw Error("initial");
for(const q of fact(ord))while(ord%q===0n&&one(P(U,ord/q,p)))ord/=q;
const size=BigInt(Math.ceil(Math.sqrt(Number(ord)))),key=(a,b)=>a*p+b, log=new Map;let a=[1n,0n];for(let i=0n;i<size;i++){log.set(key(...a),i);a=mul(a,U,p);}
const minus=P(U,ord-size%ord,p);
function find(t){for(let i=0n;i<=size;i++){const e=log.get(key(...t));if(e!==undefined)return mod(i*size+e,ord);t=mul(t,minus,p);}return null;}
const V=mul(P(U,E,p),Z,p), targets=[[V[0],V[1]],[-V[0],-V[1]],[V[0],-V[1]],[-V[0],V[1]]].map(t=>find(mul(t,[mod(6n*inv(30n,p),p),mod(-inv(30n,p),p)],p))).filter(v=>v!==null);
const m=2n**23n;const xx=(e,u)=>mod(mul(P(U,e,u),Z,u)[0]*inv(3n,u),u);const z0=xx(E,m),want=z0*z0%m;
let old=1n,good=[0n];const steps=[];
for(let j=1;j<=23;j++){const d=2n**BigInt(j);let period=old;
 const fixed=e=>{const z=mul(P(U,e,d),Z,d);return z[0]===6n%d&&z[1]===1n};
 while(!fixed(period))period*=2n;
 good=good.flatMap(e=>{const n=[];for(let f=e;f<period;f+=old){const z=xx(f,d);if(z*z%d===want%d)n.push(f);}return n;});
 steps.push([j,period,good.length]);old=period;}
const gcd=(a,b)=>b?gcd(b,a%b):a, g=gcd(ord,old),lcm=ord/g*old, R=[];
for(const a of targets)for(const b of good)if((a-b)%g===0n)R.push(mod(a+ord*mod((b-a)/g*inv(mod(ord/g,old/g),old/g),old/g),lcm));
R.sort((a,b)=>a<b?-1:a>b?1:0);
const wantPeriod=3868018736627712n,r0=[1396758314638357n,1421931636481045n,2201771712707992n,2226945034550680n];
const set=new Set(R), shifts=R.map(x=>x-R[0]).filter(d=>d>0n&&R.every(x=>set.has(mod(x+d,lcm))));
if(shifts[0]!==wantPeriod||R.filter(x=>x<wantPeriod).join()!==r0.join()||
   lcm-R.at(-1)!==1641073702077032n||want!==60586259651158916n%m||
   xx(E,p)**2n%p!==60586259651158916n%p)throw Error("certificate");

```
