# A compact affine predictor for the hidden Paley quartic trace mod 32

**Finite exact result, not a general proof.** A single affine formula fits all 51,098,540 ordered normalized four-anchor charts over all primes p≡3 mod 4 through 1103, and at the extra primes 1163, 1511, 1999 and 2999. It uses four *arc-dependent coefficients that do not depend on the prime*. This refines the [observed extra bit](https://github.com/eliottcassidy2000/abstract-structures/blob/3c277d255fee5b4cc0589be6058f2e3d4f944875/abstract-concepts/elliptic-paley-four-value-fiber-and-prime-power.md) and [Riemann's fifth-bit XOR](https://github.com/eliottcassidy2000/math/blob/a33f3ae61b7efb51597a5f195fc1259f6f476e49/research/riemann-paley-face-parity-one-extra-bit.md). The formula is testable on nonprime fields too, but the current replay covers prime fields only.

Normalize A=(0,1,a,b). Let e be the five arc bits in order 12,02,03,13,23 from least to most significant, where labels 0,1,2,3 refer to the ordered anchors and a bit records a positive difference. Let c_i be the signed traces for the faces, by omitted anchor. Then the candidate formula is

```
t_quartic ≡ p+1 + 4 d[p mod 16,e] + Σ_(i=0..3) (1+2 m[e]_i)c_i mod 32.
```

The 32 coefficient-mask nibbles (e increasing, low bit for the first face) are `673523ac96c469e6a52a3c6eba3598ca`. The 32 digits of d for p≡3,7,11,15 mod 16 are given in the replay. Thus only p mod 16 controls the correction to p+1. Normalizing any chart with a nonsquare first difference flips the arc signs and all cubic traces; the quartic trace itself does not change. This brings every unspecialized chart into the test's coordinates.

## Fast exact arithmetic

Precompute T(λ) as the trace of y²=x(x−1)(x−λ). Affine substitution gives the normalized cubic face from T by one quadratic sign. For the quartic put t=x(1−b)/(x−b); the new parameter is a(1−b)/(a−b). Substituting x=b t/(t−(1−b)) and clearing the square denominator gives the cubic with scalar −b²(b−1)²(b−a), of sign χ(a−b). Hence no numerical approximation or point-count shortcut assumption enters the replay.

```js
const check = (p)=>{
const m=x=>(x%p+p)%p, ch=new Int8Array(p).fill(-1),inv=new Int32Array(p),t=new Int16Array(p);ch[0]=0;for(let x=1;x<p;x++)ch[x*x%p]=1;inv[1]=1;for(let i=2;i<p;i++)inv[i]=p-(Math.floor(p/i)*inv[p%i])%p;
const pre=ch.map((d,i)=>d*ch[m(i-1)]);
for(let a=2;a<p;a++){let s=0;for(let i=0;i<a;i++)s+=pre[i]*ch[i+p-a];for(let i=a+1;i<p;i++)s+=pre[i]*ch[i-a];t[a]=-s;}
const L=Math.ceil(2*Math.sqrt(p)),B=2*L+1;
let tried=0;
for(let a=2;a<p;a++)for(let b=2;b<p;b++){if(a===b)continue;const aa=a,bb=b;
const d=m(bb-aa),g=ch[m(aa-1)],h=ch[aa],u=ch[bb],v=ch[m(bb-1)],w=ch[d];
const c1=g*t[m((bb-1)*inv[aa-1])], c2=h*t[m(bb*inv[aa])],c3=t[bb],c4=t[aa];
const edge=(g>0)+2*(h>0)+4*(u>0)+8*(v>0)+16*(w>0);

const z=-w*t[m(aa*m(1-bb)*inv[m(aa-bb)])];
const mask=parseInt("673523ac96c469e6a52a3c6eba3598ca"[edge],16), off={"3":"06002000000200600020000660000200","7":"04000400444044400404040444440000","11":"02006000000600200060000220000600","15":"00004400444444000444040004440400"}[p%16];
const pred=p+1+4*Number(off[edge])+(1+2*(mask&1))*c1+(1+2*((mask>>1)&1))*c2+(1+2*((mask>>2)&1))*c3+(1+2*((mask>>3)&1))*c4;
tried++;if((pred-z)%32)throw Error(JSON.stringify({p,a,b,pred,z}));
}
return {p,tried}
};
let total=0;
for(let p=3;p<=1103;p+=4){
  let prime=true;
  for(let d=2;d*d<=p;d++) if(p%d===0){prime=false;break}
  if(prime) total+=check(p).tried;
}
for(const p of [1163,1511,1999,2999]) total+=check(p).tried;
if(total!==51098540) throw Error(total);
```

## Three archive transfers

- [Bott-periodic marked joins](https://github.com/eliottcassidy2000/math/blob/a68f25dff7103f848ff121a44df93837336339bc/05-knowledge/results/chanpak_bott_cayley_periods_20261115/BOTT.md): a repeat in the unmarked summary need not survive a marked continuation. The finite chart evidence suggests keeping the five residual arc marks when testing transport across fields.
- [Ramanujan-cycle slack](https://github.com/eliottcassidy2000/math/blob/2c94880c0bfd3d2355a27f139e558fbf72eb8886/07-reflections/both-covering-min-columns-are-the-cycle-spectral-slack-ramanujan-and-covering-radius-opus-20260630.md): a global spectral cap is not an exact observable. Hasse similarly bounds the possible traces but cannot select their residue; the holdout replay actually evaluates that residue.
- [Syracuse chord bits](https://github.com/eliottcassidy2000/math/blob/2a1cfdc0bbaa4aba0731b830a38bd505a373f7c7/05-knowledge/results/syracuse_window_alphabet_general_m_20261005.md): fixing a named sign region can turn a nonlinear readout into a local affine rule. Here each arc sign chart has one linear trace expression; the claim for all fields remains open.

The local congruence does not imply a rank result.
