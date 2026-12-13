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

## Uniform continuation after order 24

The remaining all-order problem can be reduced to a **finite** bootstrap: if a rigid nested codec of order t+5 reaches time 19 (order 24), then such a codec exists for all later times. This does not certify the missing finite stages.

For any rigid parent tournament on n>=24 vertices, let N_j be the count of vertices of outdegree j. Among the nine integer scores k in [floor(n/2)-4,floor(n/2)+4], some k has m=N_(k−1)+N_k <= s=floor(2n/9), since the sum of those nine pairs is at most 2n. Attach the new vertex so that it beats all old degree-(k−1) vertices and loses to all old degree-k vertices. Choose the other arcs to give the new vertex score k. It is then the **unique** vertex of degree k in the child. Every such child is rigid because any automorphism must fix the new vertex and hence restrict to the identity on the old rigid parent. Two choices with this same k cannot be isomorphic: the isomorphism would again fix the newly marked vertex and induce a parent automorphism.

There are binom(n−m,k−N_(k−1)) such choices. Both the lower argument and its complement are at least floor(n/2)−4−floor(2n/9), which is at least 3 for n=24,25 by inspection and for n>=26 because it is at least floor(5n/18)−4. Also n−m>=7n/9. Hence this parent has at least binom(n−m,3) >= 4n³/81 > 16(n+1) different rigid children (the coarse cubic bound uses n−m−2>=2n/3).

In the bipartite graph of rigid parent classes versus admissible rigid child classes, any child has at most n+1 distinct parents, one per deletion. Thus every collection of parents has at least 16 times as many child classes as parents. A collection of histories to encode next contains at most 16 extensions per parent, because only four new crop bits are needed. The neighbor count verifies Hall's condition even for arbitrary subsets of those histories. Match and repeat, keeping one representative extending the parent literally. This is an all-orders continuation lemma for arbitrary branching at most sixteen; it does not require a special Rule 30 distribution or any fixed scaffold after the bootstrap.

## Sharp finite-certificate improvement: bootstrap only through order 14

For physical Rule 30 the maximum branching is **12**, not 16. For the right-hand pair of a new crop the two outputs are u=a XOR (b OR c), v=b XOR (c OR d). Here a,b are known from the old crop and c,d are outside. If b=1, u is fixed; if b=0, then c=1 forces v=1 and c=0 leaves only two possibilities for v. Thus there are at most three right pairs and four left pairs. The first two branching bounds are 2 and 8. So Hall needs only 12(n+1) degree-unique children per rigid parent.

The following small exact degree-histogram recursion proves the existence of a score with at least that many choices for all n=14,...,23. It tests every histogram with counts summing to n, total tournament score C(n,2), and each prefix score sum at least C(number of selected vertices,2). These last inequalities are necessary because the selected subtournament itself contributes that many outgoing arcs. It need not assume any characterization of which degree multisets occur. As the next score count is chosen, it tests the binomial number of unique-new-score extensions; a histogram is a counterexample only if all such binomials are below the threshold. At n=13 a degree histogram survives this test, which is not a counterexample to continuing the codec by some other method. Together with the elementary n>=24 proof, a rigid geometric or matching bootstrap just through **time 9** (order 14) is sufficient for infinite continuation.

```js
function badScoreHist(n,lim=16*(n+1)){
const C=Array.from({length:n+1},()=>Array(n+1).fill(0));for(let i=0;i<=n;i++){C[i][0]=C[i][i]=1;for(let j=1;j<i;j++)C[i][j]=C[i-1][j-1]+C[i-1][j];}
const tri=s=>s*(s-1)/2,T=tri(n), mem=new Map();
function go(k,s,w,prev){
 if(k===n){if(s!==n||w!==T)return null;return lim>1?[]:null;}
 const key=[k,s,w,prev].join(",");if(mem.has(key))return null;
 for(let x=0;x<=n-s;x++){
 const M=n-prev-x,R=k-prev; // if prev+x>n impossible, already prevented by previous counts
 if(M>=0&&R>=0&&R<=M&&C[M][R]>=lim)continue;
 const S=s+x,W=w+k*x;if(W<tri(S)||W>T||W+(k+1)*(n-S)>T||W+(n-1)*(n-S)<T)continue;
 const ret=go(k+1,S,W,x);if(ret)return [x,...ret];
 }
 mem.set(key,1);return null;
}
return go(0,0,0,0);
}
for(let n=14;n<=23;n++)if(badScoreHist(n,12*(n+1)))throw Error("unresolved degree histogram "+n);
if(!badScoreHist(13,12*14))throw Error("missing threshold witness");
```
