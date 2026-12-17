# Width 84: sharing both old marks leaves only two suffixes that need ternary information

This prices the final checks in [the two depth-66 subtree certificates](https://github.com/eliottcassidy2000/math/blob/e787ebd6942e7a53d771c67220b8fe73c8079247/research/collatz-width84-two-residual-prefix66-subtrees.md). The existing five coarse gates and dyadic guard are **unchanged**: use their 1,192 and 1,143 survivors. Final odd count is unrestricted within the original slope screen. The result does not claim a new subtree, a full width-84 exclusion, or an integer join.

| Final bank, primes 5 through 769 | zero ternary digits | minimum 3 digits | minimum 4 digits |
|---|---:|---:|---:|
| Independent yes/no, both old marks present | 2,307 | 24 | 4 |
| Intersect separately on each common pair of old marks | **2,333** | **2** | **0** |

In both rows of the table “digits” means digits of the **square-coordinate target x**, not digits of its exponent. There are no cases with one or two x digits minimal. Sharing the old marks means one consistent value mod 14,755,320,498 together with one consistent value mod 131,072 across all tested primes. It is weaker than requiring a single full global exponent. Every actual solution would pass this weaker test, which suffices for sound rejection. This complements [the dyadic-label-only bank](https://github.com/eliottcassidy2000/math/blob/a1e2e7f5ff0aafd6846a6a95c3b8261658d6008d/research/collatz-width84-two-depth66-subtrees-two-ternary-exponent-digits.md): keeping the old original mark reduces the number of rows needing any ternary information from 16 to 2 at the cost of tracking eight instead of four labels.

The two width-84 suffixes requiring x mod 27 are `010101111110111000` on the first subtree and `011110011111110000` on the second (each has final odd count 54). In the zero-, one-, and two-digit menus all primes leave label masks 51 and 204 respectively, with the bit order in the replay. With three digits the first is excluded at 73 and the second at 17. The four independent four-digit exceptions all disappear when both marks are shared.

## Why there is no per-leaf phase lift

The terminal c modulo 3^29 is fixed by each 66-step prefix: it has already used 43 odds, so all future subtractions carry a factor 3^43. The final odd count is at least 54; thus 3^h vanishes at the same precision. After dividing out 3^23 in the pinned formula for x, the first six x digits remain fixed. They are 589 and 391 modulo 729 (22 and 13 modulo 27). The replay independently verifies both values on all 2,335 rows. Every tested prime has v₃ of its exact Pell period at most five, so the maximum projection needed is six x digits on the original E classes, all e≡1 mod 3. On those unit-coordinate branches the coefficient of √6 in U^(6·3^j) has valuation 2+j and shifts the next square-coordinate digit bijectively. See [the two-prime derivation](https://github.com/eliottcassidy2000/abstract-structures/blob/fded8793496ab6cdee34c41050f3b5eb06ed96e7/research/collatz-two-late-pell-vetoes-early-ternary-lookup.md).

For prime p and candidate exponent e modulo its actual period, require generalized CRT compatibility with the old marks, and with the projected ternary index t if x digits are read. Record y² mod p on each compatible mark pair. Evaluating a suffix is then a finite union of mark pairs passing the local square check, followed by intersection across the primes. This proof needs only that an actual exponent belongs to the precomputed masks. Comparing every smaller digit menu yields the exact minima for this mask model.

## Three archive transfers

- [Golay pants: keep the torsion mark](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/golay23_89_torsion_pants_minimal_gluing_erdos_20261212.md): a quotient may erase labels needed to glue; retain both old marks until after intersection.
- [Discrete Hadamard defect before determinant optimization](https://github.com/ascendnoosphere/Stuff/blob/80eba2dbf934d773e6c0e06b559bfb1aab9b7b06/Dec11/SecondLevel.tex#L526-L585): decide the residual discrete cases before paying for a high-precision check.
- [Ferrers residue packets](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3ae21655ad12a79287af77a18982f6cda1638f56/sources/project11-raw-ferrers-residue-crt-splitting.md): compile the constant prefix residues once, retaining each packet's original compatibility labels.

## Replay extension

Copy the JavaScript block in the pinned width-84 note through the definition of `rows`, omitting `const out=run(...)` and the statements after it. Append this block and run with Node.js. The first report does independent prime checks; the second shares the two old marks and lists the surviving masks at insufficient ternary precisions. The extension reuses the source's generation of the coarse-stage rows; its tables only replace the final check.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
 const orb=(p,n)=>{let a=1%p,b=1%p,out=[];for(let i=0;i<n;i++){out.push(b*b%p);[a,b]=[(5*a+12*b)%p,(2*a+5*b)%p]}return out};
 const bank=[[127873,864,4,false,true],[131071,65536,0,false,true],[51199,1024,0,false,true],[82241,41121,4,true,false],[139969,17496,8,false,true]].map(([p,d,k,old,dyad])=>{
  const m=3**k,l=k?6*3**Math.max(0,k-2):1,X=orb(m,l),Y=orb(p,d),sq=new Uint8Array(p);
  for(let i=0;i<p;i++)sq[i*i%p]=1;
  const g1=gcd(l,d),g2=gcd(d,N),g3=gcd(d,131072),gn=gcd(l,N),gs=gcd(l,131072);
  const X0=Array.from({length:g1},()=>[]);
  for(let i=0;i<X.length;i++)X0[i%g1].push(i);
  const map=new Map();
  for(let e=0;e<d;e++)for(const x of X0[e%g1]){
    if(old&&!E.some(y=>y%g2===e%g2&&y%gn===x%gn))continue;
    if(dyad&&!S.some(y=>y%g3===e%g3&&y%gs===x%gs))continue;
    const v=map.get(X[x])??new Set();v.add(BigInt(Y[e]));map.set(X[x],v);
  }
  return {q:BigInt(p),m:BigInt(m),map,sq};
 });
 function test(c,h){
  const H=3n**BigInt(h),F=H*D*P,ca=27n*(2n**84n+H),A=8n*J*ca,co=c-7n*H,n=ca*R+D*co;if(n%dt)return 0;
  if(!co)throw Error('zero carry');let v=0;for(let z=co;!(z&1n);z>>=1n)v++;let ok=false;
  for(let k=7;k<=Math.max(7,Math.floor((v+9)/3));k++){let t=3*k-4,N=t+3,z=(ca*(1n<<BigInt(t))+co)&((1n<<BigInt(N))-1n);if(!z){ok=true;break}let b=0;while(!(z&1n)){b++;z>>=1n}if(b%2===0&&(z*H&((1n<<BigInt(Math.min(3,N-b)))-1n))===1n){ok=true;break}}
  if(!ok)return 0;
  let mask=0;for(let i=0;i<bank.length;i++){
   const {q,m,map,sq}=bank[i],x=m===1n?0:Number(mod((O-P*(n/dt)*inv(ca/27n,m))*inv(8n,m),m));
   const B=ca*K+D*co*P, v=map.get(x);
   if(v&&[...v].some(y=>sq[Number(mod(F*(A*y+B),q))]))mask|=1<<i;
  }return mask;
 }
 return rows.map(({t:[,,,c,w]})=>{
 const C=[];let z=-14n,s=0;C[1]=[z,s];
 for(let i=1;i<w.length;i++){z*=2n;if(w[i]==="1"){z-=3n**BigInt(s);s++}C[i+1]=[z,s]}
 if(z!==BigInt(c)||s!==h||test(z,54)&1)throw Error("fixture");
 const ans=[];
 for(let k=18;k<=18;k++){
  const n=l-k, out=[];
  function dfs(c,j,i,tail){if((fixed&&(j>h||j+l-i<h))||27n*2n**84n>=16n*3n**BigInt(j+l-i))return;if(i===l){out.push([tail,test(c,j),j,c.toString()]);return}
    dfs(2n*c,j,i+1,tail+"0");dfs(2n*c-3n**BigInt(j),j+1,i+1,tail+"1")}
  dfs(...C[n],n,"");ans.push(out);
 }return ans;
 });
}
const v_mod=(v,n)=>(v%n+n)%n;
const v_mul=([u,v],[x,y],p)=>[v_mod(u*x+6n*v*y,p),v_mod(u*y+v*x,p)];
const v_pow=(b,e,p)=>{let z=[1n,0n];for(;e;e>>=1n,b=v_mul(b,b,p))if(e&1n)z=v_mul(z,b,p);return z;};
const v_U=[5n,2n],v_S=[1n,1n];
function v_ballot(x,h){
 const M=3n**BigInt(h),W=v_pow(v_U,6n,M);let rows=[];
 for(let r=0;r<6;r++){
  let z=v_mul(v_S,v_pow(v_U,BigInt(r),M),M),base=r%3===2?3:2,q=3n**BigInt(Math.min(base,h));
  if(v_mod(z[1]*z[1]-x,q))continue;
  let n=BigInt(r),d=6n,v_J=W;
  for(let i=base;i<h;i++){
   q*=3n;
   const z1=v_mul(z,v_J,M),cand=[z,z1,v_mul(z1,v_J,M)];
   const a=cand.findIndex(v=>!v_mod(v[1]*v[1]-x,q));
   if(a<0)throw Error("nonunique lift");
   z=cand[a];n+=BigInt(a)*d;d*=3n;v_J=v_pow(v_J,3n,M);
  }
  rows.push([n,d]);
 }
 return rows;
}
const v_P=14755320499n,v_J=3n**20n,v_K=92064214136n,v_R=2944409909n;
const v_E=[4920977179n,13043710528n,5666050279n,12298637428n];
const v_ES=[23573n,64920n,89109n,130456n];
const v_gcd=(a,b)=>b?v_gcd(b,a%b):a;
const v_inv=(a,m)=>{let b=m,u=1n,v=0n;for(a=v_mod(a,m);b;){const q=a/b;[a,b]=[b,a%b];[u,v]=[v,u-q*v];}if(a!==1n)throw Error('v_inv');return v_mod(u,m);};
function v_classes(t){
 const [j,l,h,c,w,k,caa,coo]=t, ca=BigInt(caa),co=BigInt(coo), H=3n**BigInt(h),D=2n**BigInt(j),g=BigInt(2*Math.floor(j/3)+j%3),Q=3n**(BigInt(h)-g-20n);
 const dt=v_J*3n**g;if((ca*v_R+D*co)%dt)throw Error('census');
 const z=v_mod(-(ca*v_R+D*co)/dt*v_inv(ca/3n**g,Q),Q);
 const x=v_mod(((v_P*v_R-v_K)/v_J+v_P*z)*v_inv(8n,Q),Q);
 return [D*H*v_P,8n*v_J*ca,ca*v_K+D*co*v_P,v_ballot(x,Number(BigInt(h)-g-20n)),x.toString(),Q.toString()];
}

const R=[{"t":[4,83,54,"-1013430850948736385620396616","00111000111111100001101101101101101011110001011100111011011111111111111011001111000"]},{"t":[4,83,54,"-329661329354970509162689425","00111010111111000000100011010110111010111101011101011111111111110101101101011010111"]}];
const q=prefixes(R,false);
const rows=q.flatMap((x,i)=>x.at(-1).filter(z=>z[1]===31).map(([w,m,h,c])=>{
 const l=84,ca=27n*(2n**84n+3n**BigInt(h)),co=BigInt(c)-7n*3n**BigInt(h);
 const t=[4,l,h,c,R[i].t[4].slice(0,l-w.length)+w,7,String(ca),String(co)], [F,A,B,H]=v_classes(t);
 return {t,i,F:String(F),A:String(A),B:String(B),compatible:H.flatMap(([a,m])=>v_E.flatMap(z=>v_ES.filter(f=>a%6n===z%6n&&(z-f)%2n===0n).map(f=>[String(a),String(m),String(z),String(f)])))};
}));

const gcd=(a,b)=>b?gcd(b,a%b):a;
const eq=(a,m,b,n)=>(a-b)%gcd(m,n)===0;
const E=[4920977179,13043710528,5666050279,12298637428],S=[23573,64920,89109,130456],N=14755320498,L=131072;
const orbit=(p)=>{let a=1%p,b=1%p,v=[];do{v.push(b*b%p);[a,b]=[(5*a+12*b)%p,(2*a+5*b)%p];}while(a!==1%p||b!==1%p);return v;};
const primes=Array.from({length:765},(_,i)=>i+5).filter(p=>{for(let k=2;k*k<=p;k++)if(p%k===0)return false;return true;});
const orb3=[null,...Array.from({length:6},(_,i)=>orbit(3**(i+1)))];
function bank(p,x){
 const y=orbit(p),d=y.length;let a=0,t=d;while(t%3===0){a++;t/=3;}
 if(a+1>6)throw Error("bank precision");
 const W=Array.from({length:7},()=>new Set()),Q=Array.from({length:7},(_,r)=>r===0?1:3**r);
 const can=Q.map((M,r)=>r===0?[]:orb3[r].map((y,i)=>[y,i]).filter(z=>z[0]===Number(x%BigInt(M))).map(z=>z[1]));
 const sq=new Uint8Array(p);for(let i=0;i<p;i++)sq[i*i%p]=1;
 for(let e=0;e<d;e++){
  const marks=E.flatMap(r=>S.filter(s=>eq(e,d,r,N)&&eq(e,d,s,L)&&eq(r,N,s,L)).map(s=>[r,s]));
  if(!marks.length)continue;
  W[0].add(y[e]);
  for(let k=1;k<=6;k++){
   const z=orb3[k].length;
   if(can[k].some(t=>eq(t,z,e,d)&&marks.some(([r,s])=>eq(t,z,r,N)&&eq(t,z,s,L))))W[k].add(y[e]);
  }
 }
 return {p,pb:BigInt(p),a,W:W.map(z=>[...z]),sq};
}
const X=R.map((r,i)=>{
 const [w,m,h,c]=q[i].at(-1).find(y=>y[1]===31);let H=3n**BigInt(h),ca=27n*(2n**84n+H),co=BigInt(c)-7n*H;
 return BigInt(v_classes([4,84,h,c,r.t[4].slice(0,66)+w,7,String(ca),String(co)])[4])%729n;
});
const B=X.map(x=>primes.map(p=>bank(p,x)));
const exceptional=[];const hist=Array.from({length:2},()=>Array(8).fill(0)),first={};
for(const row of rows){
 const i=row.i;const [F,A,C]=[row.F,row.A,row.B].map(BigInt);
 const [,,,,x]=v_classes(row.t);
 if(BigInt(x)%729n!==X[i])throw Error("frozen carry not constant");
 let best=7,firstp=0,pmin=null;
 for(const {p,pb,a,W,sq} of B[i]){
  const u=Number(v_mod(F*A,pb)),v=Number(v_mod(F*C,pb)),bad=k=>!W[k].some(y=>sq[(u*y+v)%p]);
  if(bad(6)){
    if(!firstp)firstp=p;
    for(let k=0;k<best;k++)if(bad(k)){best=k;pmin=p;break;}
  }
  if(best===0)break;
 }
 hist[i][best]++;if(best)exceptional.push([i,row.t[2],row.t[4].slice(-18),best,pmin,firstp]);first[firstp]=(first[firstp]??0)+1;
}
console.log(X.map(String),hist,first,exceptional);

{
const pairs=E.flatMap(r=>S.filter(s=>eq(r,N,s,L)).map(s=>[r,s]));
function masks(p,x){
 const y=orbit(p),d=y.length, W=Array.from({length:5},()=>new Map());
 const sq=new Uint8Array(p);for(let i=0;i<p;i++)sq[i*i%p]=1;
 const can=Array.from({length:5},(_,k)=>k?orb3[k].map((v,t)=>[v,t]).filter(z=>z[0]===Number(x%(3n**BigInt(k)))).map(z=>z[1]):[]);
 for(let e=0;e<d;e++)for(let i=0;i<pairs.length;i++){
  const [r,s]=pairs[i];
  if(!eq(e,d,r,N)||!eq(e,d,s,L))continue;
  for(let k=0;k<=4;k++){
    if(k&& !can[k].some(t=>{const g=orb3[k].length;return eq(t,g,e,d)&&eq(t,g,r,N)&&eq(t,g,s,L);}))continue;
    W[k].set(y[e],(W[k].get(y[e])??0)|(1<<i));
  }
 }
 return {p,pb:BigInt(p),W:W.map(w=>[...w]),sq};
}
const X=[589n,391n], B=X.map(x=>primes.map(p=>masks(p,x)));
const hist=Array.from({length:2},()=>Array(6).fill(0)),nonzero=[];
for(const row of rows){
 const i=row.i,[F,A,C]=[row.F,row.A,row.B].map(BigInt);
 const steps=[];const alive=Array(5).fill((1<<pairs.length)-1);
 for(const {p,pb,W,sq} of B[i]){
  const u=Number(v_mod(F*A,pb)),v=Number(v_mod(F*C,pb));
  for(let k=0;k<=4;k++)if(alive[k]){
   let a=0;for(const [y,mask] of W[k])if((alive[k]&mask)&&sq[(u*y+v)%p])a|=mask;
   if((alive[k]&a)!==alive[k])steps.push([p,k,alive[k]&a]);alive[k]&=a;
  }
  if(!alive[0])break;
 }
 let b=alive.indexOf(0);if(b<0)b=5;hist[i][b]++;if(b)nonzero.push([i,row.t[2],row.t[4].slice(-18),b,alive,steps]);
}
console.log(hist,nonzero);

}
```
