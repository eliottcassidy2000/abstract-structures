# An exact odd-coordinate character clock for the residual Erdős 935 rail

Let α=1+√2, α^d=q_d+P_d√2, j positive even, and Q=q_(4j). The [residual rail](https://github.com/eliottcassidy2000/math/blob/2156e88ea67698a925a8a25736e4170dfab64d17/research/littlewood-erdos935-twice-prime-kernel-remaining-pell-rail.md) needs Q=p times a square. The [off-index test](https://github.com/eliottcassidy2000/math/blob/fb8052574ae35971e4688e98ea02d216e86df139/research/heraclitus-erdos935-off-index-pell-characters.md) compares characters of q_d and P_d at a proposed kernel prime p to the Jacobi readings at Q. Here the entire odd-index family has a bounded list of representatives, and a valuation-one certificate eliminates the dyadic rung 8192.

## Coprimality and compression for every even j

For odd d, both coordinates are odd. If a prime ℓ divides q_d, the norm gives α^(2d)=1 modulo ℓ in its quadratic residue algebra. If ℓ divides P_d, then α^(2d)=−1 modulo ℓ and α^(4d)=1. But if ℓ divides Q, then α^(8j)=−1, so the 2-adic order depth is v₂(j)+4. Hence both coordinates are automatically coprime to Q. All odd shifts are eligible, not only d=j±1. For d=j±r with r odd, α^(4d)≡1 modulo either coordinate. It follows that Q≡q_(4r) modulo that coordinate (use α^(−4r) for the minus sign). Jacobi reciprocity then gives the test using the small index 4r, with no extra coprimality assumption.

The full odd coordinate test wants (q_d/p)=(q_d/Q) and (P_d/p)=(P_d/Q). It suffices to test the two readings at **d=1,3,…,2j−1**, once p passes the quartic condition. Here the right-hand denominators are Jacobi symbols, not a primality claim about Q.

Indeed, modulo Q and p, increasing d by 4j gives
```
q_(d+4j) ≡ 2 P_(4j) P_d
P_(d+4j) ≡   P_(4j) q_d.
```
At p, P_(4j)^2≡−1/2, so its character is the quartic sign of 2, equal to +1 for a passing p. At Q, use P_(4j)=2q_(2j)P_(2j): the symbol of q_(2j) is +1 since Q≡−1 modulo q_(2j) and q_(2j)≡1 mod 4. The symbol of P_(2j) is +1 since Q≡1 modulo P_(2j); use its odd part and (2/Q)=1. Thus the shift swaps the two readings for both denominators. Negating d leaves the characters unchanged since Q,p≡1 mod 4. These operations reduce every odd d to the displayed positive interval, with the swap recorded. This is a compression of necessary tests, not their sufficiency for a prime kernel.

## Independently checkable exclusions

| Dyadic base j | Divisor p | q_(4j) mod p² | Failing test |
|---:|---:|---:|:---|
|8|257|14649|q_9 has sign −1 at p, +1 at 17; quartic passes|
|32|1492993|2065606577262|P_33 has sign −1 at p, +1 at 17; quartic and q_33 pass|
|8192|6684673|16168218585100|quartic sign −1 (both adjacent odd-coordinate tests pass)|
|8192|8519681|39945154824894|quartic sign −1|

The p² residues are nonzero multiples of the verified primes, so each has valuation one. In particular the last pair already gives two distinct odd-valuation primes at the same base. By the [first-apparition reduction](https://github.com/eliottcassidy2000/math/blob/b978a8c90e92ce98d91c0b4b8699b70d2f47c243/research/erdos935-twice-prime-pell-first-apparition-two-indices.md), exclusion at a dyadic base excludes its possible odd lift. This leaves other dyadic bases and the unrestricted problem open.

## Three archive transfers

- [One-sided hidden split](https://github.com/eliottcassidy2000/abstract-structures/blob/77d3680a10faf7e5adaee8b0fa2c68d8de003356/abstract-concepts/gilbreath-hidden-split-one-sided-hole-threshold.md) has an analogous support-vs-mark distinction in a different setting: reflection preserves a support but may move the named witness. Here index reflection keeps characters, whereas the half-translation swaps the two coordinate names.
- [Rule 90 weighted silence](https://github.com/eliottcassidy2000/abstract-structures/blob/a037e87193e61e1b330781362c700c4a2deaeceb/abstract-concepts/gilbreath-pascal-weighted-silence-linear-recursion.md) compresses a long sampled word to one dyadic register. The present exact compression comes instead from a quadratic-unit period plus a two-coordinate swap.
- [Recamán marked inverse pair](https://github.com/eliottcassidy2000/math/blob/a06a1ef1d71f6e65adb282537e0871d59c3475c5/research/euclid-recaman-normalizer-one-pair-cube-seam.md) separates a named inverse map from its unmarked shadow. The ordered character pair is what makes the signed index shift recoverable.

## Replay of the four explicit certificates

```js
console.log((()=>{
const mul=([a,b],[c,d],m)=>[(a*c+2n*b*d)%m,(a*d+b*c)%m];
function pow(n,m){let a=[1n,1n],r=[1n,0n];for(;n;n>>=1,a=mul(a,a,m))if(n&1)r=mul(r,a,m);return r;}
function ep(x,n,p){let y=1n;for(;n;n>>=1n,x=x*x%p)if(n&1n)y=y*x%p;return y;}

const data=[[8,257,"14649",1,9,0],[32,1492993,"2065606577262",1,33,1],[8192,6684673,"16168218585100",-1,0,0],[8192,8519681,"39945154824894",-1,0,0]];
for(const [j,P,res,quart,d,i] of data){
 for(let f=2;f*f<=P;f++)if(P%f===0)throw Error("nonprime fixture");
 const p=BigInt(P),v=pow(4*j,p*p)[0];
 if(!v||v%p||v.toString()!==res)throw Error("valuation");
 if(ep(2n,(p-1n)/4n,p)!==(quart===1?1n:p-1n))throw Error("quartic");
 if(d){
   const [Q,T]=pow(d,17n);
   const x=pow(d,p)[i];
   if(ep(i?T:Q,8n,17n)!==1n||ep(x,(p-1n)/2n,p)!==p-1n)throw Error("shift");
 }
}
return "verified";
})());
```
