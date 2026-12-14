# A fourth-difference residue run needs three remembered gaps

Extend [Littlewood's three-label mod-3 majority and bounded-gap graph](https://github.com/eliottcassidy2000/math/blob/fce2883f036f94cab3d491691c3e37b8cdeae797/research/gilbreath_third_difference_mod3_majority_two_modes_20261214.md) one layer, without allowing a sign to float independently of its gap. After the prime labels, the first differences are the full prime gaps. A “fourth-difference mode c” means that all available fourth differences are c mod 3, not that the fourth difference is zero mod 3. Equivalently for c=0, these are one layer past the third-difference contacts in the previous result.

**For full gaps ≤12, the maximum number of input labels in an admissible constant fourth-difference mode is (33,18,43) for c=(0,1,2), with (2,1,24) extremal ordered gap words.** In particular there can be at most 29 consecutive zero-mod-3 fourth differences on such a corridor of consecutive primes above 43. These are exact local-wheel maxima, not assertions that primes realize those extremizers. A scan below 5 million (primes above 43) gives realized maxima (13,11,13).

State = newest label modulo the wheel × last three exact full gaps. To append a gap, check the new label's wheel admissibility and compute the apex of the four overlapping gaps by actual absolute differences. Drop the oldest gap only after this check. With wheel 1155 (3,5,7,11) the directed acyclic graphs have maximum input-label lengths (42,18,48). Adding 13 gives (36,18,43). These bounds are unconditioned on a sign ordering. Each graph edge adds one label; when the graph is acyclic its longest path gives the upper bound even for a window with arbitrary initial phase.

Now enumerate each gap word only once, marking the residue set of all cumulative offsets modulo each odd prime through 43. Reject a word as soon as any set fills. A prime above 43 cannot obstruct an at-most-43-label word by cardinality, and the even full gaps handle the prime 2. Thus every surviving word is admissible with respect to *all* primes; there is no remaining small-wheel uncertainty.

The striking overlap is in mode zero: its two maximal words are precisely the same reversal pair as the 33-label **third**-difference c=2 extremizers. One direction follows because fourth differences of a constant mod-3 third-difference row vanish mod 3. The converse at the maximum follows from the explicit extremal census; it does not hold automatically for shorter words. This is a case where a coarser layer recovers the preceding arrangement at the extremal boundary. The unique 18-label c=1 extremizer is a palindrome, the 17-gap fixture in the replay. For c=2 the maximum is 43 and the fiber has 24 words; scalar maxima alone miss those alternatives.

Tool transfer: keep exact local comparison registers until the child is evaluated, as in [the named Rule 90 pair-convolution lift](https://github.com/eliottcassidy2000/abstract-structures/blob/3235724a496a7484938e7fb405fa421f038d39f5/cards/marked-ray-escape/rule90-general-binary-seed-first-two-lifts.md). The mod-3 modes address bounded-gap arithmetic, while the marked four-vertex XOR chart still handles parity; neither is a substitute for the unbounded integer-height prime-wall bound.

```js
function run(B,d,W,c,mod=3){
 const m=B/2,k=d-1,N=m**k;
 function apex(ds){for(let j=ds.length-1;j;j--)for(let i=0;i<j;i++)ds[i]=Math.abs(ds[i+1]-ds[i]);return ds[0];}
 const gcd=(x,y)=>y?gcd(y,x%y):x;
 const good=Uint8Array.from({length:W},(_,x)=>gcd(x,W)===1);
 const next=Array.from({length:N},()=>[]);
 for(let w=0;w<N;w++){const ds=Array.from({length:k},(_,i)=>2*(1+Math.floor(w/m**(k-i-1))%m));
 for(let g=2;g<=B;g+=2)if(apex([...ds,g])%mod===c)next[w].push([g,(w*m+(g/2-1))%N]);}
 const ok=new Uint8Array(W*N),indeg=new Uint8Array(W*N),D=new Uint32Array(W*N),Q=[];
 for(let w=0;w<N;w++){let ds=Array.from({length:k},(_,i)=>2*(1+Math.floor(w/m**i)%m));for(let x=0;x<W;x++){if(!good[x])continue;let y=x,flag=true;for(let g of ds){y=(y+W-g)%W;if(!good[y]){flag=false;break;}}if(flag)ok[x*N+w]=1;}}
 function edges(s,fn){let x=(s/N)|0,w=s%N;for(let [g,z] of next[w]){let q=((x+g)%W)*N+z;if(ok[q])fn(q);}}
 let n=0,max=0;for(let s=0;s<ok.length;s++)if(ok[s]){n++;edges(s,q=>indeg[q]++);}
 for(let s=0;s<ok.length;s++)if(ok[s]&&!indeg[s]){Q.push(s);D[s]=d;}
 for(let i=0;i<Q.length;i++){let s=Q[i];max=Math.max(max,D[s]);edges(s,q=>{D[q]=Math.max(D[q],D[s]+1);if(!--indeg[q])Q.push(q);});}
 return Q.length===n?max:"cyclic";
} 
function verts(B,d,W,c){
const m=B/2,ds=[],cells=[],P=[3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103];
let max=1,ext=0,nodes=0,word=[],example=[];
function g(a,b){return b?g(b,a%b):a;}
function apex(x){for(let j=x.length-1;j;j--)for(let i=0;i<j;i++)x[i]=Math.abs(x[i+1]-x[i]);return x[0];}
const cap=W;
const active=P.filter(p=>p<=cap);
const f=active.map(p=>(1n<<BigInt(p))-1n);
const masks=active.map(()=>1n);
const bt=active.map(p=>Array.from({length:p},(_,i)=>1n<<BigInt(i)));
function dfs(n,s){
 nodes++;if(n>max){max=n;ext=0;example=word.slice();}if(n==max)ext++;
 if(n>=cap)return;
 outer:for(let a=2;a<=B;a+=2){
  if(word.length>=d-1 && apex([...word.slice(1-d),a])%3!==c)continue;
  const x=s+a,undo=[];
  for(let j=0;j<active.length;j++){const bit=bt[j][x%active[j]],z=masks[j]|bit;if(z===f[j]){for(let [k,v] of undo)masks[k]=v;continue outer;}if(z!==masks[j]){undo.push([j,masks[j]]);masks[j]=z;}}
  word.push(a);dfs(n+1,x);word.pop();for(let [k,v] of undo)masks[k]=v;
 }
}
dfs(1,0);return {max,ext,nodes,example};
} 
function actual(N,B,d){const a=new Uint8Array(N+1),ps=[];for(let i=2;i<=N;i++)if(!a[i]){if(i>43)ps.push(i);for(let j=i*i;j<=N;j+=i)a[j]=1}const g=ps.slice(1).map((x,i)=>x-ps[i]),ans=[0,0,0],start=[0,0,0];let last=-1,len=0;for(let i=0;i+d<=g.length;i++){let ds=g.slice(i,i+d);if(ds.some(x=>x>B)){last=-1;continue;}for(let j=d-1;j;j--)for(let k=0;k<j;k++)ds[k]=Math.abs(ds[k+1]-ds[k]);let c=ds[0]%3;if(c===last)len++;else{last=c;len=d+1;}if(len>ans[c]){ans[c]=len;start[c]=ps[i-len+d+1]}}return{ans,start};}
const wheel=[0,1,2].map(c=>run(12,4,15015,c));
if(wheel.join()!=="36,18,43")throw Error("wheel maxima");
const A=wheel.map((w,c)=>verts(12,4,w,c));
if(A.map(x=>x.max).join()!=="33,18,43"||A.map(x=>x.ext).join()!=="2,1,24")throw Error("extrema");
const old=[6,8,6,4,2,10,8,10,2,10,2,10,2,10,8,6,4,2,4,6,8,10,8,10,8,6,4,6,8,6,4,12];
if(A[0].example.join()!==old.join()&&A[0].example.join()!==old.reverse().join())throw Error("shared record");
if(A[1].example.join()!==A[1].example.slice().reverse().join())throw Error("palindrome");
const F=actual(5000000,12,4);
if(F.ans.join()!=="13,11,13")throw Error("actual comparison");
console.log({wheel,A,F});
```
