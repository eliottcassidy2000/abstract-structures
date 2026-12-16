# Sharp two-hit Pascal seams at widths 4096 and 8192

Extend the [free-third-letter result through 2048](https://github.com/eliottcassidy2000/math/blob/caedb3e946c4e72513b7310c514a9a7599d7b0bd/research/gilbreath-two-local-first-hits-sharp-through-width-2048.md) using an independent prime-by-prime divisibility reduction and a physical-gap replay. The first two letters are 1 and 5, the third letter a is free, the filler C and scale K are positive even, 3∤C, and the common-offset Pascal masks have width b. Every prime wheel must admit the combined offsets. A strict first exceedance over each seam's own starting gap must occur at depth b at both local seams (two separate cones).

Let P denote the product of primes ≤b+1 and G the product of all such primes other than 3 for which the normalized low-wheel test below fills. For b=4096 and 8192 respectively, the unique minimum largest gap is **2P+32449 G** and **2P+6893 G**. Both have a=13 and middle gap P. The excess over 2P divided by 2P is less than 10^-355 and 10^-699 respectively. These are exact finite-width optima, not an all-width or consecutive-prime theorem.

## Reduction

The unit-filler ternary wheel forces alternating/full first two blocks in this order, with K≡C mod 3. A third alternating mask is possible only for a≡1 mod 3 and starts on its mark; a full one is possible only for a≡2 mod 3. Set F=C+5K and H=C+aK. The local cones give first-hit conditions C<3K and (a−10)K>C, by taking differences of the gaps at the boundary after the constant parts. In particular F/8<K<F/5, a≥11, and H>2F. Since the middle block contains b+1 addresses in arithmetic progression with stride F, P divides F. Under a realized cap strictly below 19P/8, necessarily F=P; a full third block would also force P|H and is excluded. Finally H=F+(a−5)K>(a+3)F/8, so the only possible alternating letter is 13 (a≥16 would exceed the cap). Both minima are below this threshold by their checked witnesses, so this reduction is exhaustive.

For a fixed p≤b+1 other than 3, the union at F=0 either collapses if p|K or has exactly the support of the normalized tape with F=0,K=1, up to a unit. Define G by including p exactly when that normalized tape fills. Thus G|K is necessary and sufficient on the small primes other than 3. In particular 2|G. Put Q=P/(3G). Then F/G=3Q, K/G=J has to lie strictly between 3Q/8 and 3Q/5, and J is nonzero mod 3. Since G is a unit at every high wheel, it is enough to check the normalized tape at (3Q,J) on primes b+1<p≤3b+1; larger primes cannot fill by cardinality. Test successive J in increasing order. At 4096 the first passing J is floor(3Q/8)+4057, after 2704 rejected J with 3∤J. At 8192 it is floor(3Q/8)+862, after 574 such rejected J. The largest gap equals G(3Q+8J)=2P+G(8J−3Q). Strict increase in J proves uniqueness. First hits remain local; this does not compute the original wall's subsequent composite trace.

## Archive draws
- [Tropical Fibonacci product](https://github.com/eliottcassidy2000/math/blob/86fe1ab1a78b702f03a2667e68fce706bfec7348/05-knowledge/results/tropical_cluster_dynamics.out): the archive keeps the active inequality, not only the extremal value. Here the proof records the first rejecting prime of each near-minimal candidate.
- [Frobenius cusp density](https://github.com/eliottcassidy2000/math/blob/86fe1ab1a78b702f03a2667e68fce706bfec7348/research/polynomial_divisor_cusp_sizes_recover_frobenius_root_counts_20261214.md): small-prime labels carry information the collapsed phase cannot recover; here separating the actual factors of G from the high residues is essential, not just recording |G|.
- [Graceful-tree coefficient floor](https://github.com/eliottcassidy2000/math/blob/86fe1ab1a78b702f03a2667e68fce706bfec7348/07-reflections/rooted-tree-balanced-graceful-monomial-floor-scout-20260728.md): a global lower floor need not be attained once there is a local obstruction. Likewise H>2P alone does not price the vetoes immediately above 2P.

## Exact integer replay

```js
function prime(n){for(let d=2;d*d<=n;d++)if(n%d===0)return false;return n>1} const primes=n=>Array.from({length:n-1},(_,i)=>i+2).filter(prime);
function good(b,p,F,K,a){let x=0,count=1;const S=new Uint8Array(p);S[0]=1;const A=(F-4*K)%p, C=(F-5*K)%p, H=(C+a*K)%p;for(let i=0;i<3*b;i++){x=(x+(i<b?(i%2?C:A):i<2*b?F:a%3===2||i%2===0?H:C))%p;if(x<0)x+=p;if(!S[x]){S[x]=1;if(++count===p)return false}}return true}
function forced(b,a){return primes(b+1).filter(p=>p!==3&&!good(b,p,0,1,a))}

for(const [b,delta,exponent] of [[4096,32449,355],[8192,6893,699]]){
 const G=forced(b,13).reduce((g,p)=>g*BigInt(p),1n);
 const P=primes(b+1).reduce((g,p)=>g*BigInt(p),1n), F=P/G;
 const high=primes(3*b+1).filter(p=>p>b+1),counts={};
 let J;
 for(J=F/8n+1n;5n*J<F;J++){
  if(J%3n===0n)continue;
  const veto=high.find(p=>!good(b,p,Number(F%BigInt(p)),Number(J%BigInt(p)),13));
  if(veto===undefined)break;
  counts[veto]=(counts[veto]||0)+1;
 }
 const E=8n*J-F,H=F+8n*J,C=F-5n*J;
 if(E!==BigInt(delta)||E*10n**BigInt(exponent)>=2n*F||H*8n>=19n*F||C<=0n||C>=3n*J)throw Error("bound");
 for(const p of primes(3*b+1)){
  const q=BigInt(p);
  if(!good(b,p,Number(P%q),Number((G*J)%q),13))throw Error("physical wheel");
 }
 const n=Object.values(counts).reduce((a,b)=>a+b,0);
 if(n!== (b===4096?2704:574))throw Error("veto count "+n);
 console.log(b,E.toString(),(J-F/8n).toString(),n,counts);
}
```
