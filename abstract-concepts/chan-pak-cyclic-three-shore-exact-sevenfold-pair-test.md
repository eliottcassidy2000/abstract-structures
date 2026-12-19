# Exact sevenfold test for cyclic three-shore Chan–Pak gluing

Use [Riemann's cyclic three-shore formula](https://github.com/eliottcassidy2000/math/blob/22dbbc448778c039a4c99611a6ced06722a8c20e/research/riemann-chan-pak-cyclic-three-shore-path-cover-formula.md), with a core U, a transitive shore of size r≥1, and a singleton. Put H=H(U), D=the ordered two-path-cover count of U with empty paths allowed, A=D−H and B=3H−D. The full count is N_U(r)=A·2^r+B. Both A and B are odd: H is odd, and the two cover slots swap freely on the nonempty core. Also A>0 since D≥2H. All these lifts are strong.

**No fixed core scales sevenfold, at any size.** If N_U(s)=qN_U(r) for q>1 then s>r, and
```
A·2^r(2^(s−r)−q)=(q−1)B.
```
For q≡7 mod 8 the valuation gives r=1. If s=2, N_U(2)=3D−H<3(D+H)=3N_U(1), too small. If s≥3, the congruence requires B≡−N_U(1) mod 8, but B+N_U(1)=4H≡4 mod 8. Thus no multiplier q≡7 mod 8 works for a fixed core.

**Changing cores gives a finite exact test even though both shore sizes are unbounded.** For cores U,V write Z=7B_U−B_V. The equation is
```
A_V·2^s −7A_U·2^r = Z.
```
If Z=0, both registers A are odd, hence s=r and A_V=7A_U; together with Z=0 this is equivalent to (H_V,D_V)=7(H_U,D_U). Every common shore size then works. Otherwise set v=v2(Z). For unequal r,s the smaller must be v, so solve once for each orientation. For equal r=s solve once for 2^r=Z/(A_V−7A_U), requiring a positive power of two with r≥1. Thus there are at most three candidate pairs and no exponential cutoff. This also isolates the only way to synchronize infinitely many shore sizes.

**Prime-pair census:** Among all 33,867 labeled cores of orders one through six, there are 39 distinct (H,D) pairs and no 7-scaled profile pair. The only primes p≥5 for which both p and 7p occur in this restricted three-shore family, at arbitrary shore depths, are **47 and 107**.

| p | Core (H,D), r | Core (H,D), s for 7p | Full pair |
|---:|---|---|---|
|47| (1,4), 4 | (25,304), 1 |47,329|
|107| (1,8), 4 | (19,256), 2 |107,749|

For the 7p witnesses the six-vertex orientation masks are 89 and 20 respectively, with bits assigned to (i,j), i<j, lexicographically, and 1 meaning i→j. The source cores are transitive on two and three vertices. Independent direct subset-endpoint DP on the full boards gives the displayed counts.

Minimal replay for the all-depth census:
```js
const sets=new Map();
function registers(n,m) {
  const a=Array.from({length:n},()=>new Int32Array(n));
  let e=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){a[i][j]=m>>e++&1;a[j][i]=1-a[i][j];}
  const F=(1<<n)-1,dp=Array.from({length:F+1},()=>new Int32Array(n)),H=new Int32Array(F+1);H[0]=1;
  for(let i=0;i<n;i++)dp[1<<i][i]=1;
  for(let S=1;S<=F;S++)for(let i=0;i<n;i++)if(dp[S][i]){
    H[S]+=dp[S][i];
    for(let j=0;j<n;j++)if(!(S>>j&1)&&a[i][j])dp[S|1<<j][j]+=dp[S][i];
  }
  return [H[F],H.reduce((u,w,i)=>u+w*H[F^i],0)];
}
let total=0;
for(let n=1;n<=6;n++)for(let m=0;m<1<<(n*(n-1)/2);m++){
 const [h,d]=registers(n,m);sets.set(h+":"+d,[d-h,3*h-d]);total++;
}
let sync=0;const hit=new Set();
const exp=x=>x>0?Math.log2(x):NaN;
const prime=p=>{if(p<2)return false;for(let d=2;d*d<=p;d++)if(p%d===0)return false;return true;};
for(const [a,b] of sets.values())for(const [c,d] of sets.values()){
 const z=7*b-d;
 if(z===0){if(c===7*a)sync++;continue;}
 let v=0;while(z%(2**(v+1))===0)v++;
 const add=(r,s)=>{
   if(!Number.isInteger(r)||!Number.isInteger(s)||r<1||s<1)return;
   const p=a*2**r+b;
   if(c*2**s+d!==7*p)throw Error("candidate");
   if(p>=5&&prime(p))hit.add(p);
 };
 if(v===0)continue;
 let s=exp((z+7*a*2**v)/c); if(s>v)add(v,s);
 let r=exp((c*2**v-z)/(7*a)); if(r>v)add(r,v);
 if(c!==7*a){r=exp(z/(c-7*a));if(r<v)add(r,r);}
}
if(total!==33867||sets.size!==39||sync||String([...hit].sort((a,b)=>a-b))!=="47,107")throw Error("census");
```

This is an exact restricted coverage result, not a new claim about primes outside this construction or the full conjecture.
