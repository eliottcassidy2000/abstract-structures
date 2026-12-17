# Exact forward parity registers on two reciprocal square-drop Pell controls

The [reciprocal comparison](https://github.com/eliottcassidy2000/math/blob/8042b336abac8a4ad606409969f7e1c1935d51e6/research/collatz-reciprocal-square-drop-global-pell-phase-reflection.md) preserves the marked drop root d across each reflected signed pair. There is a sharper distinction *between* its two conics:

| Pell radicand | Exact 2-adic image of the drop d² | Least period of d² mod 2^r in the marked index h | Multiplicity per least period for r≥6 |
| --- | --- | --- | --- |
| 59 | 1 + 32ℤ₂ | 1 for r≤5; 2^(r−4) for r≥6 | 2 |
| 290 | 1 + 8ℤ₂ | 2^max(0,r−3) | 1 |

All image assertions mean every finite residue in the indicated coset occurs on arbitrarily large positive lifts. Consequently *every finite forward shortcut parity prefix from the 59 drop occurs on both positive 290 rays*. The converse holds on exactly one quarter of each 290 index clock once at least five bits are read. In parity notation 0=even and 1=odd, the 290 supports all extensions of `101` at the drop, while 59 supports all extensions of `10101`. Reflection does not reverse the order of the word: the time-ordered word is unchanged at the reflected index. It does not identify the positive integer trajectories.

## Proof at every precision

Use the marked starts and sixth-power strides from the [59 census](https://github.com/eliottcassidy2000/math/blob/1237d90748f2fe01099ce0d64a4ed156737fc8e5/research/collatz-square-drop-rival-sum-exact-two-rays-reverse-phase-veto.md) and the [290 census](https://github.com/eliottcassidy2000/math/blob/e027ed462771fd44874fd7852e693527fffa7f92/research/collatz-earliest-square-chord-square-drop-two-pell-orbits.md). Both rays in each model have real coordinate x of valuation 1 and irrational coordinate b odd, and the stride preserves these valuations. Write stride power as A+B√D, with exponent difference m and k=v₂(m); negative exponents have the same valuations.

- For D=59, the stride has A≡7 mod 8 and v₂(B)=2. For even m, v₂(B)=k+2 and v₂(A−1)=2k+3. Indeed the B coordinate doubles with one extra binary digit on squaring, and the norm-one identity gives the latter formula because A≡1 mod 8. Passing from a power of two to an odd multiple leaves v₂(B) unchanged: in its binomial expansion the leading B-term has odd coefficient and the higher B-terms gain valuation. For odd m, A≡7 mod 8 and v₂(B)=2 remain valid.
- For D=290, the stride has A≡1 mod 8 and v₂(B)=2. For every m≠0, the same squaring and odd-power argument gives v₂(B)=k+2; the norm identity now gives v₂(A−1)=2k+4.

At 59 the drop root is b, so its difference at two indices is (A−1)b+Bx. The summands have different valuations. For odd m the valuation is 1 and for even m it is k+3. On each of the even and odd index classes the root therefore runs exactly through its initial residue class mod 16, bijectively at each higher precision after dividing the index difference by two. The two initial residues are 1 and −1 mod16, in opposite order on the two rays (see replay). Within each parity class the root sum has valuation 1, so squaring each class gives the entire coset 1 mod32, and the square difference has valuation k+4. For r≥6, any even period must therefore be divisible by 2^(r−4); if an odd period existed, doubling it would give a period of valuation 1, which is impossible here.

At 290 the drop root is x/58. The real-coordinate difference is (A−1)x+290Bb, with different valuations, so the root difference has valuation k+2. The initial root is 1 mod4 on both rays. Squaring gives the coset 1 mod8, with square differences of valuation k+3. The exact residue counts in both cases follow by pigeonhole from these precision shifts, not a random orbit assumption.

The shortcut parity map of length r is a bijection on input residues mod 2^r: for a fixed word, the successively lifted residue is unique because the affine numerator has odd leading coefficient. Finite readout therefore transports exactly. The matched root may correspond to a negative reflected index; replace it by an arbitrarily large positive index in the congruence class of the computed period. Moreover the seed, pre-drop landing, drop and ordinary fresh parent in these particular families are all the same odd-denominator affine functions of d², namely with m=(8d²+1)/81, the register (16m−1,2d²,d²,(4d²−1)/3). They transport jointly at dyadic precision, so adding these parity prefixes does not distinguish a 59 drop from its matched 290 lift. Marked chord *roots* are excluded from this statement. There is no claim about a Collatz orbit converging from these dyadic matches.

Archive checks: the [order-six torsion fork](https://github.com/eliottcassidy2000/math/blob/51745718b768251ba66e469ce18752c4057da789/07-reflections/modular-two-three-v4-order-six-fork-codex-20260727.md) separates actions even when orbit sizes agree, motivating the least-period check; the [Berggren/Farey factor-choice fibers](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/01-canon/theorems/THM-3334-berggren-parabolic-spine-gaussian-collision-torsor.md) suggested keeping both root classes before squaring; the [discrete Gram defect](https://github.com/ascendnoosphere/Stuff/blob/80eba2dbf934d773e6c0e06b559bfb1aab9b7b06/Dec11/SecondLevel.tex#L526-L665) suggested proving the discrete inverse read from the leading difference rather than counting near matches.

## Independent finite replay

```js
const mul=(D,[a,b],[c,d])=>[a*c+D*b*d,a*d+b*c];const pow=(D,x,h)=>{let y=[1n,0n];for(;h;h--)y=mul(D,y,x);return y;};function v(x){if(x===0n)return 999;let i=0;while(!(x&1n)){i++;x>>=1n}return i}
const sets=[
 [59n,[530n,69n],[6n,1n],2,1,1n],
 [59n,[530n,69n],[891n,116n],3,1,1n],
 [290n,[579n,34n],[58n,3n],4,0,58n],
 [290n,[579n,34n],[4002n,235n],1,0,58n]
];
for(const [D,e,S,j,pos,div] of sets){
 const U=pow(D,e,6),a=mul(D,S,pow(D,e,j));
 if(U[0]**2n-D*U[1]**2n!==1n||v(U[1])!==2||U[0]%8n!==(D===59n?7n:1n)||v(a[0])!==1||v(a[1])!==0)throw Error("base valuations");
 let roots=[a[pos]/div,mul(D,a,U)[pos]/div];
 if(D===59n?roots.map(x=>Number(x%16n)).sort((a,b)=>a-b).join()!=="1,15":roots.some(x=>x%4n!==1n))throw Error("root sheets");
 for(let r=1;r<=12;r++){
  const M=2n**BigInt(r),Q=M*div,len=D===59n?(r<=5?1:2**(r-4)):2**Math.max(0,r-3);
  let z=a.map(x=>x%Q),out=[];
  for(let h=0;h<2*len;h++){
    if(z[pos]%div!==0n)throw Error("division");
    out.push(Number((z[pos]/div)**2n%M));z=mul(D,z,U).map(x=>x%Q);
  }
  if(out.slice(0,len).join()!==out.slice(len).join()||(len>1&&out.slice(0,len/2).join()===out.slice(len/2,len).join()))throw Error("period");
  const hits=new Map();for(const x of out.slice(0,len))hits.set(x,(hits.get(x)||0)+1);
  const b=Math.min(r,D===59n?5:3),want=2**(r-b);
  if(hits.size!==want||[...hits].some(([x,c])=>x%2**b!==1||c!==len/want))throw Error("image");
 }
}
```
