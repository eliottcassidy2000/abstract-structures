# The first three-wrap Collatz layout needs exactly eight adaptive branch reads

In the first rooted placement of the [30-wrap strip sieve](https://github.com/eliottcassidy2000/math/blob/a9ba8957ee08017ea4ec5b79aad9880b48dec6c1/research/collatz-petersen-third-strip-exclusion-through-32.md), use only products below **4M**, where M is the least candidate table order. All twenty raw orders, smaller and larger at each of ten sites, are possible. With one wrong cell and no physical rereads, **eight adaptive reads are necessary and sufficient to identify the exact order**, on both actual signed merger progressions. Even the weaker smaller-versus-larger decision needs all eight. The cap is minimal for the promise: below 3M both orders at site 9 have quotient zero everywhere. This is not the pentagon or scale problem; the [two-wrap feedback study](https://github.com/eliottcassidy2000/math/blob/84e2237098982be86c245342748d68daae591fff/research/collatz-two-wrap-adaptive-raw-label-exact-budgets.md) finds six and seven reads for those weaker outputs. The [three-wrap identification theorem](https://github.com/eliottcassidy2000/math/blob/a044b53e72e0c17be7dab987db70a8ef25645f4a/research/weil-collatz-three-wrap-full-order-identification.md) attains the same wrap cap for the full exact order but does not optimize the adaptive read cost.

The lower bound gives the observer any integer product at the stated cap, without checking that it factors. Normalize by removing the known parity of the product, so the resulting bit for order m is floor(P/m) mod 2. There are 42 nonconstant normalized profiles on either rail. Breakpoints are affine in M with denominators dividing 242; for the stated sample roots, and all larger roots in their progression, ordering by slope and then offset is exact. Sweeping every half-open interval therefore gives every available profile. Constant profiles never help.

The decision state is a pair of bit masks: candidates with zero and exactly one mismatch. A query is unnecessary if all live candidates agree on its true bit. Any three uses of the same profile (using distinct physical cells) already determine that bit among all live candidates. Relaxing to unlimited repeats is consequently valid for a lower bound and cannot require a fourth copy on any useful branch. In that relaxation the exact depth for both tasks is eight. Explicit common squares below supply all profiles the depth-eight strategy uses: 11510 on the plus rail, 11910 on the minus rail. The shape of the finite search is different from a support-only test: a profile specifies an answer for every actual order, not just which scale pairs switch parity.

The same depth works on an infinite progression on each rail without keeping the displayed small square radii. Each used profile has an interval of length at least twelve in the integer product coordinate. Select as many distinct affine integer products as that type needs, with intercepts in the same interval (for a wide interval, take them right at its lower endpoint). Write each chosen product as an integer affine function of the common progression parameter. Give each function its own distinct prime larger than four, avoiding its nonzero leading coefficient. Solve for divisibility by that prime through CRT. This preserves all the raw profiles and, at sufficiently large roots, factors the products into a common positive square of radius less than M. The finite small squares below are separately verified and do not assume a uniform square-root lift for thin intervals.

## Replay

```js
const F=[[1,1,0],[21,11,102],[26,11,153],[27,22,51],[126,121,51],[156,121,357],[216,121,969],[336,121,2193],[16,11,51],[36,11,255]];
const D=242,U=(1<<20)-1;
const witnesses={"297":{"M":14719785,"R":11510,"cells":{"1":[[3658,4024],[3052,4823]],"1025":[[3837,3837],[3837,3838],[3837,3839]],"1041":[[3812,4021],[2550,6011],[2096,7313]],"17425":[[3916,3915],[3916,3916]],"17433":[[4089,4418],[3917,4612],[3804,4749]],"25625":[[4251,4250],[4251,4251],[4251,4252]],"25657":[[3794,5002],[3580,5301],[3369,5633]],"58425":[[4357,4356],[4357,4357],[4357,4358]],"58681":[[4223,5070],[3358,6376],[2189,9781]],"202951":[[6588,6703]],"220375":[[6782,6781]],"220887":[[6716,7173],[6337,7602],[5452,8836]],"320825":[[4628,4627],[4628,4628],[4628,4629]],"320889":[[4349,6042],[3457,7601],[2542,10337]],"334278":[[6011,6800],[5681,7195],[4179,9781]],"371054":[[5573,6243],[4791,7262],[3358,10361]],"375150":[[5899,5898],[5899,5899],[5899,5900]],"386425":[[5127,5126],[5127,5127],[5127,5128]],"386427":[[5037,5579],[4675,6011],[4342,6472]],"388474":[[5341,5512],[4766,6177]],"388475":[[5302,5301],[5302,5302],[5302,5303]],"465350":[[6394,6393],[6394,6394],[6394,6395]],"687773":[[7367,7629]]}},"1227":{"M":15760587,"R":11910,"cells":{"1":[[2864,5503],[2167,7273]],"1025":[[3970,3970],[3970,3971],[3970,3972]],"1041":[[3747,4380],[3417,4803],[3089,5313]],"17425":[[4052,4051],[4052,4052]],"17433":[[4061,4763],[3220,6007],[3204,6037]],"25625":[[4399,4398],[4399,4399],[4399,4400]],"25657":[[3289,6178],[3116,6521],[2363,8599]],"58425":[[4508,4508],[4508,4509],[4508,4510]],"58681":[[4650,4930],[4297,5335],[4156,5516]],"202951":[[6566,7201]],"220375":[[7017,7017]],"220887":[[7092,7273],[7059,7307],[6959,7412]],"320825":[[4788,4788],[4788,4789],[4788,4790]],"320889":[[4554,6178],[4061,6928],[3853,7302]],"334278":[[6199,7060],[5147,8503],[4297,10185]],"371054":[[5646,6598],[5134,7256],[5122,7273]],"375150":[[6104,6103],[6104,6104],[6104,6105]],"386425":[[5305,5304],[5305,5305],[5305,5306]],"386427":[[5350,5624],[5098,5902],[4447,6766]],"388474":[[5503,5728],[5391,5847]],"388475":[[5486,5485],[5486,5486],[5486,5487]],"465350":[[6616,6616],[6616,6617],[6616,6618]],"687773":[[7600,7918]]}}};
const ordered=[1,1025,1041,17425,17433,25625,25657,58425,58681,320825,320889,386425,386427,388475,388474,387450,387434,371050,371054,375150,375142,366950,366918,334150,334278,465350,465094,202950,202951,203975,203991,220375,220887,745175,745111,679575,679583,687775,687773,685725,685757,718525];
const lab=Array.from({length:20},(_,i)=>+(i>=10));
function raw(orders,P){return orders.reduce((s,m,i)=>s|((Math.floor(P/m)&1)<<i),0);}
function orderData(r,M,W){
 const ff=F.map(([a,b,d])=>[a,b,r===297?d:12*(a-b)-d]);
 const lower=ff.map(([a,b,d])=>(a*M+d)/b);
 if(lower.some(m=>!Number.isInteger(m)||m%1536!==r))throw Error("progression");
 const orders=[...lower,...lower.map(m=>m+12)];
 const ev=[[0,0],[(W+1)*D,0]];
 for(const [a,b,d] of ff)for(const g of [0,12])for(let j=1;j<=W+1;j++){
  const X=j*a*D/b,Y=j*(d+b*g)*D/b;
  if(!Number.isInteger(X)||!Number.isInteger(Y))throw Error("rational scale");
  ev.push([X,Y]);
 }
 ev.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 for(let i=1;i<ev.length;i++)if((ev[i][0]-ev[i-1][0])*M+ev[i][1]-ev[i-1][1]<0)
  throw Error("not past slope stabilization");
 const seen=new Map();
 for(let i=0;i<ev.length-1;i++){
  const [X,Y]=ev[i],[V,Z]=ev[i+1];
  const P=(X*M+Y)/D,H=(V*M+Z)/D;
  if(P>=H||P>=(W+1)*M)continue;
  if(!Number.isSafeInteger(P)||!Number.isSafeInteger(H))throw Error("not exact");
  const q=raw(orders,P);if(q!==0&&q!==U)
    seen.set(q,Math.max(seen.get(q)||0,H-P));
 }
 return {orders,seen};
}
function solve(rows,label,depth){
 const mask=rows.map(v=>v[0]), m=new Map(), pop=x=>{let a=0;for(;x;x&=x-1)a++;return a;};
 const labels=Array.from(new Set(label)), targets=labels.map(t=>label.reduce((s,x,i)=>s|((x===t?1:0)<<i),0));
 let covered=0;
 const winner=(A,C)=>{const B=A|C;return targets.some(t=>(B&t)===B);};
 const go=(A,C,d)=>{
  if(winner(A,C))return true;
  if(!d)return false;
  const key=(A+C*(1<<20))*16+d;
  if(m.has(key))return m.get(key)>=0;
  const B=A|C, opts=[];
  for(let i=0;i<mask.length;i++){let q=mask[i],r=U^q;if(!(B&q)||!(B&r))continue;let w=pop((A&r)|C&q),v=pop((A&q)|C&r);opts.push([i,Math.max(w,v)]);}
  opts.sort((a,b)=>a[1]-b[1]); 
  for(const [i] of opts){let q=mask[i],r=U^q;if(go(A&q,(A&r)|(C&q),d-1)&&go(A&r,(A&q)|(C&r),d-1)){m.set(key,i);return true;}}
  m.set(key,-1);return false;
 };
 const result=go(U,0,depth), uses={};
 if(result) {function visit(A,C,d,old){if(winner(A,C))return;const i=m.get((A+C*(1<<20))*16+d),q=mask[i],r=U^q,n=(old[i]||0)+1;uses[i]=Math.max(uses[i]||0,n);const step={...old,[i]:n};visit(A&q,(A&r)|(C&q),d-1,step);visit(A&r,(A&q)|(C&r),d-1,step)}visit(U,0,depth,{});}
 return [result,m.size,uses];
}
for(const r of [297,1227]){
 const {M,R,cells}=witnesses[r],{orders,seen}=orderData(r,M,3);
 if(seen.size!==42||solve([...seen],lab,7)[0])throw Error("three-wrap lower bound");
 const products=new Set(), physical=ordered.filter(q=>cells[q]).map(q=>{const cc=cells[q];
  q=+q;
  for(const [x,y] of cc){
   const P=x*y;if(products.has(P)||P>=4*M||x>R||y>R||R>=M||raw(orders,P)!==q)
    throw Error("literal crop");
   products.add(P);
  }
  return [q,cc.length];
 });
 const result=solve(physical,Array.from({length:20},(_,i)=>i),8);
 if(!result[0]||Object.entries(result[2]).some(([i,n])=>n>physical[i][1]))
  throw Error("missing physical repetitions");
 if(((raw(orders,3*M-1)>>9)^(raw(orders,3*M-1)>>19))&1)
  throw Error("largest pair");
 console.log(r,R,result[0]);
}
```
