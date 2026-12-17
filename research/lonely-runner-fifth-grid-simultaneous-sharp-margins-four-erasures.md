# One fixed /512 bank for every sharp margin through four erasures

For the [196,608 normalized lifts](https://github.com/eliottcassidy2000/math/blob/a081152a4cd39bccf72b1c2adfebc856b95f69a5/research/lonely-runner-nine-mover-five-dyadic-grid-clearance.md), the optimal full-grid margin numerators at zero through four erasures are (41,38,36,35,33). The [joint clean and one-erasure proof](https://github.com/eliottcassidy2000/math/blob/a73f1318782b7a3981d4258a31bd4bb572f604c2/research/lonely-runner-fifth-grid-joint-clean-and-erased-margin-fifty-six.md) gave 50 and 56 as the first joint costs. The longer sharp ladder now costs **70, 75, 85** times through two, three and four erasures. The forced unions from tight supports contain respectively 52, 56 and 64 times.

After inserting those unions, each actual support leaves a literal integer quota. Disjoint residual sets give additive lower bounds. The short exact recursion includes an entire residual when it is tight, rejects impossible quotas, or branches by the first included time in one unmet support. Every other support is still checked. The shipped witnesses prove the upper bounds. This is a fixed normalized bank optimized jointly, not the stand-alone optimum for each erasure count or a proof for unrestricted speeds. The [height-volume atlas](../concepts/height-volume-envelope/README.md) distinction is that the same witness must realize all the envelopes.

```js
const seeds=[[127,11,15,27,100,29,84,46,51,76,73,57,40,8,24],[1,11,113,27,100,29,84,46,77,76,73,57,8,40,24],[1,117,113,27,100,29,84,46,77,76,73,57,8,40,24],[127,11,15,101,100,99,84,46,51,76,55,71,40,24,8],[127,117,15,101,100,99,84,46,51,76,55,71,40,24,8],[1,117,113,101,100,99,84,46,77,76,55,71,40,24,8]];
const bits=Array.from({length:128},(_,i)=>1n<<BigInt(i)),all=(1n<<128n)-1n;
const pc=x=>{let n=0;for(;x;x&=x-1n)n++;return n;};
const times=x=>bits.flatMap((b,i)=>x&b?[2*i+1]:[]);
function find(d){
 const good=Array.from({length:512},(_,v)=>bits.reduce((m,b,i)=>{let x=v*(2*i+1)%512;return Math.min(x,512-x)>=d?m|b:m},0n));
 let out=null,best=129,total=0,minCount=0,tested=0;
 for(let j=0;j<seeds.length;j++){
  const S=seeds[j];
  function go(i,x,w){
   if(i===15){let n=pc(x);tested++;if(n<best){best=n;out={j,w,times:times(x)};minCount=0;}if(n===best)minCount++;return;}
   go(i+1,x&good[S[i]],w);go(i+1,x&good[S[i]+256],w|(1<<i));
  }go(0,all,0);
 }
 return {d,best,out,minCount,tested};
}

function G(d){
 const good=Array.from({length:512},(_,v)=>bits.reduce((m,b,i)=>{let x=v*(2*i+1)%512;return Math.min(x,512-x)>=d?m|b:m},0n));
 const map=new Map;
 for(let j=0;j<seeds.length;j++){
  function go(i,x,w){if(i===15){map.set(x,[j,w]);return;}for(let b=0;b<2;b++)go(i+1,x&good[seeds[j][i]+256*b],w|(b<<i));}
  go(0,all,0);
 }
 return {good,map};
}

const L0=[[41,1],[38,2],[36,3],[35,4],[33,5]].map(([t,d])=>[d,[...G(t).map.keys()]]);
const recipes=[[3,[[[127,239],1],[[121,149],1],[[71,83],1],[[77,179],1],[[173,251],1],[[101,155],1],[[235,249],1],[[129,191],1],[[45,147],1],[[51,205],1],[[23,111,185,199,211,237],2],[[1,63,193],1],[[107,135],1],[[27,229],1],[[145,255],1],[[7,21],1]],"285837142863208924518461569421656487139"],[4,[[[63,121,149,255],2],[[1,107,135,193],2],[[51,77],1],[[83,237],1],[[123,211],1],[[27,229],1],[[129,191],1],[[235,249],1],[[101,155],1],[[7,21],1],[[173,251],1],[[65,127],1],[[19,45,57,71,147,233],2],[[5,179,205],1]],[1,3,7,11,13,15,25,27,29,37,39,41,45,47,49,51,53,55,59,69,71,73,75,77,79,81,83,87,89,91,99,101,103,113,115,117,121,125,127,129,131,135,139,141,143,153,157,165,167,169,173,175,177,179,181,183,185,187,197,201,203,207,209,211,215,217,219,227,231,241,243,245,249,253,255]],[5,[[[7,21,163],2],[[93,235,249],2],[[107,135,221],2],[[77,205],1],[[1,193],1],[[17,129],1],[[63,255],1],[[5,83],1],[[35,121,149],2],[[45,147],1],[[51,179],1],[[173,251],1],[[199,211],1],[[127,239],1],[[101,155],1],[[27,229],1]],[1,3,7,9,11,13,15,21,23,25,27,29,37,39,41,45,47,49,51,53,55,59,69,73,75,77,79,81,83,87,89,91,99,101,103,105,107,113,115,117,119,121,125,127,129,131,135,137,139,141,143,149,151,153,157,165,167,169,173,175,177,179,181,183,187,197,201,203,207,209,211,215,217,219,227,231,233,235,241,243,245,247,249,253,255]]];
const mk=a=>a.reduce((s,t)=>s|bits[(t-1)/2],0n);
for(const [j,pack,witness] of recipes){
 const L=L0.slice(0,j), best=[70,75,85][j-3];
 const W=typeof witness==="string"?BigInt(witness):mk(witness);
 if(pc(W)!==best||L.some(([d,S])=>S.some(v=>pc(v&W)<d)))throw Error("upper");
 let F=0n;
 for(const [d,S]of L)for(const v of S)if(pc(v)===d)F|=v;
 const R=new Map;
 for(const [d,S]of L)for(let v of S){
  const h=d-pc(v&F);if(h<=0)continue;v&=~F;R.set(v,Math.max(h,R.get(v)??0));
 }
 const A=[...R].sort((a,b)=>pc(a[0])-a[1]-(pc(b[0])-b[1]));
 const P=pack.map(([a,d])=>[mk(a),d]);let occupied=0n;
 for(const [v,d]of P){if((occupied&v)||R.get(v)!==d)throw Error("packing");occupied|=v;}
 const C=A.filter(([v])=>pc(v)<=6), cap=best-pc(F)-1;
 function feasible(Y,N){
  const n=cap-pc(Y);if(n<0)return false;let branch=0n,slack=Infinity;
  for(let [v,d]of A){
   d-=pc(v&Y);if(d<=0)continue;
   v&=~(Y|N);const s=pc(v)-d;
   if(s<0||d>n)return false;
   if(!s)return feasible(Y|v,N);
   if(s<slack){slack=s;branch=v;}
  }
  if(!branch)return true;
  let used=0n,lb=0;
  for(const G of [P,C])for(let [v,d]of G){
   d-=pc(v&Y);if(d<=0)continue;
   v&=~(Y|N);if(v&used)continue;used|=v;lb+=d;if(lb>n)return false;
  }
  let excluded=0n;
  for(let v=branch;v;v&=v-1n){
   const b=v&-v;if(feasible(Y|b,N|excluded))return true;excluded|=b;
  }
  return false;
 }
 if(feasible(0n,0n))throw Error("lower "+j);
}
```

Archive directions: [Egyptian CRT aggregates](https://github.com/eliottcassidy2000/math/blob/7407895d7f47dc0672da6cb15a5a06939833825a/research/first-42-bernoulli-crt-egyptian-power-sum-bridges.md) distinguish the local and joint count; [Golay cycle ports](https://github.com/eliottcassidy2000/math/blob/7407895d7f47dc0672da6cb15a5a06939833825a/session212/cycle-spectrum/PORTS-AND-GOLAY.md) show why the marked end constraint must stay in the observer; the [independent loop audit](https://github.com/eliottcassidy2000/math/blob/7407895d7f47dc0672da6cb15a5a06939833825a/05-knowledge/results/sierpinski_audit2_20261022.md) separates certified finite inputs from the unrestricted target. The next calculation is the separate minimum cost at each single erasure/margin pair.
