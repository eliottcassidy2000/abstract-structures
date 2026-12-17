# Paired square rivals excluded through 85 on both first 5/13 cylinders
 
On the two original length-71 ternary cylinders of the [previous full-word square-source audit](https://github.com/eliottcassidy2000/abstract-structures/blob/592aa90f9cde26f555faf0731429450fedd98a95/research/collatz-first-71-cylinders-double-square-sources-excluded-through-81.md), no seed can have both square chords and two square fresh smaller rivals when both inverse lengths are at most **85**. This is independent of the depth-64 parity word and does not constrain other ternary cylinders or single square rivals.

The cap-85 outer test produced 6,462 and 8,416 pairs passing the dyadic-output square test and common ternary address. The four-form common-residue tests through 101 (with modulus 81 at 3) leave 144 and 108. The exact certificate below gives every survivor a reason to fail:

| Cylinder | Difference of squares | Small prime-power test | Simple collision of two forms | Left |
| --- | ---: | ---: | ---: | ---: |
| 693064755647 mod 3^28 | 38 | 60 | 46 | 0 |
| 7208444259323 mod 3^28 | 23 | 41 | 44 | 0 |

## An exact local obstruction without walking the Pell orbit

In the common affine parameter put F=b+at and G=d+ct. Let p be an odd prime for which a,c are units, v_p(bc−da)=1, and c/a is a nonsquare modulo p. If both F and G are squares, reduction at p makes both zero: away from the common root, G/F=c/a cannot be the quotient of nonzero squares. Each square divisible by p is divisible by p². But then cF−aG=bc−da is divisible by p², a contradiction. This certifies four-square failure when F,G are any two of the rivals and chords; there is no need to solve the Pell equations. Use the exact shared t even if p divides a determinant at some other pair.

For example, a candidate at cap 82 fails already with p=823: the landing-13 chord is 581 times the landing-5 rival mod 823. The multiplier is a nonsquare, and the common root t=680 gives 719 in the other rival, another nonsquare. The p² argument also works when the other forms happen to pass at that root. This is complementary to the [small-field Pell orbit exclusion at 82](https://github.com/eliottcassidy2000/math/blob/424a783c813330746a596fb6923236b9e93c6f12/research/collatz-first-71-cylinders-double-square-sources-excluded-through-82.md), which often gets smaller primes by retaining global orbit information. At 83 the two surviving word lists after the outer screen have lengths 11 and 9, with 10 and 7 distinct (squarefree field, signed reduced constant) signatures respectively; collapsing the tape into the signature is not enough to retain every congruence.

The first-71 pair restriction matters: a different ternary cylinder can have its first ordinary joins after 71. No existence of square rivals beyond this cutoff is claimed here. This also does not concern the four length-75 cylinders from landings 12/13.

## Exact replay (JavaScript/BigInt)

The search is the same exhaustive inverse traversal as in the previous note; only the terminal witness bank has changed. The certificate verifier checks primality by trial division or by the complete factorization of p−1 with a Lucas witness. It does not trust probable-prime declarations or the original factor search.

```js


function census(R,r0,keep,rr,MM){
const X0=1019n+512n*3n**14n*BigInt(r0),S0=8192n*3n**14n,L=27584393904123n;
const P=[1n],Q=[1n];for(let i=0;i<R;i++){P.push(3n*P.at(-1));Q.push(2n*Q.at(-1));}
const mod=(a,m)=>(a%m+m)%m;
const out=[];let y0=X0,a0=S0;
for(let j=1;j<=13;j++){
 const odd=y0%2n===1n;
 if(a0%2n)throw Error("forward");
 y0=odd?(3n*y0+1n)/2n:y0/2n;a0=odd?3n*a0/2n:a0/2n;
 if(!keep.includes(j))continue;
 const hits=[], square=[];let n=0;
 function visit(y,a,r,M,d,w,tr){
if(tr&&!tr.hit&&!tr.some(Boolean))return;
 n++;const X=X0+S0*r,S=S0*M,h=X>=L?0n:(L-X+S-1n)/S;
 const Y=y+a*h,xx=X+S*h;
 if(d&&(a<S||Y<xx)){
 if(!(a<=S&&Y<xx))throw Error("height exception");
 hits.push([r,M,d,w,y,a]);if(square2(w))square.push([r,M,d,w,y,a]);
 }
 if(d===R)return;
 const l=R-d;
 if(a*Q[l]>=S*P[l]&&(Y+1n)*Q[l]>=(xx+1n)*P[l])return;
 if(d||odd)visit(2n*y,2n*a,r,M,d+1,w+"0",tr);
 if(!d&&odd)return;
 if(a%3n===0n){if(mod(y,3n)===2n)visit((2n*y-1n)/3n,2n*a/3n,r,M,d+1,w+"1",tr);}
 else {let i=0n;while(mod(y+a*i,3n)!==2n)i++;visit((2n*(y+a*i)-1n)/3n,2n*a,r+M*i,3n*M,d+1,w+"1",tr?.hit?tr:tr?tr[Number(i)]??[]:null);}
 }
 visit(y0+a0*rr,a0*MM,rr,MM,0,"",null);
 out.push({j,n,hits,square,X0,S0,y0,a0});
}
return out; }

function square2(w){
 const N=1n<<BigInt(w.length),i=(2n*N+1n)%3n===0n?(2n*N+1n)/3n:(N+1n)/3n;
 let x=0n;for(const c of w)x=c==="0"?2n*x%N:((2n*x-1n+N)*i)%N;
 if(!x)return true;let k=0,s=w.length;while(!(x&1n)){x>>=1n;k++;s--;}
 return k%2===0 && x%(1n<<BigInt(Math.min(s,3)))===1n;
}
const X0=1019n+512n*3n**14n*12n,S0=8192n*3n**14n;
const primes=[81,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101];
const square=primes.map(p=>new Set(Array.from({length:p},(_,i)=>BigInt(i*i%p))));
function paired(d,u){
 const [p,q]=census(d,12,[5,13],u,3n**28n),out=[],reject=Array(primes.length).fill(0);let both=0;
 for(const x of p.square)for(const y of q.square){const [r,M]=x[1]>=y[1]?x:y;
   if((x[0]-y[0])%(x[1]<y[1]?x[1]:y[1]))continue;
   both++;
   const T=[x,y].map(([s,m,d,w,b,a])=>[b+a*(r-s)/m,a*M/m]);
   const X=X0+S0*r,S=S0*M;
   T.push([(113n*X+85n)/32n,113n*S/32n],[(27875n*X+44143n)/8192n,27875n*S/8192n]);
   let j=0;for(;j<primes.length;j++){const p=BigInt(primes[j]);
    if(!Array.from({length:Number(p)},(_,i)=>BigInt(i)).some(k=>T.every(([b,a])=>square[j].has((b+a*k)%p))))break;}
   if(j<primes.length)reject[j]++;
   else out.push([String(r),String(M),x[2],y[2],x[3],y[3],T.map(a=>a.map(String))]);
 }
 return {both,reject,out};
}
function gcd(a,b){return b?gcd(b,a%b):a}
function squareRoot(x){let a=0n,b=x+1n;while(a+1n<b){const m=(a+b)/2n;if(m*m<=x)a=m;else b=m;}return a;}
function bounded(q){
 const [[b,a],[d,c]]=q[6].map(row=>row.map(BigInt)),g=gcd(a,c);
 const i=a/g,j=c/g,s=squareRoot(i),t=squareRoot(j);
 if(s*s!==i||t*t!==j)return null;
 const N=j*b-i*d,P=N<0n?-N:N;
 if(N===0n)return null;
 if(P<t*(b>0n?squareRoot(b):0n)+s*(d>0n?squareRoot(d):0n))return [String(i),String(j),String(N)];
 return null;
}

const certificates=[[["m",49],["m",49],["m",25],["m",49],["m",49],["m",49],["d","87853",0,2],["B"],["d","89",0,2],["d","89",0,2],["d","8724127",0,3],["d","8724127",0,3],["B"],["B"],["m",49],["d","176303",0,2],["d","72226719694579810183997",0,3],["d","283",0,2],["d","283",0,2],["d","1571",0,2],["m",25],["B"],["B"],["d","179",0,2],["m",25],["m",49],["m",49],["d","47",0,2],["B"],["m",49],["d","193",0,2],["m",25],["m",49],["m",49],["B"],["m",529],["B"],["d","1523419",0,2],["m",25],["m",49],["m",961],["m",121],["m",25],["m",25],["m",49],["B"],["B"],["m",49],["m",25],["m",49],["B"],["B"],["B"],["B"],["d","40357",0,2],["d","81031",0,3],["m",49],["m",49],["B"],["B"],["d","467",0,2],["d","467",0,2],["d","351797",0,3],["d","351797",0,3],["B"],["B"],["d","8359951",0,2],["d","8359951",0,2],["m",25],["m",25],["d","20262703",0,2],["B"],["d","91734790673",0,3],["d","4937491693",0,2],["d","353926261333",0,2],["B"],["B"],["d","569",0,2],["d","569",0,2],["B"],["d","4451",0,2],["d","137",0,2],["m",25],["B"],["B"],["m",961],["m",49],["d","16883",0,2],["d","13984903",0,2],["d","13984903",0,2],["B"],["m",121],["d","367867723046752941869",0,2],["d","367867723046752941869",0,2],["d","367867723046752941869",0,2],["m",25],["m",25],["B"],["B"],["m",25],["m",25],["d","359",0,2],["m",25],["m",25],["m",25],["m",25],["m",49],["B"],["B"],["d","715026287",0,2],["m",961],["d","41",1,2],["m",25],["m",49],["B"],["m",49],["m",49],["m",49],["d","137",0,2],["m",49],["d","6277",0,2],["d","6277",0,2],["m",121],["d","294787",0,2],["B"],["d","109",0,2],["d","2467",1,2],["d","367",0,2],["B"],["B"],["m",25],["m",25],["B"],["B"],["B"],["m",49],["m",49],["m",25],["m",25],["m",25],["m",25],["m",25],["B"],["B"]],[["d","1454273",0,2],["d","491",0,3],["d","5674831",0,2],["d","1291909",1,3],["d","348142327859",0,2],["d","457",0,2],["m",25],["m",49],["B"],["d","119732807",0,3],["m",25],["d","96736128977",0,3],["B"],["d","515115456883",0,2],["B"],["B"],["B"],["B"],["m",49],["m",49],["m",49],["m",529],["B"],["m",121],["m",121],["m",529],["d","51859",1,2],["d","63059",1,2],["m",529],["m",49],["d","15497",0,2],["B"],["B"],["m",529],["m",529],["d","32843",0,2],["d","32843",0,2],["d","131",0,2],["d","131",0,2],["d","157",1,3],["d","157",1,3],["d","11681",1,2],["B"],["m",121],["B"],["B"],["m",25],["m",25],["B"],["m",961],["d","2683",0,2],["d","2683",0,2],["m",961],["d","7043",0,2],["d","7043",0,2],["m",25],["d","326941",0,2],["m",25],["m",25],["d","25997",0,2],["d","25997",0,2],["d","99937495062616126471",0,2],["d","8018607581",0,2],["m",49],["B"],["d","2099",0,2],["B"],["B"],["d","2099",0,2],["d","2099",0,2],["d","12953",0,2],["m",121],["B"],["m",25],["d","5441",0,2],["d","1291909",1,3],["d","6899",1,2],["d","83",0,3],["m",49],["B"],["m",49],["m",49],["m",25],["m",25],["m",25],["B"],["m",25],["d","60041",0,2],["m",25],["B"],["B"],["d","49083901753",0,2],["d","1063",0,2],["m",49],["m",25],["d","55441",0,2],["B"],["m",49],["m",49],["m",49],["m",49],["m",529],["d","159871",1,2],["B"],["m",49],["d","397",0,3],["d","108211",1,3],["d","108211",1,3]]];
const primeProof={"119732807":["5",["2","127","471389"]],"124465531":["7",["2","3","5","7","592693"]],"355647533":["2",["2","2","29","73","41999"]],"400930379":["2",["2","31","1291","5009"]],"715026287":["5",["2","13","53","139","3733"]],"5002542714401":["3",["2","2","2","2","2","5","5","7","11","199","408091"]],"72226719694579810183997":["2",["2","2","29","124465531","5002542714401"]],"91734790673":["3",["2","2","2","2","7","9103","89977"]],"4937491693":["2",["2","2","3","3","7","683","28687"]],"353926261333":["2",["2","2","3","3","7","31","6701","6761"]],"91966930761688235467":["3",["2","3","41","239","521","617","5297","918641"]],"367867723046752941869":["2",["2","2","91966930761688235467"]],"348142327859":["2",["2","13","43","13229","23539"]],"96736128977":["3",["2","2","2","2","17","355647533"]],"6604044319":["3",["2","3","3","3","43","2844119"]],"515115456883":["3",["2","3","13","6604044319"]],"30913889655811":["2",["2","3","5","7","19","2543","3046733"]],"99937495062616126471":["6",["2","3","5","197","547","30913889655811"]],"8018607581":["2",["2","2","5","400930379"]],"49083901753":["5",["2","2","2","3","151","13544123"]]};
function powMod(a,k,p){let b=1n;for(;k;k>>=1n,a=a*a%p)if(k&1n)b=b*a%p;return b;}
function isPrime(p){
 if(p<2n)return false;
 if(p<=100000000n){for(let d=2n;d*d<=p;d++)if(p%d===0n)return false;return true;}
 const cert=primeProof[String(p)];if(!cert)return false;
 const a=BigInt(cert[0]),P=cert[1].map(BigInt);
 return P.reduce((a,b)=>a*b,1n)===p-1n&&powMod(a,p-1n,p)===1n&&
 [...new Set(P)].every(q=>isPrime(q)&&gcd(powMod(a,(p-1n)/q,p)-1n,p)===1n);
}
function verify(q,K){
 const W=q[6].map(w=>w.map(BigInt));
 if(K[0]==="B")return !!bounded(q);
 if(K[0]==="m"){
  const M=BigInt(K[1]),s=new Set();for(let v=0n;v<M;v++)s.add(v*v%M);
  for(let v=0n;v<M;v++)if(W.every(([b,a])=>s.has((b+a*v)%M)))return false;
  return true;
 }
 const p=BigInt(K[1]), [b,a]=W[K[2]],[d,c]=W[K[3]], delta=b*c-d*a;
 return isPrime(p)&&a%p!==0n&&c%p!==0n&&delta%p===0n&&delta%(p*p)!==0n&&powMod(a*c%p,(p-1n)/2n,p)===p-1n;
}
for(const [j,u] of [693064755647n,7208444259323n].entries()){
  const z=paired(85,u), n=[144,108][j];
  if(z.both!==[6462,8416][j]||z.out.length!==n||certificates[j].length!==n||
     z.out.some((q,i)=>!verify(q,certificates[j][i])))throw Error("cap-85 certificate");
}

```
