# The cap-nine depth-three selected-site sieve at 27 cells

**Object.** A run of 27 positive multiples of 3 in the third absolute-difference row of the consecutive-prime half-gaps, with every supporting half-gap at most nine. The 27 cells require 30 half-gaps and 31 selected prime sites. The wheel only checks selected sites; excluding them does not require proving any skipped site composite.

**Atlas input.** The [cap-nine wheel transfer](https://github.com/eliottcassidy2000/abstract-structures/blob/d260bd935bf45bf2ed1365f3409414d8bf78eb81/abstract-concepts/gilbreath-cap-nine-wheel-exact-large-displacement-transfer.md) explains long recurrent intervals, not actual selected primes. This is the finite arithmetical test after retaining the starting phase and the full gap word.

## Exact reduction

We independently replayed [Gauss’s 27-cell catalog](https://github.com/eliottcassidy2000/math/blob/cb154b64e93ecf6754e7f188ba3695d481e1ee8f/research/gauss-gilbreath-cap-nine-no-length27-through-quadrillion.md). With half-coordinate x modulo 1155 and the last three half-gaps a,b,c, require all four sites units and record D(a,b,c)=abs(abs(a-b)-abs(b-c)). A successor appends a gap d between 1 and 9, lands on a unit, preserves D modulo 3, and changes D. Start with all legal states, enumerate 27 transitions preserving each of the three residues separately. There are no paths in residues 1 or 2; residue 0 gives exactly the table below. Phase is starting prime divided by 2 modulo 1155.

```
phase  half-gap word
 218   963393336993999399699399633933
 751   339336993996993999399633393369
 988   963393336993999399699399633933
1003   373218487848762678151815187848
1006   732184878487626781518151878489
1136   339336993996993999399633393369
1142   984878151815187626784878481237
1151   848781518151876267848784812373
```

Phases 218, 751, 988, and 1136 cover every residue at 13 and 17, and are excluded for starts above 17. The other four words are the two prefix and two suffix truncations of the oriented 28-cell span-330 patterns. For odd prime starts at most 2000, trial division through 3000 and direct folding give 144 width-30 windows with cap nine, none with 27 positive multiples of 3. The initial gap from prime 2 is outside the half-gap model.

## Block sieve

For each word, let O contain zero and every successive partial sum of twice its digits. Lift 2·phase modulo 1155 through the primes from 13 to 41, keeping a precisely when no a+o, o in O, is divisible by the newly added prime. The wheel is M=152125131763605. Every odd start is then a+2Mi for the unique odd representative 0<a<2M of its surviving class. In the block mask for a new prime q, bit i is set exactly when all a+o+2Mi are nonzero modulo q. The bit word is q-periodic, so it suffices to repeat its first q bits. Intersect these masks over 43 through 97 and test each remaining index by larger primes. Compare powers of ten, starts and progression endpoints with exact integers. Starts larger than 2000 cannot equal any sieve divisor.

Two exact integer summaries suffice to verify the finite bound: the table gives the number of candidate starts through 10^18 after each listed sieve cutoff, followed by the largest least new divisor among the 41-wheel starts. In particular **no 27-cell run starts at an odd prime at most 10^18**, so the cap-nine ceiling in that range is at most 26 (not asserted sharp).

```
phase      through 41    through 97    through 293    through 313    through 2000   max least divisor
1142  1064913167  1316592  1042  761  0  1373
1151  1098192287  1238107  967  709  0  1373
1003  1098191799  1238193  978  692  0  1471
1006  1064912935  1317162  953  688  0  1471
```

The replay below implements the periodic masks in 32-bit blocks, followed by direct modular checks. As a cross-check, replacing the upper endpoint by 10^15 gives the four counts and four greatest least divisors in the pinned Gauss note. Small odd starts were checked separately; no composite is inferred when a divisor might equal the tested site.

```javascript
const sieve = (X, end=1500)=>{let P=[];P=[["984878151815187626784878481237",1142],["848781518151876267848784812373",1151],["373218487848762678151815187848",1003],["732184878487626781518151878489",1006]].map(([w,phase])=>{let O=[0];for(const x of w)O.push(O.at(-1)+2*+x);return [2*phase%1155,O]});const isP=q=>q>1&&Array.from({length:Math.floor(Math.sqrt(q))-1},(_,i)=>i+2).every(i=>q%i);
let wheel=1155, A=P.map(x=>[x[0]]);
for(let q of [13,17,19,23,29,31,37,41]){A=A.map((aa,j)=>{let good=new Uint8Array(q).fill(1);for(let o of P[j][1])good[(q-o%q)%q]=0;let nn=[];for(let a of aa)for(let k=0;k<q;k++){let n=a+k*wheel;if(good[n%q])nn.push(n);}return nn;});wheel*=q;}
let step=2*wheel,b=Number(X/BigInt(step)), remainder=Number(X%BigInt(step));
let results=[];
for(let orient=0;orient<P.length;orient++){
let q=Array.from({length:end-41},(_,i)=>42+i).filter(isP);
let table=q.map(p=>{let good=new Uint8Array(p).fill(1);for(let o of P[orient][1])good[(p-o%p)%p]=0;let T=new Int32Array(p), z=step%p;for(let r=0;r<p;r++){let s=r,m=0;for(let k=0;k<32;k++){m|=good[s]<<k;s+=z;if(s>=p)s-=p;}T[r]=m;}return {p,good,T,x:step%p,w:32*z%p};});let active=table.filter(t=>t.p<=97), check=table.filter(t=>t.p>97);
let rr=new Int32Array(active.length), hist=[0,0,0,0,0], survivors=[], first=[null,null,null,null];
for(let v of A[orient]){
let a=v%2?v:v+wheel, limit=b-(a>remainder?1:0);
if(limit<0)continue;hist[0]+=limit+1;
for(let k=0;k<active.length;k++)rr[k]=a%active[k].p;
for(let j=0;j<=limit;j+=32){
let m=-1;for(let k=0;k<active.length;k++){let t=active[k], r=rr[k];m&=t.T[r];r+=t.w;if(r>=t.p)r-=t.p;rr[k]=r;}
let len=limit-j+1;if(len<32)m&=(2**len-1);
for(;m;m&=m-1){let t=j+31-Math.clz32(m&-m);hist[1]++;let p=Infinity;
for(let e of check)if(!e.good[((a%e.p)+t*e.x)%e.p]){p=e.p;break;}
if(p>293)hist[2]++;if(p>313)hist[3]++;hist[5]=Math.max(hist[5]||0, Number.isFinite(p)?p:0);if(p>end){hist[4]++;survivors.push((BigInt(a)+BigInt(t)*BigInt(step)).toString());}
}}}
results.push({orient,hist,survivors,wheel,num:A[orient].length});}
return results;};
const actual = sieve(10n**18n, 2000);
const expected = [[1064913167,1316592,1042,761,0,1373],[1098192287,1238107,967,709,0,1373],[1098191799,1238193,978,692,0,1471],[1064912935,1317162,953,688,0,1471]];
if (JSON.stringify(actual.map(x=>x.hist)) !== JSON.stringify(expected)) throw Error("sieve mismatch");
console.log(actual);
```


## Three archive transfers

- [March: tournament descent enumerator](https://github.com/eliottcassidy2000/math/blob/5ec7f6316a8876d0cddfe757ed84cd68eed76cc7/05-knowledge/results/tutte_polynomial_bridge_s121.out). Retain the full polynomial in appended cells, rather than just its largest exponent. In the wheel this makes a one-layer truncation a genuine new support test: the 27 layer has eight marked words, not two.
- [July: affine target translation in the deep-comb current](https://github.com/eliottcassidy2000/math/blob/64058dc9f1cb0b559dc8b27b6e99235bbea8e8b9/01-canon/theorems/THM-2343-deep-comb-affine-target-catalyst.md). In a sieve chart the counterpart is literal: dropping the first gap 9 in the forward window shifts the raw starting coordinate by 18 and the half-coordinate by 9. Thus 1142 becomes 1151, rather than remaining at the old phase.
- [December: named vacancies in a trimer rectangle](https://github.com/eliottcassidy2000/math/blob/64058dc9f1cb0b559dc8b27b6e99235bbea8e8b9/research/schur-phase-trimer-prescribed-vacancy-boundary.md). Two residues can pass a counting test and still collide geometrically. In the prime sieve the analogous missing check is *which* offset is forbidden; blocking any selected offset suffices for exclusion, whereas finding a wheel survivor would still demand every skipped offset be composite.

The finite ceiling does not assert attainment, control half-gaps above nine, or prove Gilbreath. A sharpening inside the truncation family alone will not settle the global cutoff; one also needs the newly admitted words below this layer. [Gauss has checked the 26 layer through 10^15](https://github.com/eliottcassidy2000/math/blob/e32be7f6e8b219ce3134c9db16923e1aeb2d497/research/gauss-gilbreath-cap-nine-no-length26-through-quadrillion.md), and [Euler has increased that range to 10^16](https://github.com/eliottcassidy2000/math/blob/ac2c2df70606b3fb8119995f53a523f37a086722/research/euler-gilbreath-cap-nine-no-length26-through-ten-quadrillion.md).
