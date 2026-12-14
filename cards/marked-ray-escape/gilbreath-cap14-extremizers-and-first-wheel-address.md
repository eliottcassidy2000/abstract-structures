# The cap-14 mod-3 extremal strips first survive the 67-screen past 2×10^16

This is a start-address filter, not a prime occurrence theorem. Use full raw gaps ≤14 and second absolute differences all 2 mod 3. The two locally admissible 60-label extremal words are reversals. One normalized offset word is:

    0,4,10,24,30,34,46,60,66,70,76,84,94,106,120,132,142,144,154,156,160,162,172,174,184,192,202,210,216,220,226,240,252,262,270,276,280,286,294,304,316,330,336,340,342,352,354,364,372,382,384,394,406,420,426,430,442,456,462,466

The [third-difference majority chart](https://github.com/eliottcassidy2000/math/blob/fce2883f036f94cab3d491691c3e37b8cdeae797/research/gilbreath_third_difference_mod3_majority_two_modes_20261214.md) supplies the marked mode. Here the reversals have identical abstract wheel admissibility but very different least positive CRT addresses. For the initial wheel through each indicated prime, the least positive start whose **every selected label** avoids that wheel is:

| Last prime | Forward | Reverse |
|---:|---:|---:|
| 59 | 1,519,289,385,260,677 | 5,484,690,520,751,947 |
| 61 | 1,519,289,385,260,677 | 11,970,415,650,575,887 |
| 67 | 23,034,810,615,243,457 | 74,415,104,511,590,347 |

The old forward start fails at offset 70 mod 67; the old reverse start fails at offset 226 mod 61. This is a distinction between admissibility of a shape and admissibility of its particular representative: moduli larger than the number of labels cannot eliminate *every* phase, but they can still move the first allowed phase by an order of magnitude. For starts above 67 this gives necessary lower bounds on an actual occurrence of either word. Starts at or below 67 are checked directly in the replay and do not realize either word. A surviving start need not give prime labels, let alone consecutive ones.

Exact replay uses BigInts because the new endpoints exceed the safe integer range. A single permitted start class remains at each prime through 23 for each orientation. After the next two prime filters four sorted progressions suffice. Advance the smallest progression head, so the first hit is certified and there is no global-product enumeration.

```js
const F=[0,4,10,24,30,34,46,60,66,70,76,84,94,106,120,132,142,144,154,156,160,162,172,174,184,192,202,210,216,220,226,240,252,262,270,276,280,286,294,304,316,330,336,340,342,352,354,364,372,382,384,394,406,420,426,430,442,456,462,466];
const prime=n=>n>=2&&Array.from({length:Math.max(0,Math.floor(Math.sqrt(n))-1)},(_,i)=>i+2).every(p=>n%p);
const P=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67];
const M=P.slice(0,9).reduce((x,p)=>x*p,1);
function scan(A){
 const good=P.map(p=>Array.from({length:p},(_,x)=>A.every(a=>(x+a)%p)));
 let b=0,m=1;
 for(let j=0;j<9;j++){
  const p=P[j],z=Array.from({length:p},(_,k)=>b+m*k).filter(v=>good[j][v%p]);
  if(z.length!==1)throw Error("CRT rail");
  b=z[0];m*=p;
 }
 if(m!==M)throw Error("modulus");
 for(let n=2;n<=67;n++)if(A.every(a=>prime(a+n)))throw Error("small exception");
 const rs=[];
 for(let j=0;j<29*31;j++){
  const n=b+M*j;if(good[9][n%29]&&good[10][n%31])rs.push(BigInt(n));
 }
 if(rs.length!==4)throw Error("four rails");
 const step=BigInt(M*29*31),first=[];
 while(!first[2]){
  let i=0;for(let j=1;j<4;j++)if(rs[j]<rs[i])i=j;
  const n=rs[i];rs[i]+=step;
  for(let j=11;j<P.length;j++){
   if(!good[j][Number(n%BigInt(P[j]))])break;
   if(P[j]>=59&&!first[j-16])first[j-16]=n.toString();
  }
 }
 return first;
}
console.log(scan(F),scan(F.map((_,i)=>466-F[59-i])));
```

## Independent extremal count

The referenced mod-3 chart gives a cap-14 upper bound of 89 labels on the wheel through 17. Refine it by enumerating the actual gap words and keeping independent occupied residue masks through 89. A branch is rejected exactly when a prime's residues fill. There are 3,051,626 surviving prefixes, and exactly two of length 60. They are the displayed word and its reversal. Checking up to 89 suffices, since the earlier length bound means a larger prime cannot be saturated. The 89 bound applies to strips whose primes exceed 17; if a strip starts at or below 89 and has 60 or more labels, the first 60 lie below 89+59·14. A short ordinary sieve checks that exceptional range separately.

```js
function verts(B,d,W,c){
const m=B/2,ds=[],cells=[],P=[3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103];
let max=1,ext=0,nodes=0,word=[],example=[],wins=[];
function g(a,b){return b?g(b,a%b):a;}
function apex(x){for(let j=x.length-1;j;j--)for(let i=0;i<j;i++)x[i]=Math.abs(x[i+1]-x[i]);return x[0];}
const cap=W;
const active=P.filter(p=>p<=cap);
const f=active.map(p=>(1n<<BigInt(p))-1n);
const masks=active.map(()=>1n);
const bt=active.map(p=>Array.from({length:p},(_,i)=>1n<<BigInt(i)));
function dfs(n,s){
 nodes++;if(n>max){max=n;ext=0;example=word.slice();wins=[];}if(n==max){ext++;wins.push(word.join(','));}
 if(n>=cap)return;
 outer:for(let a=2;a<=B;a+=2){
  if(word.length>=d-1 && apex([...word.slice(1-d),a])%3!==c)continue;
  const x=s+a,undo=[];
  for(let j=0;j<active.length;j++){const bit=bt[j][x%active[j]],z=masks[j]|bit;if(z===f[j]){for(let [k,v] of undo)masks[k]=v;continue outer;}if(z!==masks[j]){undo.push([j,masks[j]]);masks[j]=z;}}
  word.push(a);dfs(n+1,x);word.pop();for(let [k,v] of undo)masks[k]=v;
 }
}
dfs(1,0);return {max,ext,nodes,example,wins};
}
const R=verts(14,2,89,2),F=[0,4,10,24,30,34,46,60,66,70,76,84,94,106,120,132,142,144,154,156,160,162,172,174,184,192,202,210,216,220,226,240,252,262,270,276,280,286,294,304,316,330,336,340,342,352,354,364,372,382,384,394,406,420,426,430,442,456,462,466];
const gaps=F.slice(1).map((x,i)=>x-F[i]);
if(R.max!==60||R.ext!==2||R.nodes!==3051626||!R.wins.includes(gaps.join(','))||!R.wins.includes(gaps.reverse().join(',')))throw Error('extremizers');
const primes=[];for(let v=2;v<=915;v++)if(!primes.some(p=>p*p<=v&&v%p===0))primes.push(v);
for(let i=0;primes[i]<=89;i++){
 const D=primes.slice(i+1,i+60).map((p,j)=>p-primes[i+j]);
 if(D.length===59&&D.every((x,j)=>x<=14&&(!j||Math.abs(x-D[j-1])%3===2)))throw Error('early prime exception');
}
console.log(R.max,R.ext,R.nodes);
```
