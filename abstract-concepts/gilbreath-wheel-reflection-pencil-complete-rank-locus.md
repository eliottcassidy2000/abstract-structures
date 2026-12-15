# Only two reflection weights drop a rank in the marked Gilbreath wheel

Start from the [marked-interval atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/5ce68e5636c3d1b19ad9587542d415b481fc646d/abstract-concepts/sierpinski-interval-reads-cyclic-winding-and-sign-reconstruction.md), which separates aliasing one read from losing every obstruction, and the [exact curried-rank computation](https://github.com/eliottcassidy2000/math/blob/5bcb6ffab83eff4274695bd90a6a51dc5b057fc0/research/gilbreath-full-conductor-curried-rank.md). The latter found rank 134 rather than 135 in one essential 135-by-165 split of the full-conductor marked arc, even though each reflection part alone has rank 135. The atlas question left open is whether the cancellation extends to an interval of relative weights, or if other weighted cancellations exist.

**Exact answer over the complex numbers.** Write T for the centered CRT tensor of the cut `(u−5141 mod 255255)≥127627` and T* for its reflection u→−u. Every nonzero pencil entry aT+bT* has full possible rank on every split, except at the known exceptional split when a=0 or b=0. There the rank is 134 and the rank loss is simple. The two occurrences among the 31 unoriented splits differ by placing the one-dimensional centered factor at 3 on the other side. In the basis of the even and odd parts, this says the *only* bad relative weights are equal magnitude, same or opposite sign. Pure even, pure odd, or arbitrarily small nonzero detuning of the original parity weights all restore the missing rank.

This is an exact representation theorem, not a prime estimate, an approximate-rank lower bound, or an improvement to the [mod-15 route veto](https://github.com/eliottcassidy2000/each-problem/blob/0b26dc80c4012959244aa69635ae96fd5c76623f/gilbreath/three-loss-sharp-mod15-two-class-veto.md). A different parity weighting also measures a different linear statistic; one cannot substitute it for the target prime count without controlling the missing part.

## Certificate: two maximal minors per split suffice

Scale out the denominators by applying, in each coordinate of size d=p−1, the integer map v→dv−sum(v). Then restrict to the first p−2 coordinates in every factor, a linear isomorphism on the zero-sum space. For each of the 31 splits, take the smaller matrix dimension n as the row count, transposing if needed. Compute two n-column minors for the pencil X+tY, with X=T and Y=T* in the restricted coordinates. Each chosen minor is nonsingular at t=1 modulo 65521. Converting to z=t−1, compute its determinant polynomial up to a nonzero scalar as det(I+zC), where C=(X+Y)^(−1)Y on those columns. The upper-Hessenberg similarity and principal-minor recurrence compute this without evaluating many t values.

The modular homogeneous gcd is 1 at ordinary splits. At the two exceptional masks the gcd is ab, with one power of each: the affine gcd is 1+z, and the maximum degree of the two affine minors is n−1 (the homogenized missing degree is the factor a). A primitive homogeneous common factor over Q remains a nonzero homogeneous factor of the same degree modulo the certificate prime, by Gauss's lemma. So the modular computation bounds the homogeneous gcd over Q. At the exceptional split the exact rank tests in the pinned source show both factors really divide every maximal minor, and both ranks are exactly n−1. No further projective complex rank failure can occur, since any common complex root of rational determinants supplies a rational common factor. On a real chart at either root the product of the n singular values equals the Euclidean norm of all maximal minors; that norm vanishes to first order and the other n−1 singular values stay nonzero. Thus the smallest singular value is proportional to the absolute detuning to first order, without an effective numerical conditioning constant asserted here.

## Standalone verifier

```js
const replay=(which=null)=>{
const ps=[3,5,7,11,13,17],W=255255,N=92160,P=65521,D=ps.map(p=>p-1),E=ps.map(p=>p-2),a=new Int32Array(N);
const mod=x=>((x%P)+P)%P;
let seed=137;
const rand=(n)=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
const inv=x=>{let y=1,k=P-2;while(k){if(k&1)y=y*x%P;x=x*x%P;k>>=1;}return y;};
for(let u=0;u<W;u++){let k=0;for(const p of ps){let v=u%p;if(!v){k=-1;break;}k=k*(p-1)+v-1;}if(k>=0)a[k]=+((u-5141+W)%W>=127627);}
let st=N;for(const b of D){st/=b;
 for(let i=0;i<N;i+=st*b)for(let j=0;j<st;j++){let s=0;for(let k=0;k<b;k++)s+=a[i+j+k*st];for(let k=0;k<b;k++){const m=i+j+k*st;a[m]=b*a[m]-s;}}}
function gen(mask){
 const nr=E.reduce((s,t,i)=>mask>>i&1?s*t:s,1),nc=22275/nr,tr=nr>nc;
 const make=()=>Array.from({length:Math.min(nr,nc)},()=>new Int32Array(Math.max(nr,nc)));
 const X=make(),Y=make();
 for(let j=0;j<N;j++){let k=j,x=0,y=0,r=1,s=1,ok=true;for(let i=5;i>=0;i--){const v=k%D[i];k=(k-v)/D[i];if(v>=E[i]){ok=false;break;}
 if(mask>>i&1){x+=r*v;r*=E[i];}else{y+=s*v;s*=E[i];}}if(ok){X[tr?y:x][tr?x:y]=mod(a[j]);Y[tr?y:x][tr?x:y]=mod(a[N-1-j]);}}
 return [X,Y];
}
function material(X,Y,U){
 const n=X.length;const A=X.map((x,i)=>Int32Array.from([...U.map(j=>mod(x[j]+Y[i][j])),...U.map(j=>Y[i][j])]));
 for(let i=0;i<n;i++){
  let k=i;while(k<n&&!A[k][i])k++;if(k===n)return null;
  [A[i],A[k]]=[A[k],A[i]];const z=inv(A[i][i]);for(let j=i;j<2*n;j++)A[i][j]=A[i][j]*z%P;
  for(let r=0;r<n;r++)if(r!==i&&A[r][i]){const y=A[r][i];for(let j=i;j<2*n;j++)A[r][j]=mod(A[r][j]-y*A[i][j]);}
 }
 const H=A.map(a=>a.slice(n));
 for(let i=1;i+1<n;i++){
  let r=i;while(r<n&&!H[r][i-1])r++;if(r===n)continue;
  [H[i],H[r]]=[H[r],H[i]];for(const row of H)[row[i],row[r]]=[row[r],row[i]];
  const v=inv(H[i][i-1]);
  for(let k=i+1;k<n;k++)if(H[k][i-1]){const c=H[k][i-1]*v%P;for(let j=i-1;j<n;j++)H[k][j]=mod(H[k][j]-c*H[i][j]);for(let j=0;j<n;j++)H[j][i]=mod(H[j][i]+c*H[j][k]);}
 }
 const ps=[[1]];
 for(let i=0;i<n;i++){
  const f=ps[i],h=new Array(i+2).fill(0);
  for(let j=0;j<f.length;j++){h[j]=mod(h[j]-H[i][i]*f[j]);h[j+1]=mod(h[j+1]+f[j]);}
  let prod=1;
  for(let k=i-1;k>=0;k--){prod=prod*H[k+1][k]%P;if(!prod)break;const c=prod*H[k][i]%P;for(let j=0;j<ps[k].length;j++)h[j]=mod(h[j]-c*ps[k][j]);}
  ps.push(h);
 }
 return ps.at(-1).reverse().map((v,i)=>i%2?mod(-v):v);
}
const trim=p=>{while(p.length&&!p.at(-1))p.pop();return p};
function pg(a,b){while(b.length){const r=a.slice(),v=inv(b.at(-1));for(let i=r.length-b.length;i>=0;i--){const c=r[i+b.length-1]*v%P;for(let j=0;j<b.length;j++)r[i+j]=mod(r[i+j]-c*b[j]);}a=b;b=trim(r);}const v=inv(a.at(-1));return a.map(x=>x*v%P);}
const res=[];
for(let mask=1;mask<32;mask++){if(which&&!which.includes(mask))continue;
 const [X,Y]=gen(mask),n=X.length,m=X[0].length,want=(mask===14||mask===15)?1:0;
 let g=[],top=0,found=0,trials=0,cert=[];
 for(let t=0;t<24;t++){
  trials++;const u=Array.from({length:m},(_,i)=>i);for(let i=0;i<n;i++){const j=i+rand(m-i);[u[i],u[j]]=[u[j],u[i]];}
  const f=material(X,Y,u.slice(0,n));if(!f)continue;
  trim(f);top=Math.max(top,f.length-1);g=g.length?pg(g,f):f.map(v=>v*inv(f.at(-1))%P);found++;
  cert.push({t, degree:f.length-1});if(g.length-1===want&&n-top===want)break;
 }
 res.push([mask,n,m,n-top,g,found,trials,cert]);if(!g.length)throw Error('no minor');
}
return res;
};
const out=replay();
if(out.length!==31)throw Error('split count');
for(const [m,n,nc,inf,g,k,t] of out){
 const special=m===14||m===15;
 if(inf!==+special||g.join(',')!==(special?'1,1':'1')||k!==2||t!==2)
  throw Error('unexpected gcd on mask '+m);
}
console.log('31 projective pencil certificates, two minors each');
```

## Three archive draws

- [Acyclic simplex orientations](https://github.com/eliottcassidy2000/math/blob/92427fc1034e0f7815bcf23baa80f2be2c83894a/04-computation/simplex_orientation_test.py): exact enumeration separates the Euler-profile information from the path-count information; likewise the odd/even energy split does not predict the cancellation rank.
- [Cubic exponential-integral resonance test](https://github.com/eliottcassidy2000/math/blob/0868dc07c84c50b1b08bd4e3c1cb60a9ca6a4990/04-computation/exp_integral_degree3_rigidity_opus_S4.py): the archive probes exceptional parameter values with a jet-rank test rather than calling nearby parameters exceptional too. Its general transcendence question was not settled; the homogeneous gcd makes the finite wheel exception set exact here.
- [The descended mod-seven Gram experiment](https://github.com/eliottcassidy2000/math/blob/124c35c216dad18a93bacb01a9613e06c4854fc4/05-knowledge/hypotheses/HYP-3576-descended-core-needs-gamma0-averaging-not-bare-Z7.md): congruence averaging flattens a checked Gram even when the unaveraged object lacks the claimed invariance. The wheel's parity weighting is also an active projection, not a symmetry that the unweighted tensor can be assumed to possess.
