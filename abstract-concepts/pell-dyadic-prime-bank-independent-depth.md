# Pell prime banks: signs can be coupled while higher depths are independent

The [marked Pell clock](https://github.com/eliottcassidy2000/math/blob/20a3dba7d4c884edbde2954b7d04b7c4bea24292/research/gauss-erdos-367-935-sharp-transfer-and-marked-pell.md) in the lower-bound construction for Erdős #367/#935 uses u=3+√8, u^t=x_t+y_t√8. For each p in a finite bank of primes X/2<p≤X, p≡5 mod 8, let 2d_p be the order at depth one. The bank consists of eligible primes (so d_p is odd). Put H=lcm_p d_p and let λ_p be the largest λ for which u^(d_p)≡−1 modulo p^λ. The [sign-component formula](https://github.com/eliottcassidy2000/math/blob/6b6a8e27e22859f591c43b2740ccd8e01bae2921/research/erdos367-935-pell-common-clock-sign-components.md) partitions the allowed residues mod H by their compatible signs ε_p∈{−1,+1}.

**Claim.** Conditional on any one such residue class of t mod H, the excess valuations v_p(x_t²+1)−λ_p over all primes in the bank are mutually independent in natural density. Each has geometric tail p^(−r) for r≥0, regardless of the chosen signs. Hence prescribing extra depths r_p keeps the exact same number of sign classes modulo the new modulus H·∏p^r_p; each old sign class has exactly one lift to the new clock.

## Why the clocks separate

The field at p is nonsplit because 8 is a nonsquare when p≡5 mod 8. The norm-one group has order p+1, so d_p≤(p+1)/2. No marked prime p divides any d_q in the same dyadic bank: q<2p gives d_q≤p, and equality would require q=2p−1≡1 mod 8, impossible. Thus H is coprime to every marked prime. The new depth factors are disjoint from the common clock and from one another.

If 2t≡ε_p mod d_p, write 2t−ε_p=d_p m, with m odd. By the published factorization of x_t²+1 exactly one local factor vanishes modulo p. Its valuation is v_p(u^(d_p m)+1)=λ_p+v_p(m)=λ_p+v_p(2t−ε_p). For the first equality use the p-adic binomial lift on −u^(d_p), starting at 1 modulo p: its first nonzero coefficient is a unit in the nonsplit residue field, so raising to the pth power adds one digit for odd p, and a power coprime to p changes none. This proves the formula for all positive t and for both signs.

On t=t_0+Hj, the quantity 2t−ε_p is an invertible affine function of j modulo every p^r. Exactly one class at that prime works at depth r. Ordinary CRT makes the classes independent. Conditioning on any union of the compatible base classes leaves the same joint law, because it is identical on each class.

## First-hit bound, distinct from density

Write M=H·∏p^r_p. Any lifted hit at positive t has M dividing (2t−1)(2t+1). Therefore t≥sqrt(M+1)/2. On a branch where all signs agree the first hit across the two choices is exactly (M−1)/2. For a mixed sign branch, factoring M into the two products of component moduli gives the additional lower bound (max(M_+,M_−)−1)/2; it does not guarantee a near-square-root first hit. This cleanly separates the relative density of deeper lifts from their earliest realization.

For example, the half-orders for (149,157,173,197) are (75,79,87,9). Three primes are joined through 3, so there are four sign classes; none are lost when requesting higher depths. The caveat about a dyadic bank cannot be dropped blindly: 5 divides d_29=5, so increasing the 5-adic depth far enough connects the originally coprime clocks d_5=3 and d_29=5. The direct replay also probes p=13, where λ_p=2, not 1.

This is a marked-prime Pell result. It does not prove the pointwise upper bound for arbitrary triples or strengthen the unconditional lower bound without a new first-hit estimate.

## Exact replay

Checks 5,640 direct p-adic valuations of x_t²+1 computed from the quadratic norm unit. It includes mixed compatible components and all extra-valuation requests from zero through three in the example banks.

~~~js
function mul([a,b],[c,d],m){return [(a*c+8n*b*d)%m,(a*d+b*c)%m];}
function pow(t,m){let z=[1n,0n],b=[3n,1n];while(t){if(t&1n)z=mul(z,b,m);b=mul(b,b,m);t>>=1n;}return z;}
function ord(p){let z=[1n,0n];for(let i=1n;i<=p+1n;i++){z=mul(z,[3n,1n],p);if(z[0]===1n&&!z[1])return i;}throw Error(p);}
function val(z,p){let m=0;while(z&&z%p===0n){z/=p;m++;}return z?m:Infinity;}
function loc(p){let o=ord(p); let d=o/2n,f=pow(d,p**5n);return [Number(p),Number(d),Math.min(val(f[0]+1n,p),val(f[1],p))];}
function gcd(a,b){while(b){[a,b]=[b,a%b];}return a;}
function inv(a,m){let x=1n,y=0n,b=m;while(b){let q=a/b;[a,b]=[b,a%b];[x,y]=[y,x-q*y];}if(a!==1n)throw Error("inverse");return (x%m+m)%m;}
function crt(a,H,b,p){return a+H*(((b-a)*inv(H%p,p)%p+p)%p);}
let checks=0;
for(const ps of [[13n],[29n,37n,53n],[149n,157n,173n,197n]]){
 const G=ps.map(x=>loc(x).map(BigInt));
 const H=G.reduce((a,[p,d])=>a*d/gcd(a,d),1n);
 const phases=[];
 for(let t=0n;t<H;t++){
  if(!G.every(([p,d])=>(2n*t-1n)%d===0n||(2n*t+1n)%d===0n))continue;
  phases.push(t);
 }
 const expected=ps.length===1?2:ps[0]===29n?8:4;
 if(phases.length!==expected)throw Error(phases.length);
 for(let root of phases){
  for(let mask=0;mask<4**G.length;mask++){
   let t=root,M=H,options=[],m=mask;
   for(let [p,d,e] of G){
    const depth=BigInt(m%4);m=Math.floor(m/4);
    const sign=(2n*root-1n)%d===0n?1n:-1n;
    const mod=p**(depth+1n);
    const s=(sign+p**depth+mod)%mod;
    t=crt(t,M,s*((mod+1n)/2n)%mod,mod);M*=mod;
    options.push([p,e+depth]);
   }
   for(let [p,e] of options){
     let mod=p**(e+1n),[a]=pow(t,mod),v=(a*a+1n)%mod;
     if(v%p**e!==0n||v===0n)throw Error([String(p),String(e)]);
     checks++;
   }
  }
 }
}
console.log(checks);
~~~
