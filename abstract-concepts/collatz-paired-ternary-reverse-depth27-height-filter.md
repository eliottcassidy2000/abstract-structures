# Only 168,993 ternary addresses can support both 27-step reverse collars below 7.111111m

[Hardy's two-read result](https://github.com/eliottcassidy2000/math/blob/028762fa9343f539acad3febb307e61751aca87a/research/hardy-collatz-fifth-split-ternary-lanes-height-floor.md) strengthens the height floor on five of nine ternary lanes. Continuing *both named reverse walks on the same parameter* gives an exact much thinner set, rather than another check on the unmarked population.

In the same least-gap positive 0110 chart, put \(m=25339+24576t\), \(p=45217+49152t\), \(t\ge2^{24}\) as in the [finite rank-fence replay](https://github.com/eliottcassidy2000/math/blob/9c2bd54bda65a6b748e81ac2877dbdd14e8dc2f0/research/hardy-collatz-144-1440-fifth-split-rank-fence.md). Hold every reverse site in the interval \([m,7.111111m)\) and require each to be a unit modulo 3. The parameters admitting a depth-27 reverse path from **each** of \(m,p\) form exactly **168,993 classes modulo \(3^{27}\)**. This means that outside those classes any hypothetical cycle in the chart must reach odd height at least \(7.111111m\). Inside the classes this is merely a necessary local test. Their share is below \(2.22\cdot10^{-8}\), also conditional on the original \(t=0\bmod8\) because \(2\) and \(3\) are coprime.

|Depth|All classes|t=3 mod9|t=4 mod9|t=6 mod9|t=7 mod9|
|---:|---:|---:|---:|---:|---:|
|13|404|23|291|45|45|
|18|5588|396|3748|722|722|
|22|20608|1372|14204|2516|2516|
|27|168993|11081|117330|20291|20291|

Other mod-9 lanes are empty in these rows. The equality of the two right columns is an observed census identity here, not a symmetry assertion at infinite depth.

## Exact simultaneous inverse test

A class at depth \(j\) is \(t=T+r+3^j s,\ s\ge0\), \(T=2^{24}\), \(0\le r<3^j\). Its state is **two** lists of possible affine terminal ancestor sites, each with slope divisible by 3. Split the shared parameter via \(s=e+3u\) for \(e=0,1,2\). For each endpoint \(z\), try \((2^h z-1)/3\); integrality and then being a unit modulo 3 are exact on the new class. Every eligible endpoint before inversion is at least \(m\), so no \(h\ge5\) could reach within the cap. We can test that inequality once rather than choosing an exponent ceiling by search. Keep a new class only when both lists are nonempty.

Check the lower and upper height inequalities at the affine intercept and at the asymptotic slope. The replay detects **zero** cases where these comparisons disagree over the entire horizon. Thus each retained individual path works for every parameter in its class, and the census is exact for the paired local condition, not just an upper approximation. The possible ancestors are odd integers, since \((2^h z-1)\) is odd and its integral quotient by 3 is odd. No requirement that the two reverse histories fit into a single cycle was used.

The [144/1440 offset-vs-raw atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/f9d6f831e52a48cf2af704ef6dfb600fce21a81a/abstract-concepts/collatz-144-1440-offset-versus-raw-residue-test.md) explains why a larger table does not automatically record these digits. In fact offset mod \(3^{27}\) is read by the raw \(m\) only at \(3^{28}\) (the slope has valuation 1); an arbitrary 5-adic enlargement cannot replace that. The [signed gap-clock atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/597ec8ef6796ad929ddcd456ab2a21e596f36b16/abstract-concepts/collatz-signed-gap-return-144-1440.md) gives a separate useful limitation: short ancestors are too far in the log clock to supply forbidden sites inside the narrow adjacency gap at these heights. The useful immediate classifier is width of the paired reverse collars, rather than jumping straight to a gap witness.

## Exact replay

```js
const run=(D,A,C,lim=1000000)=>{
 const T=2n**24n, M0=25339n+24576n*T,P0=2n*M0-5461n;
 let R=[[M0,24576n,[[M0,24576n]],[[P0,49152n]],T]];
 const ans=[];let amb=0;
 const next=(B,e,mm,ms)=>{
    const H=new Map();
    for(const [x,s] of B){
     const y=x+s*e;
     for(let h=1n;h<=6n;h++){
      const V=(1n<<h)*y-1n, w=(1n<<h)*s;
      if(V%3n)continue;
      const z=V/3n;
      if(z%3n===0n)continue;
      if((z<mm)!==(w<ms))amb++;
      if((C*z>=A*mm)!==(C*w>=A*ms))amb++;
      if(z<mm&&w<=ms)continue;
      if(C*z>=A*mm&&C*w>=A*ms)continue;
      H.set(z+","+w,[z,w]);
     }
    }
    return [...H.values()];
 };
 for(let depth=1;depth<=D;depth++){
  const out=[];
  for(const [m,s,B,P,t] of R)for(let e=0n;e<3n;e++){
     const a=m+s*e,b=3n*s;
     const W=next(B,e,a,b);if(!W.length)continue;
     const V=next(P,e,a,b);if(!V.length)continue;
     out.push([a,b,W,V,t+(3n**BigInt(depth-1))*e]);
  }
  R=out;
  const bins=Array(9).fill(0);for(const w of R)bins[Number(w[4]%9n)]++;
  ans.push([depth,R.length,bins,R.length===1?String(R[0][4]):null]);if(!R.length||R.length>lim)break;
 }
 return {ans,R,amb};
};
const r=run(27,7111111n,1000000n,250000);
if(r.amb||r.ans.length!==27)throw Error("incomplete or nonuniform");
if(String(r.ans.at(-1)[2])!=="0,0,0,11081,117330,0,20291,20291,0")throw Error("final counts");
if(String([12,17,21,26].map(i=>r.ans[i][1]))!=="404,5588,20608,168993")throw Error("counts");
if(168993n*10n**11n>=2220n*3n**27n)throw Error("density");

```