# Zero or one price defect at the widened Collatz center cut

In the [grouped CRT lift](https://github.com/eliottcassidy2000/math/blob/14cae0279a53ba57a9e2dd5a826dab4c18f17471/research/collatz-widened-exact-center-budgets-at-4-16-64.md), suppose a bank of length 888D and distance 192D attains the cut lower bound on the number K of extra occupied centers. Every individual stock price is even. **There is room for at most one defect of size two**, including any excess of the used read price above the cut target. At D=256, minus has zero defect: it must buy all **22,339** extra centers of price greater than four and exactly **60,883** more of price exactly four. All positive-price stock at each chosen or forced center must be used. Plus also has 22,339 extra centers of price greater than four, but can omit at most one, and only if its price is six. Omitting it leaves no room for any other defect.

These are restrictions on a bank attaining the cut, not claims that either rail attains it at D=256. They complement the [exact cut floor sums and rail phases](https://github.com/eliottcassidy2000/math/blob/6171ec8bb3e1366f950257461335dade84218d4e/research/collatz-widened-center-cut-price-exact-period.md).

## An exact accounting identity

Let c_g be the stock price at center g and t_g the price of actually used reads there. The forced center set is F, the extra selected centers are A, T is the total used price, S=Σ_F c_g and B=Σ_(g∉F)(c_g−4)_+. The cut requires T≥1872D. An exact identity for the residual is

```
4K + S + B − 1872D
 = (T − 1872D)
   + sum_(g in F or A) (c_g − t_g)
   + sum_(g outside F and A) (c_g − 4)_+
   + sum_(g in A) (4 − c_g)_+ .
```

Expand the right side to verify it. Every term is even and nonnegative. At the rounded cut K=ceil((1872D−S−B)/4) its left side is zero or two. Thus no additional center of price zero can occur at a cut-attaining bank, and an additional center of price two costs the entire defect. Omitting a price-two read costs that same entire defect. This separates jointly available price-zero stock at already purchased centers from nominal calibration masks at an unpurchased center. For a zero-defect bank the test for an extra calibration read is to keep its real center inside the mandatory/bonus set or among the selected price-four centers *and* find room in the read counts. Center reuse alone does not certify read-count feasibility.

## Exact census

At phase n=242ja/b and root M use center y=P/n, on the grid (1/n)ℤ. Put s=±1 and d_+=d, d_-=12(a−b)−d. The left endpoint is DM/242+[D(d_s−bs)+bs]/(242a); the right adds 12bD/(242a). The 20 rational affine endpoints have fixed order for D≥1. Merge overlapping masks at each phase, then expand the charge function across intersections of their lattices by Boolean Möbius inversion. Each nonempty subset of active lattices intersects in (1/g)ℤ, where g is the gcd of its phase indices. In each open slab (L,R) its count is ceil(gR)−floor(gL)−1. At endpoints use the right inventory and check memberships directly. Roots can be taken arbitrarily large along the original progression (shifting by a common integer changes no counts).

With charge c on mandatory centers and max(c−4,0) otherwise, this is an independent replay of the cut. With charge one on nonmandatory centers of price greater than four and zero elsewhere it gives the new census and common density 74873/858 per unit width. Exact for the published model, not a square-radius or convergence result.

```js
const Z=[[1,1,0],[21,11,102],[26,11,153],[27,22,51],[126,121,51],[156,121,357],[216,121,969],[336,121,2193],[16,11,51],[36,11,255]];
const A=[1,2,3,4,5,8,9,10,16,18,32,36,48,64,72,80,96,128,144,208,256,257,258,260,386,512,520,530,584,768];
const X=[34,24,48,0,62,14,34,24,0,0,0,96,72,0,24,0,24,24,24,72,0,14,0,34,72,0,24,24,72,72];
const prices=new Map([[3,4],[5,4],[9,2],[36,2],[48,4],[72,4],[208,4],[260,2],[386,4],[768,2]]);
const gcd=(a,b)=>b?gcd(b,a%b):a;
const pop=x=>x.toString(2).replace(/0/g,"").length;
const cost=a=>prices.get(a)??0;

const lines=(neg)=>{ const q=(x)=>{const b=x[1], a=x[0], d=neg?12*(a-b)-x[2]:x[2], s=neg?-1:1;
 return [d-b*s,b*s,242*a,12*b];};
 const out=[];const G=new Map();
 for(let i=0;i<10;i++)for(let j=1;j<=30;j++){
   const [a,b]=Z[i], n=242*j*a/b;if(n>31*242)continue; if(n===31*242)throw Error("cap boundary transfer required");
   const [u,v,w,h]=q(Z[i]);out.push([u,v,w,n,1<<i,true],[u+h,v,w,n,1<<i,false]);
 } return out;
};
const linecmp=(x,y)=>(x[0]*y[2]-y[0]*x[2])||(x[1]*y[2]-y[1]*x[2]);
function sweep(neg){
 const a=lines(neg).sort(linecmp), p=[];let D0=1;
 for(const l of a){if(!p.length||linecmp(p.at(-1)[0],l)!==0)p.push([]);p.at(-1).push(l);}
 for(let i=1;i<p.length;i++){let [u,v,w]=p[i][0],[U,V,W]=p[i-1][0];const Q=u*W-U*w;if(Q>0)D0=Math.max(D0,Math.floor((V*w-v*W)/Q)+1);}
 const act=new Map(),out=[];let peak=0;
 for(let i=0;i<p.length;i++){
   const before=new Map(act);for(const [,, ,n,b,e] of p[i])if(!e)act.set(n,(act.get(n)??0)&~b);
   for(const [,, ,n,b,e] of p[i])if(e)act.set(n,(act.get(n)??0)|b);
   const prof=(T)=>[...T].map(([n,a])=>[n,cost(a),+(n===4752&&a===584)]).filter(([n,c,h])=>c||h);
   const right=prof(act);peak=Math.max(peak,right.length);out.push([p[i][0].slice(0,3),prof(before),right]);
 }
 return {out,D0,peak};
}
function coef(G,f){
 const p=new Map();
 for(let s=0;s<(1<<G.length);s++){
   let g=0,b=0,h=0;
   for(let i=0;i<G.length;i++)if(s&(1<<i)){const [n,c,a]=G[i];g=gcd(g,n);b+=c;h|=a;}
   let sign=(pop(s)%2)?-1:1;
   for(let t=s;;t=(t-1)&s){
      let b=0,h=0;for(let i=0;i<G.length;i++)if(t&(1<<i)){b+=G[i][1];h|=G[i][2];}
      const c=f(b,h);
      if(c)p.set(g,(p.get(g)??0)+sign*(pop(t)%2?-1:1)*c);
      if(!t)break;
   }
 }
 return [...p].filter(z=>z[1]);
}

const bg=(a,b)=>b?bg(b,a%b):a;
const L=Z.reduce((u,[a])=>u*BigInt(a)/bg(u,BigInt(a)),1n)*242n;
const fl=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b);
function make(neg,f=(c,h)=>h?c:Math.max(0,c-4)) {
 const {out,D0,peak}=sweep(neg),M=neg?-373421865-12:373421865;
 const P=out.map(([z,left,right])=>({u:BigInt(z[0])*L/BigInt(z[2]),v:BigInt(z[1])*L/BigInt(z[2]),right,coef:coef(right,f)}));
 const slope=P.reduce((S,q,i)=>i+1===P.length?S:S+(P[i+1].u-q.u)*q.coef.reduce((s,[g,c])=>s+BigInt(g*c),0n),0n);
 function score(d){
  const D=BigInt(d),E=P.map(({u,v})=>(u+BigInt(M)*L/242n)*D+v);
  let B=0n;
  for(let i=0;i<P.length;i++){
    let c=0,h=0;for(const [n,b,a] of P[i].right)if(E[i]*BigInt(n)%L===0n){c+=b;h|=a;}
    B+=BigInt(f(c,h));
    if(i+1<P.length)for(const [g,k] of P[i].coef)B+=BigInt(k)*(-fl(-E[i+1]*BigInt(g),L)-fl(E[i]*BigInt(g),L)-1n);
  }return B;
 }
 const g=bg(slope,L);return {D0,peak,num:slope/g,den:L/g,score,P,M};
}

const a=make(0),b=make(1),T=36036n;
for(const u of [a,b]){
 if(u.D0!==1||u.num!==572210n||u.den!==1001n)throw Error("slope/order");
 u.P.forEach(({u:s,right,coef},i)=>{
   const nList=[...right.map(z=>z[0]),...coef.map(z=>z[0]),...(u.P[i-1]?.coef.map(z=>z[0])??[])];
   for(const n of nList)if(T*(s+BigInt(u.M)*L/242n)*BigInt(n)%L)throw Error("period");
 });
}
let D=4n;const z=[],seen=new Set();
for(let i=1;i<=30;i++,D*=4n){
 if(seen.has(D%T))throw Error("short phase");seen.add(D%T);
 const h=a.score(D),k=b.score(D);
 z.push([1001n*h-572210n*D,1001n*k-572210n*D,fl(k-1872n*D,4n)-fl(h-1872n*D,4n)]);
 if((h>=572n*D)!==(i<3)||(k>=572n*D)!==(i<3))throw Error("325D obstruction");
}
if(D%T!==4n||572n*4n**31n-572210n*4n**31n/1001n<=20n)throw Error("later cycles");
const period=j=>Array.from({length:30},(_,i)=>i+1).find(p=>z.every((x,i)=>x[j]===z[(i+p)%30][j]));
if([0,1,2].map(period).join()!=="30,30,15"||Math.max(...z.map(x=>Math.abs(Number(x[2]))))!==2)throw Error("minimal cycles");
for(const j of [0,1])if(z.some(x=>x[j]>19648n||x[j]<-1422n))throw Error("residual bound");
for(const [i,expected] of [[1,[325,325]],[4,[1298,1296]],[16,[5198,5200]],[64,[20803,20803]],[256,[83224,83222]]])
 if([a,b].some((u,j)=>-fl(u.score(BigInt(i))-1872n*BigInt(i),4n)!==BigInt(expected[j])))throw Error("check");


for(const s of [0,1]){
 const u=make(s), v=make(s,(c,h)=>+(c>4&&!h)), D=256n;
 const k=-fl(u.score(D)-1872n*D,4n), delta=4n*k+u.score(D)-1872n*D;
 if(v.score(D)!==22339n||v.num!==74873n||v.den!==858n||delta!==BigInt(s?0:2))throw Error("rigidity census");
}

```
