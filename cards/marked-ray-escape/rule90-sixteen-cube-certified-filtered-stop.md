# The sixteen-slot elementary binary clock stops at six digits

On G=C2^4, let U in Z2[G] have even augmentation, and require sigma(U)=U² mod 2^r with sigma(g)=1 on all group elements. Then the exact exponent forcing U=0 mod 2^e is 2e+4. In particular the seed stop is 6, not 5. This finite certificate extends the [Klein/cube proof](https://github.com/eliottcassidy2000/abstract-structures/blob/9a96a638b624ac4029c4a0786cbbdbfb2c49491d/cards/marked-ray-escape/rule90-klein-and-cube-sharp-filtered-recognition.md).

Sharp witness: in XOR index order, U=(-33,3,3,3,3,3,3,3,5,1,1,1,1,1,1,1). Its augmentation is zero and its square has coefficients (1184,-128 seven times,-288,0 seven times), so it passes exactly five digits. Multiplying by 2^(e−1) proves lower sharpness for any e. For the upper bound it suffices to prove e=1, and then divide by the known power of two inductively.

At precision 6 the augmentation is zero mod 64 and the square vanishes mod 64. Every eight-slot quotient is even by the earlier theorem, so all bits are equal. Suppose they are all one. Write S=sum_g g and U=S+2V. We need aug(V)=-8 mod 32 and V²=4S mod 16, by S²=16S and SV=aug(V)S.

Write V=A+2B+4C mod 8 with bit arrays A,B,C. Modulo 4 first require A²=0 and aug(A)=0. Then mod 8 the equations on B are F2-linear: A B + aug(B)·1 = A²/4 mod 2, and aug(B)=aug(A)/2 mod 2. Here B² mod 2 has only its identity coefficient aug(B). The certificate classifies 32 choices of A: empty, full, and the thirty affine hyperplanes. Empty and full are impossible: in the empty case V²=4W² implies W²=S mod 4, impossible at nonidentity coordinates mod 2. In the full case V=S+2W with aug(W)=-12 mod 16 and V²≡4W² mod 16, so the same contradiction applies. All hyperplanes are affine conjugate, and translating V by any group element leaves its square and augmentation unchanged. Fix A={0,...,7}. Enumerate the possible B (16,384 survive), and test the last linear system: A C = (4S−(A+2B)²)/8 mod 2 and aug(C)=(-8−aug(A+2B))/4 mod 2. No solution survives. The latter augmentation constraint is necessary even though not all its digits are used.

```js
const n=16,mask=(1<<n)-1,vs=m=>Array.from({length:n},(_,i)=>m>>i&1);
const sum=a=>a.reduce((s,x)=>s+x,0);
const sq=a=>a.map((_,k)=>a.reduce((s,v,i)=>s+v*a[i^k],0));
const row=(a,k)=>a.reduce((s,v,i)=>s|(v<<(i^k)),0);
function sat(rows){
 const basis=[];for(let z of rows){
  while(z&mask){const j=31-Math.clz32(z&mask);if(basis[j])z^=basis[j];else{basis[j]=z;break;}}
  if(z===1<<16)return false;
 }return true;
}
const Aok=new Set();
for(let m=0;m<=mask;m++){
 const a=vs(m),w=sum(a),h=sq(a);
 if(w%4||h.some(x=>x%4))continue;
 if(sat(h.map((x,k)=>(row(a,k)^(k===0?mask:0))|(((x>>2)&1)<<16))
  .concat(mask|(((w>>1)&1)<<16)))) Aok.add(m);
}
const wanted=new Set([0,mask]);
for(let k=1;k<n;k++)for(let b=0;b<2;b++){
 let m=0;for(let i=0;i<n;i++){let q=i&k,z=0;for(;q;q&=q-1)z^=1;if(z===b)m|=1<<i;}wanted.add(m);
}
if(Aok.size!==32||[...Aok].some(m=>!wanted.has(m)))throw Error("hyperplanes");
const a=vs(255);let second=0, third=0;
for(let m=0;m<=mask;m++){
 const v=vs(m).map((b,i)=>a[i]+2*b),w=sum(v),h=sq(v);
 if(w%4||h.some(x=>x%8!==4))continue;
 second++;
 if(sat(h.map((x,k)=>row(a,k)|((((4-x)>>3)&1)<<16))
  .concat(mask|((((-8-w)>>2)&1)<<16))))third++;
}
if(second!==16384||third)throw Error("third precision");
const witness=[-33,...Array(7).fill(3),5,...Array(7).fill(1)];
if(sum(witness)||!sq(witness).every(x=>x%32===0)||sq(witness).every(x=>x%64===0))throw Error("witness");
console.log({affineHyperplanes:Aok.size-2,second,third});
```

This shows the sufficient precision is not just determined by the exponent two of the group: t=1,2,3,4 have seed stopping exponents 2,3,4,6. It controls finite arithmetic gluing, not the integer height of the prime-gap array.
