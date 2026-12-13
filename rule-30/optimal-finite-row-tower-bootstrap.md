# The information lower bound is attainable through three Rule 30 steps

**Exact finite theorem.** The [five-vertex scaffold proof](five-vertex-scaffold-rigid-row-tower.md) gives order t+6 for all t. The information lower bound is t+5, and that smaller order can be reached simultaneously through t=3. There are 2, 16, 160, 1,408 distinct physical crop histories, encoded by distinct rigid tournaments at orders 5, 6, 7, 8, with literal predecessor inclusion. This is a finite bootstrap, not an all-order t+5 construction.

Start from one fixed transitive four-vertex scaffold, with all arcs from higher numerical label to lower. Attach row 0 by incoming-word 0 or 1, according to the center bit. For row 1 take the incoming words in the corresponding list:
```
center 0: 0,4,6,10,18,19,21,25
center 1: 0,1,2,3,4,5,6,8
```
Here bit i of a word at vertex j specifies whether i dominates j. The code below checks all 16 classes at order six, and the two parents at order five.

To append the next stage, form a bipartite graph. The left side is all physical crop histories of that length. A history connects to any rigid, unmarked tournament class whose representative extends its already assigned predecessor. The representatives attached to different histories may be chosen independently even when those histories have the same parent. A complete matching gives an intrinsic lookup decoder and extends each predecessor by exactly one labeled last vertex. The replay obtains perfect matchings at steps 2 and 3, from candidate pools of 365 and 6,161 rigid isomorphism classes. It then rechecks stage injectivity, rigidity and literal nesting.

Canonicalization partitions vertices by outdegree and exhausts all orderings within equal-outdegree blocks. It minimizes the orientation word in that order; the number of minimizing orderings equals the automorphism group size. The input cone enumerator uses exactly the initial interval [−2t,2t], hence produces only physically realizable histories and includes them all. This is a nonlinear stage-wise codec: its arbitrary new contacts encode data, unlike the literal four-port templates that fail earlier.

```js
function make(n,code){const A=Array.from({length:n},()=>new Uint8Array(n));let t=0;for(let j=1;j<n;j++)for(let i=0;i<j;i++){A[i][j]=Math.floor(code/2**t++)&1;A[j][i]=1-A[i][j];}return A;}
function id(n,code){const A=make(n,code),v=Array.from({length:n},(_,i)=>i),s=A.map(x=>x.reduce((a,b)=>a+b));let best=Infinity,ways=0;
 const bins=Array.from({length:n},(_,k)=>v.filter(i=>s[i]===k));
 function go(P,groups){if(!groups.length){let x=0,t=0;for(let j=1;j<n;j++)for(let i=0;i<j;i++)x+=A[P[i]][P[j]]*2**t++;if(x<best){best=x;ways=1;}else if(x===best)ways++;return;}
 const [G,...rest]=groups;if(!G.length)return go(P,rest);for(const v of G)go([...P,v],[G.filter(w=>w!==v),...rest]);}
 go([],bins);return [best,ways];}

function patterns(N){
 const w=4*(N-1)+1, S=new Set();
 for(let x=0;x<2**w;x++){
 let b=Array.from({length:w},(_,i)=>x>>i&1),P=[];
 for(let t=0;t<N;t++){
 const c=2*(N-1),L=c-t,R=c+t;
 P.push((t<2?b.slice(L,R+1):[b[L],b[L+1],b[R-1],b[R]]).reduce((s,y,i)=>s|(y<<i),0));
 if(t+1<N)b=b.map((y,i)=>(b[i-1]??0)^(y|(b[i+1]??0)));
 }
 S.add(P.join(","));
 }return S;
}

function boots(h){
 const stages=[new Map([["0",0],["1",1<<6]])],slot=[[0,4,6,10,18,19,21,25],[0,1,2,3,4,5,6,8]],one=new Map();
 for(let a=0;a<2;a++)for(let b=0;b<8;b++)one.set(a+","+b,(a<<6)|(slot[a][b]<<10));
 stages.push(one);
 const info=[];
 for(let t=2;t<=h;t++){
 const n=t+5,k=(n-1)*(n-2)/2, prev=stages.at(-1), cur=new Map(),cache=new Map();
 const demands=[...patterns(t+1)].sort().map(key=>({key,pre:key.slice(0,key.lastIndexOf(","))}));
 for(const D of demands){
 if(cache.has(D.pre))continue;
 const opt=new Map(), old=prev.get(D.pre);if(old===undefined)throw Error(D.pre);
 for(let x=0;x<1<<(n-1);x++){const w=old+x*2**k,[c,a]=id(n,w);if(a===1&&!opt.has(c))opt.set(c,w);}
 cache.set(D.pre,opt);
 }
 demands.sort((a,b)=>cache.get(a.pre).size-cache.get(b.pre).size);
 const mate=new Map();
 function aug(D,S){for(const [c,w] of cache.get(D.pre)){if(S.has(c))continue;S.add(c);
 if(!mate.has(c)||aug(mate.get(c),S)){mate.set(c,D);cur.set(D.key,w);return true;}}return false;}
 let matched=0;for(const D of demands)if(aug(D,new Set()))matched++;
 info.push([t,demands.length,matched,new Set([...cache.values()].flatMap(m=>[...m.keys()])).size]);
 if(matched!==demands.length)break;
 stages.push(cur);
 }
 return {info,stages};
}
const {info,stages}=boots(3);
if(JSON.stringify(info)!=="[[2,160,160,365],[3,1408,1408,6161]]")throw Error(JSON.stringify(info));
for(let t=0;t<stages.length;t++){
 const cur=stages[t],classes=new Set(),n=t+5;
 if(cur.size!==patterns(t+1).size)throw Error("missing history");
 for(const [key,w] of cur){
  const [c,a]=id(n,w);
  if(a!==1||classes.has(c))throw Error("class or rigidity");
  classes.add(c);
  if(t){const low=2**((n-1)*(n-2)/2);if(w%low!==stages[t-1].get(key.slice(0,key.lastIndexOf(","))))throw Error("nesting");}
 }
}
console.log(info);
```
