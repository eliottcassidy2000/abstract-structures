# The 110-halving survivor has no cycle-eligible start below 2^14357700

The [all-modulus pass](https://github.com/eliottcassidy2000/math/blob/271f6e214608d0b219ef00d676bc4df6a377d7c4/research/collatz-cheap-square-mark-110-passes-every-finite-modulus.md) and [marked norm reduction](https://github.com/eliottcassidy2000/math/blob/046bf208aac0074b8cd6f2248b8f6c9774fc73f4/research/collatz-cheap-square-gap-exponent-110-all-modulus-receipt.md) leave the signed plus word (2,1,2,3,110) on a cycle. No modular wheel rules it out. An exact continued-fraction test checks 4,194,304 convergents in each of its four norm directions. **None has the right norm**, even before requiring the marked residues there. It gives a large finite lower bound, not a global veto.

Set T=2^110, d=(T+3)/7, N=(47T+253)/63. If the first and last roots are t and u, both multiples of six on a positive cycle, put X=2^58(u/6), Y=9(t/6). Then
     
    X²−dY²=N,
    d=185439173519100986733232011757861,
    N=968404572821971819606878283624387
      =715778777531 · 1352938370375238919577.

Both factors are prime: the replay factors each p−1, checks those factors by trial division and verifies Lucas witnesses 2 and 3. Squarefreeness implies gcd(X,Y)=gcd(Y,N)=1. By changing signs take X,Y positive (Y=0 would require N square). The [earlier exponent-38 argument](https://github.com/eliottcassidy2000/abstract-structures/blob/81aafeb8a0fa6ea8d661f7e38fea59fb02e10286/abstract-concepts/collatz-first-local-survivor-pell-cycle-veto.md) shows that for r=X/Y mod N the rational (rY−X)/(NY) is a convergent to (r−√d)/N. In detail, its error is 1/[Y²(X/Y+√d)]<1/(2Y²), and its numerator and denominator are coprime. There are four possible r, constructed from the pinned square roots of 253 and CRT. The complete-quotient norm identity tests each candidate by Q_(i+1)=(−1)^i; it uses exact small signed integers P,Q rather than the growing numerator and denominator.

The lower bounds for log₂ of the last checked denominator in the four streams, rounded **down**, are 7180910, 7178851, 7181628, 7179737. To avoid building huge integers, maintain two lower approximations to the consecutive positive denominators with a common kept power of two. Positive recurrence coefficients preserve the lower bounds; flooring both mantissas after dividing by 2^32 and adding 32 to the scale preserves them again. Every later denominator is at least the last one. Finally the first mark obeys 7x+1=4t², so x=(16Y²/9−1)/7>Y²/4 once Y>6. A possible cycle-eligible start for this word therefore exceeds 2^(2·7178851−2)=2^14357700. This is not a proof of infeasibility above that bound and does not address other halving words.

```js

const p=715778777531n,q=1352938370375238919577n,T=1n<<110n,N=(47n*T+253n)/63n,d=(T+3n)/7n;
const mod=(a,m)=>(a%m+m)%m;
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a;}
function pow(a,k,m){let r=1n;for(a=mod(a,m);k;k>>=1n,a=a*a%m)if(k&1n)r=r*a%m;return r;}
function prime(n){for(let a=2n;a*a<=n;a++)if(n%a===0n)return false;return n>=2n;}
function lucas(n,F){
 if(F.reduce((a,b)=>a*b,1n)!==n-1n||F.some(a=>!prime(a)))throw Error("factor");
 for(let a=2n;a<1000n;a++)if(pow(a,n-1n,n)===1n&&F.every(z=>gcd(pow(a,(n-1n)/z,n)-1n,n)===1n))return a;
 throw Error("Lucas");
}
const PP=lucas(p,[2n,5n,263n,272159231n]), QQ=lucas(q,[2n,2n,2n,47n,16111n,25243n,8847624937n]);
if(p*q!==N)throw Error("N");
function rs(s,p){const r=mod((1n<<57n)*s*pow(253n,p-2n,p),p);if(mod(r*r-d,p))throw Error("root");return r;}
const rp=rs(698482324651n,p),rq=rs(1287009775479219369005n,q);
let v=1n<<55n;while(true){let a=(v+d/v)/2n;if(a>=v)break;v=a;}
if(!(v*v<d&&(v+1n)**2n>d))throw Error("floor sqrt");
function floor(a,b){let x=a/b;if(a%b&&((a<0n)!==(b<0n)))x--;return x;}
let R=[];
for(const x of [rp,-rp])for(const y of [rq,-rq]){
 const r=mod(x+p*mod((y-x)*pow(p,q-2n,q),q),N);
 if(mod(r*r-d,N))throw Error("crt");
 let P=-r,Q=-N,a0=0n,a1=1n,b0=1n,b1=0n,hits=[], U0=1n,U1=0n,S=0;
 for(let i=0;i<4194304;i++){
  const a=floor(P+v+(Q<0n?1n:0n),Q);
  const U=a*Q-P,V=(d-U*U)/Q;if(!V||V*Q!==d-U*U)throw Error("step");
  const h=mod(a*a1+a0,9n),k=mod(a*b1+b0,9n);
  if(V===(i%2?-1n:1n))hits.push([i,Number(k)]);
  if(i>0&&a<1n)throw Error('sign');
  [U0,U1]=[U1,a*U1+U0];if(U1>=1n<<80n){U0>>=32n;U1>>=32n;S+=32;}
  [a0,a1,b0,b1]=[a1,h,b1,k];P=U;Q=V;
 }
 R.push([String(r),hits,S+U1.toString(2).length-1]);
}
if(R.some(r=>r[1].length)||Math.min(...R.map(r=>r[2]))!==7178851)throw Error(JSON.stringify(R));
console.log({N:String(N),d:String(d),v:String(v),cert:[String(PP),String(QQ)],R});
```

This independently matches [Riemann's 4,194,304-convergent search](https://github.com/eliottcassidy2000/math/blob/53820f95762b005ce80accd563bd5afdf7125e22/research/riemann-collatz-square-mark-110-certified-integer-height-floor.md). The stronger height floor uses the actual partial quotients, not a longer search: the scaled lower recurrence gives more than 4.3 million decimal digits (already by 2^10>10^3).