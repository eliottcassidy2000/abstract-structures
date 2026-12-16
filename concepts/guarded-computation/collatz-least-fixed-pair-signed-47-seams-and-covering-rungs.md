# The least signed 47 seams on the fixed pair of Collatz joins

The [two fixed length-32 square joins](https://github.com/eliottcassidy2000/abstract-structures/blob/40bb1cf949117540a422c682fe6c3cc62794117f/concepts/guarded-computation/collatz-fixed-square-joins-least-seed-and-length-66.md) coexist with either raw signed 47 seam, as the [rung-nine progressions show](https://github.com/eliottcassidy2000/math/blob/9f1f8d97327bc92be19b034d3f41016880add8d9/research/collatz-winning-pair-no-square-parameter-but-signed-47-seams.md). The least actual seed for each sign over **all** rungs k≥7 is already at **k=7**:

| seam sign | Pell exponent e | first window i | shortcut times |
|---|---:|---:|---|
| minus | 2226945034550680 | 1 | 5 and 9 |
| plus | −2471260421989355 | 3 | 11 and 15 |

These minima hold either when all windows are allowed or when requiring k−i even, the parity of the original square-parameter stencil. The negative exponent is essential for the plus minimum: allowing only e≥0 loses a genuine seed. The parameter m is not a square, by the mod-17 argument in the preceding note; the 47 seam is an equality-of-table-entries pattern, not a new join or a shifted square chord.

## Compute all marked phases, then test the window

Reuse P,J,K and U from the fixed-pair proof. Positive seeds satisfy B=(8Jv²+K)/P, with u+v√6=(1+√6)U^e and v>0 for either sign of e. Membership requires a P condition, plus v₂(B)=3k with k≥7 and B/2^(3k)≡1 mod 8. For purposes of finding the minimum, the eight CRT classes for B integral and 2²¹|B suffice as candidates. Their modulus is N=967004684156928. By the bound U^|e|/4<v<2U^|e| and U>9, strictly increasing |e| orders seeds by height. Checking the eight classes with translates −3N,…,3N includes all representatives of absolute size at most the upper displayed magnitude. Of the first 42 representatives by absolute size, ten pass the dyadic condition. The first seven passing seeds have no seam; the eighth has the minus sign, the ninth has none, the tenth has the plus sign. Their nonzero residues B mod 47 are respectively 11,16,44,32,32,44,44,24,14,35.

On any rung put Z_i=9B(9/8)^i/64 for i=0,…,k−2, where the formula modulo 47 uses the inverse of 64. Thus Z_0≡42B and Z_(i+1)≡7Z_i. The seam tests are Z_i≡41 for plus and Z_i≡6 for minus. The unit U has period 23 modulo 47; it has no zeros of B mod 47 on its 23-state Pell orbit. Each phase has exactly one eligible seed sign and one first window i mod 23. There are ten plus phases and thirteen minus phases. The largest least i is 19, so **k=21 is the first rung at which all 23 phases have a seam** without the parity condition. With the original parity requirement, replace i by i+23 when its parity disagrees with k. The first covering rung is **41 among odd rungs**, and **44 among even rungs**. These cutoffs are attained because every e mod 23 can be realized at each fixed rung: one known rung-k solution can be advanced by a common period of the mod-P and dyadic tests coprime to 23.

## Exact small replay

```js
const E=[4920977179n,13043710528n,5666050279n,12298637428n];
const F=[23573n,64920n,89109n,130456n];
const P=14755320499n,J=3n**20n,K=92064214136n,A=P-1n,T=131072n,N=A*T/2n,M=2n**100n;
const abs=x=>x<0n?-x:x,m=(x,p)=>(x%p+p)%p;
function clock(e,p){
 let a=1n,b=1n,c=5n,d=e<0n?-2n:2n;
 for(e=abs(e);e;e>>=1n){
  if(e&1n)[a,b]=[m(a*c+6n*b*d,p),m(a*d+b*c,p)];
  [c,d]=[m(c*c+6n*d*d,p),m(2n*c*d,p)];
 }return [a,b];
}
const entries=[],limit=2471260421989355n;
for(const a of E)for(const b of F){
 if((a-b)%2n)continue;
 let e=a;while(m(e,T)!==b)e+=A;
 for(let j=-3n;j<=3n;j++)if(abs(e+j*N)<=limit)entries.push(e+j*N);
}
entries.sort((a,b)=>abs(a)<abs(b)?-1:1);
function z0(e){const [,v]=clock(e,47n);return m(42n*3n*(8n*J*v*v+K),47n);}
const hits=[],bs=[];
for(const e of entries){
 const [,v]=clock(e,M);
 let B=m(8n*J*v*v+K,M),d=0;
 if(!B)throw Error('need more precision');
 while(B%2n===0n){d++;B/=2n;}
 if(d<21||d%3!==0||m(B*P,8n)!==1n)continue;
 const k=d/3;let z=z0(e);bs.push(Number(m(28n*z,47n))); // 28·42≡1
 for(let i=0;i<=k-2;i++,z=z*7n%47n){
  if(z===41n||z===6n)hits.push([String(e),k,i,z===41n?'+':'-',(k-i)%2===0]);
 }
}
if(entries.length!==42||bs.join()!=='11,16,44,32,32,44,44,24,14,35')throw Error('sorted lifts');
if(JSON.stringify(hits)!=='[["2226945034550680",7,1,"-",true],["-2471260421989355",7,3,"+",true]]')throw Error('minima');
const ledger=[];
for(let e=0n;e<23n;e++){
 let z=z0(e),j=[];for(let i=0;i<23;i++,z=z*7n%47n)if(z===41n||z===6n)j.push([i,z===41n?'+':'-']);
 if(j.length!==1)throw Error('unique');ledger.push(j[0]);
}
const first=p=>Math.max(...ledger.map(([i])=>i+(i%2===p?0:23)))+2;
if(ledger.filter(x=>x[1]==='+').length!==10||first(0)!==44||first(1)!==41||Math.max(...ledger.map(x=>x[0]))!==19)throw Error('cover');
```

## Three unrelated archive transfers
- [Wallis–Pochhammer fiber weights](https://github.com/eliottcassidy2000/math/blob/ac1292e697bbc45030b757821c31456e60733068/04-computation/pochhammer_merge_s196.py) distinguish the parameter-dependent starting index from the universal recurrence: here the tabulated first window i₀ depends on the exponent phase, but the next opportunity is always i₀+23.
- [Gray-coded compressor](https://github.com/eliottcassidy2000/math/blob/e35d7257d70955f907d186d53c6715594346adc1/04-computation/tpress_v2.py) separates the first bitplane from inter-plane residuals: a mod-47 match must remain a separate test from (v₂(B), odd part mod 8), since dropping the second changes which seed wins.
- [Wilson quotient versus the first Giuga congruence](https://github.com/eliottcassidy2000/math/blob/36bcab2cb43954e8803bd170b9a3ddbdd5368340/01-canon/theorems/THM-4651-giuga-sum-at-p-squared-is-the-wilson-quotient-and-the-korselt-giuga-parity-divide.md) shows why a first-level residue does not record the lifted quotient. The 47 seam certificate is deliberately not an equality of orbit vertices, a σ-divisor-sum constraint, or a descent claim.
