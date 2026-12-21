# The exact guard/read frontier at the span-129 three-gap site

At prime 20,831,299, take all positive triples of half-gaps with sum at most 129, or pin the sum at 129. Fix the baseline global wheel {3,5,7}. The [195-cutoff result](https://github.com/eliottcassidy2000/abstract-structures/blob/da71747c9d8e59dc0345289e41875fbc537c1209/concepts/marked-path-jet-comparison/gilbreath-three-gap-195-exact-guard-trade.md) allows two more global primes or three more ranked primes. That cutoff is not the best width for either budget. The exact minima at budgets 0 through 11 are:

| Extra guard type | Minimum old-edge widths, budgets 0–11 |
|---|---|
| Ban a particular composite value | 218, 218, 186, 180, 178, 174, 173, 171, 170, 168, 163, 161 |
| Global prime divisibility | 218, 218, 186, 180, 178, 173, 171, 170, 168, 163, 161, 161 |
| Prime at a named rank | 218, 218, 199, 180, 178, 174, 173, 171, 170, 168, 163, 161 |
| Ban a value OR test a prime at a named rank | Same as value-only |
| Ban a value OR test a prime globally | Same as global-prime-only |

**Pinning the endpoint changes none of these entries.** As a concrete two-check comparison, banning 20,831,303 and 20,831,311 gives width 186, as does testing the primes 2,447 and 25,189 globally. With two ranked tests, the sharp width is 199. At the inherited binary onset 161, eleven absolute exclusions are needed but ten global primes suffice. See also the genuinely different [startup absolute-exclusion frontier](https://github.com/eliottcassidy2000/math/blob/f8190270b757181a8fa5a8a5eb8622f37e0286eb/research/cauchy-gilbreath-eight-span-thirty-absolute-composite-guards.md) and [pinned ranked frontier without the baseline wheel](https://github.com/eliottcassidy2000/math/blob/01749fe6779533c15bf63e60f11b64fcd0053c96/research/lagrange-gilbreath-three-gap-all-prime-guard-frontier.md).

This gives a cost comparison between a marked value, a modular color used at all ranks, and a modular color at one address. Ferrers bounds describe the endpoint grid; exact difference-tensor contraction carries the triple through the measured edge; the final 17-state automaton forgets the actual suffix but certifies against *every finite binary suffix*. Widths below 161 are not part of the model. The audit below independently sieves the true old prefix and computes the entire difference row 161 literally. Its maximum is 1, while those at depths 158 through 160 are 2. No skip-matching inequality is used.

At any proposed width, the hitting problem contains exactly the triples whose first entry to the forward-invariant safe set is later. Filter redundant supersets; picking an entry in any remaining mask is necessary, and a collection of disjoint unhit masks lower-bounds the number of further predicates. Both refinements are exact. The endpoint-pinned model retains just 60 of the 259 exceptional triples after 161, yet gives the same optimal widths; this is a finite model, not a general statement about adjacency.

## Standalone verification

```js
const onset=(()=>{const p=20831299,s=new Uint8Array(p+1);
for(let i=2;i*i<=p;i++)if(!s[i])for(let j=i*i;j<=p;j+=i)s[j]=1;
let d=new Uint16Array(2100000),n=0,last=3;
for(let i=5;i<=p;i+=2)if(!s[i]){d[n++]=(i-last)/2;last=i;}
let onsets=[];
for(let k=0;k<=161;k++){let M=0;for(let i=0;i<n;i++)M=Math.max(M,d[i]);if(k>=155)onsets.push([k,M]);if(k===161) break;for(let i=0;i<n-1;i++)d[i]=Math.abs(d[i+1]-d[i]);n--;}
return {last,n,onsets};})();
if(onset.last!==20831299||onset.n!==1319781||onset.onsets.map(t=>t[1]).join()!=="3,3,3,2,2,2,1")throw Error("old suffix");

const data=(()=>{const p=20831299,seq=[];
function prime(x){
 if(x<2||x%2===0)return x===2;
 for(let d=3;d*d<=x;d+=2)if(x%d===0)return false;
 return true;
}
for(let x=p-7000;x<=p+270;x++)if(prime(x))seq.push(x);
const j=seq.indexOf(p),e=[];
for(let i=1;i<=j;i++){
 let h=(seq[i]-seq[i-1])/2;
 for(let k=0;k<e.length;k++){const a=e[k];e[k]=h;h=Math.abs(a-h);}
 e.push(h);
}
const S=(seq[j+3]-p)/2;

const f=(x,y,z,b)=>[Math.abs(x-b),Math.abs(y-x),Math.abs(z-y)];
const key=(x,y,z)=>(x*128+y)*128+z, out=(x,y,z)=>Math.max(x,Math.abs(x-y),Math.abs(Math.abs(x-y)-Math.abs(y-z)));
let A=[];for(let x=0;x<=1;x++)for(let y=0;y<=2;y++)for(let z=0;z<=4;z++)if(out(x,y,z)<=1)A.push([x,y,z]);for(;;){const B=A.filter(t=>[0,1].every(b=>A.some(u=>u.join()===f(...t,b).join())));if(A.length===B.length)break;A=B;}
const OK=new Uint8Array(25000);for(const t of A)OK[key(...t)]=1;

const D=Array.from({length:S+1},(_,i)=>{let n=p+2*i,A=[];for(let q=3;q*q<=n;q+=2){if(n%q!==0)continue;A.push(q);while(n%q===0)n/=q;}if(n>1&&n!==p+2*i)A.push(n);return A;});

const data=[];
for(let a=1;a<=S-2;a++)for(let b=1;b<=S-a-1;b++)for(let c=1;c<=S-a-b;c++){
 let es=[a,a+b,a+b+c];if(es.some(i=>D[i].some(q=>[3,5,7].includes(q))))continue;
 let x=a,y=b,z=c,i=0;for(;i<e.length;i++){const u=Math.abs(x-e[i]),v=Math.abs(y-x),w=Math.abs(z-y);x=u;y=v;z=w;if(i+1>=161&&OK[key(x,y,z)]){i++;break;}}
 if(i>161)data.push({w:i,abs:es.filter(i=>D[i].length).map(i=>p+2*i),prime:[...new Set(es.flatMap(i=>D[i]))],rank:es.flatMap((i,j)=>D[i].map(q=>q+":"+(j+1))),pinned:a+b+c===S,abc:[a,b,c]});
}
return data;})();
const curves=(function run(data){
 const result={};
 for(const pinned of [false,true]) for(const field of ["abs","prime","rank","hybridRank","hybridPrime"]){
  const D=data.filter(o=>!pinned||o.pinned).map(o=>({w:o.w,m:(field==="hybridRank"?[...o.rank,...o.abs.map(x=>"N"+x)]:field==="hybridPrime"?[...o.prime.map(x=>"P"+x),...o.abs.map(x=>"N"+x)]:o[field]).map(String).sort()}));
  const menu=[...new Set(D.flatMap(t=>t.m))];const M=new Map(menu.map((x,i)=>[x,1n<<BigInt(i)]));
  const bitset=D.map(t=>[t.w,t.m.reduce((s,x)=>s|M.get(x),0n),t.m]);
  function at(w,k,enumerate=false){
   const seenM=new Map();for(const [v,b,m] of bitset)if(v>w)seenM.set(b,m);
   const A=[...seenM].sort((a,b)=>a[1].length-b[1].length);
   const B=[];for(const [b,m] of A)if(!B.some(([b2])=>(b&b2)===b2))B.push([b,m]);
   const memo=new Set(), ans=new Set();
   function rec(P,T){
    const C=B.filter(([b])=>!(b&P));if(!C.length){ans.add(T.slice().sort().join("|"));return !enumerate;}
    if(!k||T.length>=k||memo.has(P))return false;
    memo.add(P);let U=0n,count=0;
    for(const [b] of C)if(!(U&b)){U|=b;if(++count>k-T.length)return false;}
    for(const x of C[0][1])if(rec(P|M.get(x),[...T,x]))return true;
    return false;
   }
   rec(0n,[]);
   return {ans:[...ans],n:A.length,min:B.length};
  }
  result[(pinned?"pinned-":"cap-")+field]=Array.from({length:12},(_,k)=>{let l=161,h=218;while(l<h){const m=(l+h)>>1;if(at(m,k).ans.length)h=m;else l=m+1;}const {ans,n,min}=at(l,k);return {k,w:l,example:ans[0],n,min};});
 }
 return result;
})(data);
const expected={abs:"218,218,186,180,178,174,173,171,170,168,163,161",prime:"218,218,186,180,178,173,171,170,168,163,161,161",rank:"218,218,199,180,178,174,173,171,170,168,163,161"};
expected.hybridRank=expected.abs;expected.hybridPrime=expected.prime;
if(data.length!==259||data.filter(o=>o.pinned).length!==60)throw Error("suffix census");
for(const [kind,curve] of Object.entries(curves)){
 if(curve.map(o=>o.w).join()!==expected[kind.split("-")[1]])throw Error(kind);
 console.log(kind,curve.map(o=>o.w),curve.map(o=>o.example));
}
```
