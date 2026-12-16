# Fixed Collatz square joins: least seed and the next exclusion

For the [two published 32-step reverse words](https://github.com/eliottcassidy2000/math/blob/5593eaf8d5f76246eb78f2c93e02a8ba526f970a/research/collatz-shared-square-joins-sharp-31-32-pell-witness.md), the least positive common seed in the stated family is
```
e = 913255972559893
u + v sqrt(6) = (1 + sqrt(6)) (5 + 2 sqrt(6))^e
n = (8*3486784401*v^2 + 92064214136)/14755320499 - 5.
```
It is on rung k=9 (the exact 2-adic valuation of n+5 is 27, and the odd part is 1 modulo 8). This is the least seed for these two specific words, not a minimum over other length-32 pairs. Also there is no **third** smaller-source fresh raw-square join through length **66** on the initial repeated 110 ascent, uniformly at k≥7. The two earlier joins are actual joins, not just local square survivors; neither statement decides general Collatz descent.

## Least seed from the simultaneous clocks

Use the [common Pell clock and its two finite residue lists](https://github.com/eliottcassidy2000/abstract-structures/blob/78783b0492138447b9696b81106d292f45a2fc85/concepts/guarded-computation/collatz-third-square-join-61-common-pell-phases.md). Its norm -5 orbit covers all possible v². Integrality and 2^21 | B=n+5 give eight compatible exponent CRT classes, with common modulus 967004684156928. These restrictions alone do not enforce B=8^k m with m≡1 mod 8.

Let U=5+2sqrt(6), S=1+sqrt(6), w=SU^e; then v=(w+5/w)/(2sqrt(6)). The bounds U^|e|/4 < v < 2U^|e| hold for all integer e. Since U>9, every strictly larger |e| has strictly larger v. The only exponents with |e| less than the displayed winner lie among the representatives in (-967004684156928,967004684156928). For each, compute B modulo 2^100 by quadratic-ring powering, including U^{-1}=5-2sqrt(6). The 14 earlier exponents fail either divisibility of v₂(B) by 3 or the odd-part test. The winner satisfies the full dyadic test; its mod-P condition gives integrality, and reduction of the B formula at 3^20 gives the required ternary cylinder. The published affine witness checks the two words, first meetings, positivity and the smaller-source comparisons on that cylinder above its finite lower bound, which the winner far exceeds.

```js
const P=14755320499n,M=2n**100n,J=3n**20n,K=92064214136n,A=P-1n,T=131072n,N=A*T/2n;
const E=[4920977179n,13043710528n,5666050279n,12298637428n];
const F=[23573n,64920n,89109n,130456n];
const rem=(a,b)=>(a%b+b)%b;
const mul=([a,b],[c,d])=>[rem(a*c+6n*b*d,M),rem(a*d+b*c,M)];
const abs=x=>x<0n?-x:x;
const rows=[];
for(const a of E)for(const b of F){
 if((a-b)%2n)continue;
 let e=a;while(rem(e,T)!==b)e+=A;
 for(let t of [e,e-N]){
  let z=[1n,1n],u=[5n,t<0n?-2n:2n];
  for(let d=abs(t);d;d>>=1n,u=mul(u,u))if(d&1n)z=mul(z,u);
  let h=rem(8n*J*z[1]**2n+K,M),v=0;
  if(!h)throw Error('more precision needed');
  while(h%2n===0n){h/=2n;v++;}
  rows.push([t,v,rem(h*P,8n)]);
 }
}
rows.sort((a,b)=>abs(a[0])<abs(b[0])?-1:1);
const i=rows.findIndex(([,v,m])=>v>=21&&v%3===0&&m===1n);
if(N!==967004684156928n||i!==14||rows[i].join()!=='913255972559893,27,1')throw Error('CRT replay');
```

## Length 66 replay

Run the [65-step marked-prefix replay](https://github.com/eliottcassidy2000/math/blob/b5dfbe1e93754fa23791bde9b5051b7cd79b505b/research/collatz-third-square-join-exclusion-65-marked-prefix.md) with `enumerate(66)`. In its first terminal test only, prepend `l===66 &&` with parentheses around the existing disjunction. Keep all internal prefix and continuation tests. Check that the returned counts are 7973334 and 403795. Run the same check, test3 and exactVeto cascade. Exactly 28 tapes reach exactVeto, all are eliminated, and the largest prime needed by that last stage is 4801.

## Early height without materializing the seed

The modular clock also answers the prefix-cost question. Before any dyadic refinement beyond divisibility by 2^21, every possible |e| is already at least 28,575,389,754,347 (first row in the sorted list). Thus B>2^(10^14), using v>U^|e|/4 and P<2^34. For a search horizon L≤10^12, the landing inequality gives q<4L+6, since (9/8)^4>3/2 and (9/8)^6>2. Set j=3q+r. Every inverse prefix source is (aB+b)/D, with a,D positive integers. In the search notation |c|/3^h≤11·2^l by induction on the two reverse steps, and b=2^j c. Hence |b+5D|<2^(j+3L+5), far below B. The exact height predicate at an integral, positive source is therefore `a<D || (a===D && b<-5D)`. The continuation bound uses (2/3)^(L-l)(z+1)-1; after clearing its denominator the same intercept estimate, with a harmless factor of at most 2, applies. So test its slope first, consulting the intercept only on equality. In addition, if a prefix vertex is forced to be 0 modulo 3 by the still-visible marked ternary digits, only doubles are possible afterwards. This is a height-and-legality optimization, not an assertion that a small phase word lifts to a third square.

## Three independently drawn archive mechanisms

- [Annular braid and persistence vineyard](https://github.com/eliottcassidy2000/math/blob/26f9b781ddb930693e1e902cc3807e28e868cc0a/00-navigation/SESSION-LOG.md): distinguish a later encounter from the time an observer first crosses its own boundary; the reverse landing and the first height drop are separate coordinates.
- [Kempner's missing-digit estimate](https://github.com/eliottcassidy2000/math/blob/07f3b4e5939c036b9ca791b375761a0e39014a03/poke-forum/post_1782292286038.md): separate leading and continuing digits; here valuation 21, 24 or 27 alone is insufficient without the three following bits. Only the missing-digit count for a nonzero forbidden digit is used, not the archived Skolem/Giuga extrapolation.
- [Even-power transfer matrix](https://github.com/eliottcassidy2000/math/blob/62fa1df14afa8dc874be709b921594aaa04eb07d/04-computation/even_r_powers_skeleton.py): a projection can erase signs before the original structure is recovered. Here retain both signed exponent representatives until testing the odd part, even though the observed Pell coefficient is squared.
