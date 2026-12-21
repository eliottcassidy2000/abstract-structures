# Four binary tournament digits encode the Gilbreath prime residues

Let $A(n)$ be the [unlabeled tournament count A000568](https://oeis.org/A000568), and let $U(2p)=A(2p)/2^p$. For an odd prime $p\ge7$, put $t=(p-1)/2$. Then
[
 U(2p)\equiv (5t-6t^2-8t^3)/3\pmod {16}.
]
Hence the four bits immediately above the guaranteed $p$ zero bits determine $p\bmod32$, with no loss at any lower bit cutoff. The prime 5 adds 8 to this formula, and the lowest bit also works at 3. This is a prime-indexed result, not a formula at arbitrary even tournament orders.

## Read from the odd-cycle diagram

Use the [odd-cycle divisor diagram](https://github.com/eliottcassidy2000/abstract-structures/blob/717e7b0d7bb2d029ecfdd620d355cfea620044da/concepts/marked-path-jet-comparison/tournament-odd-cycle-divisor-diagram.md) or [Moon's Burnside derivation](https://mirrors.xmission.com/gutenberg/4/2/8/3/42833/42833-pdf.pdf). A partition into odd lengths $l_i$ contributes to $U$ with numerator exponent $\sum_{i<j}\gcd(l_i,l_j)-c/2$, where $c$ is the cycle count. The denominator is $\prod l_i\prod m_l!$, for multiplicities $m_l$. Odd parts are units 2-adically.

* For $c\ge6$, the valuation is at least $c(c-2)/2-v_2(c!)\ge7$, so no term survives mod 16.
* For $c=4$, the baseline exponent is 4. Distinct lengths vanish; two repeated pairs cost at least two extra gcd units, so they vanish as well. A surviving double or triple must repeat only the length 1. The surviving profiles are the insertion of two 1s into an unordered coprime odd pair of sum $2p-2$, including the pair with 1 (which gives the triple). All contribute 8 mod 16. Their count is $\varphi(2p-2)/2$, even for $p\ge5$ since $2p-2\ge8$ is divisible by 4. A quadruple is impossible because $2p\equiv2\pmod4$.
* For $c=2$ the equal pair $(p,p)$ has valuation $p-2$, giving the correction at 5. Every distinct pair is coprime because its gcd divides $2p$ and neither length can be a multiple of $p$. Thus the read is the sum of $[a(2p-a)]^{-1}$ over $a=1,3,\ldots,p-2$. These products are all $1\bmod4$, so their inverse is $2-a(2p-a)\bmod16$. The sums $\sum a=t^2$ and $\sum a^2=t(4t^2-1)/3$ give the displayed polynomial.

The polynomial $f$ is an isometry on the 2-adic addresses: $3(f(t)-f(s))/(t-s)=5-6(t+s)-8(t^2+ts+s^2)$ is odd. In particular the map on any prefix of the four available low bits is a permutation.

## Exact translation and its obstruction

At consecutive odd primes $p_i$, let $b_i=U(2p_i)\bmod2$. Then the parity of the half-gap $h_i=(p_{i+1}-p_i)/2$ is $b_i\oplus b_{i+1}$. The parity of every order-$d$ absolute-difference row from these half-gaps is therefore $\Delta^{d+1}b_i$ over $\mathbb F_2$: the adjacent-XOR Pascal triangle, equivalently Rule 90 in tilted coordinates. The independent initial gap at prime 2 must be supplied to use this on the wall. Four digits recover the entire raw half-gap row mod 16, and every subsequent row mod 16 **if** the integer comparison signs are supplied. The four digits do not determine those signs.

For an actual-prime obstruction, the consecutive triples $(233,239,241)$ and $(1321,1327,1361)$ both have residue tuple $(9,15,17)\bmod32$. Their identical four-bit tournament readings decode to the same raw half-gaps mod 16, $(3,1)$. But the true half-gaps are $(3,1)$ and $(3,17)$, so the first folded values are 2 and 14 mod 16. This is an interior sign collision, not a counterexample to Gilbreath. The result transfers existing parity certificates between representations; it does not recover prime adjacency from tournament counts.

## Three archive lenses

* [Early Gray-code tournament experiments](https://github.com/eliottcassidy2000/math/blob/4092d3beac3f6d9c220dc30091a406396aa53f49/05-knowledge/results/gray_code_tournament_s20l.out) preserve the effect of a named arc flip. Here the named mark is a prime index; it is what lets the read be differenced along consecutive primes.
* [Gilbreath's mod-32 prime aliases](https://github.com/eliottcassidy2000/math/blob/4092d3beac3f6d9c220dc30091a406396aa53f49/research/gilbreath_mod32_cubic_prime_alias_and_all_orders_20261214.md) keep signed gate chains. The new pair gives a short collision even before higher-order chain effects.
* [The MRB dyadic four-phase wrap](https://github.com/eliottcassidy2000/math/blob/4092d3beac3f6d9c220dc30091a406396aa53f49/research/shannon-mrb-full-normal-closure-dyadic-four-phase-wrap.md) is another warning that a residue shadow can omit a real transition. The omitted datum here is the sign of a comparison, not a field automorphism; there is no claimed identity with MRB amplitudes.

## Exact replay

The following direct odd-partition replay checked all 52 primes from 5 through 251 and found the consecutive-prime collision by sieving. Only the 2- and 4-cycle sectors are needed by the valuation bound.
```js
function check(){
const gcd=(a,b)=>b?gcd(b,a%b):a;function v2(x){let a=0;while(x%2===0){x/=2;a++;}return a}
function normalized(n){let total=0,ns=0;function f(left,lo,A,E,need){if(!need){
let z=1,v=0;for(let i=0,s=0;i<A.length;i++){s=i&&A[i]===A[i-1]?s+1:1;let t=v2(s);v+=t;z=(z*A[i]*(s>>t))%16;}
const k=E-v;if(k<0)throw Error("bad valuation");if(k<4){ns++;let inv=1;while(inv*z%16!==1)inv+=2;total=(total+(1<<k)*inv)%16;}return;}
if(need===1){if(left>=lo&&(left&1))f(0,left,[...A,left],E+A.reduce((a,x)=>a+gcd(x,left),0)-.5,0);return;}
for(let j=lo;j*need<=left;j+=2)f(left-j,j,[...A,j],E+A.reduce((a,x)=>a+gcd(x,j),0)-.5,need-1);
}
f(n,1,[],0,2);f(n,1,[],0,4);return [total,ns]}
const N=120000;const composite=new Uint8Array(N+1);for(let p=2;p*p<=N;p++)if(!composite[p])for(let k=p*p;k<=N;k+=p)composite[k]=1;
let primes=Array.from({length:N-4},(_,i)=>i+5).filter(x=>!composite[x]), same=new Map(),ex;
for(let i=0;i+2<primes.length;i++){let a=primes.slice(i,i+3),key=a.map(x=>x%32).join(","),x=Math.abs(2*a[1]-a[0]-a[2])/2,old=same.get(key);if(old&&old.x%16!==x%16){ex=[old,{a,x}];break;}same.set(key,{a,x});}
const rows=primes.filter(x=>x<=251).map(p=>{let t=(p-1)/2;return [p,...normalized(2*p),((5*t-6*t*t-8*t*t*t)/3%16+16+(p===5?8:0))%16]});
if(rows.some(([p,u,n,f])=>u!==f))throw Error(JSON.stringify(rows.filter(([p,u,n,f])=>u!==f)));
return {ex,checked:rows.length, sample:rows.slice(0,9)}
}
console.log(check());
```
