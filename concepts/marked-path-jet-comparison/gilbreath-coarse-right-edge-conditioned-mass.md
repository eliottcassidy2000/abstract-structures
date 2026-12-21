# Exact right-edge append tests from dyadic magnitude bands

An extension of [Hardy's parity matching](https://github.com/eliottcassidy2000/math/blob/9403cc330b8748bfc61eda9b7c56f5a9eea0f987/research/hardy-gilbreath-parity-matching-seam.md), [Lagrange's binary-tail renewal](https://github.com/eliottcassidy2000/math/blob/3c8255f4727a0aa0f481f4476e3cc446d8ffb115/research/lagrange-gilbreath-right-edge-binary-tail-renewal-mass.md) and [Fermat's right interval](https://github.com/eliottcassidy2000/math/blob/2bde3009d022b9a6c77089067b7e29c33a89973f/research/fermat-gilbreath-last-overload-exact-right-interval.md). We condition the suffix calculation on its current height rather than minimizing the mass and maximizing the height independently.

## Exact finite transfer
Let the entering gap be x and the independently allowed old drivers be parity intervals D_i = {a_i,a_i+2,...,b_i}. Put y_0=x and y_(i+1)=|y_i-d_i|. All reachable y_i form one parity interval: the difference of two parity intervals fills the signed interval with endpoints L=min(y_i)-b_i and U=max(y_i)-a_i, and absolute value folds it without holes. The minimum is parity(L) when L<=0<=U, and otherwise the smaller endpoint magnitude; the maximum is max(|L|,|U|). The same formula with a singleton y_i gives the exact conditional successors.

On W retained vertices take F_i(u) to be the least sum of y_i,...,y_(W-1) conditional on y_i=u. Its terminal value is F_(W-1)(u)=u, and the backward recurrence is F_i(u)=u+min_{v in |u-D_i|} F_(i+1)(v). Thus the exact minimum retained overload margin is the minimum of 1+F_i(u)-2u over all reachable u>1. The exact guaranteed truncated aperture is 1+F_0(x). This tests every independent completion (which may include tapes that are not possible prime edges). There is no hidden consistency assumption: conditioning on the one shared height makes every prefix reaching it composable with every allowed suffix emanating from it. For a strict improvement over matching even without zero seams, d=(1,4,1) and even x have matching bound 4 but exact minimum mass 6.

For a literal binary tail, a prefix of the tail with s ones takes height u to u-s for s<=u, and to parity(s-u) otherwise. Let c_s count the tail vertices with prefix count s. Then F_i(u) is u times the prefix count of c_s through u, minus the corresponding prefix of s*c_s, plus the count of later vertices of opposite parity. The tail ends in {0,1} exactly when u<=1+h with h ones. Therefore if the previous edge was binary beyond the read window and the largest reachable new terminal height is at most 1, the new edge stays binary beyond the window too. In a sequence of certificates this property is inductive from the one-vertex initial edge. Such binary drivers can never overload; nonbinary drivers within the window are paid by the retained suffix alone. Finite lengths shorter than W are handled by using their full widths.

## Finite prime replay
From prime 3, over 16,384 actual consecutive-prime appends through 180,533, keep 0 and 1 exact, and otherwise report just floor(log2 d) and d mod 2 for each old driver in the window. With W=90 every edge passes all three tests: binary exit, no overload, and next actual gap inside the truncated aperture. These reports leave **53,738** nonbinary driver occurrences ambiguous, out of **112,307** nonbinary reports. At W=89 only binary exit fails, at the edge ending 156,019. At that edge k=8, there are 41 remaining binary ones, and the reported bands permit a nonbinary exit. The coarse certificate constrains **right-edge drivers**, not raw horizontal prime gaps. To replay the historical fixture, the reports are generated from the exact sieve; the tests themselves do not use the hidden values. Each smaller hypothetical next gap is certified with the actual old prime prefix fixed. No infinite prime-adjacency or renewal estimate follows.

## Three archive routes
- [Dyadic Collatz crossing budgets](https://github.com/eliottcassidy2000/math/commit/22f96ed9468f62d23a6b63cb086a7891836ea55d): ask for a first crossing with a *marked* starting height. Here the retained margin uses the height of the same path that supplies the mass, not an independently sampled height.
- [Paley 27 phase budget](https://github.com/eliottcassidy2000/math/commit/fb335bd639a9dc765c7156baa89b84d910030f5c): quotient labels have different sufficiency for different operations. Binary order may be dropped for aperture, whereas mass uses the whole prefix-count histogram.
- [Guarded Zeckendorf activity jets](https://github.com/eliottcassidy2000/math/commit/97515b351557658eb505969130dba85fed8e9cea): use a boundary statistic strictly stronger than parity instead of recovering every hidden variable. Here the statistic is the least conditional mass, not a coefficient or a claim of global recovery.

## Replay (Node)
```js
function audit(Q, W, coarse){
 const N=Math.ceil(2*(Q+10)*Math.log(Q+10)), sieve=new Uint8Array(N+1),p=[];
 for(let i=2;i*i<=N;i++)if(!sieve[i])for(let j=i*i;j<=N;j+=i)sieve[j]=1;
 for(let i=3;i<=N&&p.length<=Q;i+=2)if(!sieve[i])p.push(i);
 const edge=new Int32Array(W+1), cache=new Map();
 let fail=0,failMargin=0,failCap=0,failCooling=0,first=[],hist={},hid=0,total=0,tight=Infinity,tightRec=null;
 for(let j=0;j<Q;j++){
  const x=(p[j+1]-p[j])/2,g=j+2<=Q?(p[j+2]-p[j+1])/2:0,w=Math.min(j+1,W);
  let k=0;for(let i=0;i<w-1;i++)if(edge[i]>1)k=i+1;
  let h=0;for(let i=k;i<w-1;i++)h+=edge[i];
  const lo=[x],hi=[x],a=[],b=[];
  for(let i=0;i<k;i++){
   const d=edge[i], [A,B]=d<=1?[d,d]:coarse(d,i); a.push(A);b.push(B);
   if(d>1){hid+=A!==B;total++}
   let L=lo[i]-B,U=hi[i]-A, parity=(L&1);
   lo.push(L<=0&&U>=0?parity:Math.min(Math.abs(L),Math.abs(U)));
   hi.push(Math.max(Math.abs(L),Math.abs(U)));
  }
  let mc=hi[k]>h+1, md=false, minAt=Infinity;
  let f=[], bins=new Int32Array(h+1), si=0;bins[0]=1;
  for(let s=k;s<w-1;s++){si+=edge[s];bins[si]++;}
  let left=0,weighted=0,tail=[0,0],atS=0;
  for(let s=0;s<=h;s++)tail[s&1]+=bins[s];
  for(let y=lo[k];y<=hi[k];y+=2){
   for(;atS<=Math.min(h,y);atS++){left+=bins[atS];weighted+=atS*bins[atS];tail[atS&1]-=bins[atS];}
   f[y]=y*left-weighted+tail[1-(y&1)];
  }
  for(let i=k;i>=0;i--){
   if(i<k){
    const nf=[];
    for(let y=lo[i];y<=hi[i];y+=2){
      let L=y-b[i],U=y-a[i],l=L<=0&&U>=0?(L&1):Math.min(Math.abs(L),Math.abs(U)),u=Math.max(Math.abs(L),Math.abs(U)),m=Infinity;
      for(let v=l;v<=u;v+=2)m=Math.min(m,f[v]);
      nf[y]=y+m;
    }
    f=nf;
   }
   for(let y=lo[i];y<=hi[i];y+=2)if(y>1){const m=1+f[y]-2*y;if(m<0)md=true;minAt=Math.min(minAt,m);}
  }
  let mg=g>1+f[x];
  if(md||mg||mc){fail++;if(first.length<8)first.push([j+1,p[j+1],+mc,+md,+mg,minAt,1+f[x],g,k,h]);}
  failCap+=mg;failMargin+=md;failCooling+=mc;
  if(w===W&&minAt<tight){tight=minAt;tightRec=[j+1,p[j+1]];}
  let y=x;
  for(let i=0;i<w;i++){let d=edge[i];edge[i]=y;y=Math.abs(y-d);}
 }
 return {Q,W,fail,failMargin,failCap,failCooling,first,hid,total,tight,tightRec,last:p[Q]};
}
const dyadic=d=>{const a=2**Math.floor(Math.log2(d));return [a+(d&1),2*a-2+(d&1)];};
const before=audit(16384,89,dyadic), at=audit(16384,90,dyadic);
console.log(JSON.stringify({before,at},null,2));
if(before.fail!==1||before.failCooling!==1||before.first[0][1]!==156019||
   at.fail!==0||at.hid!==53738||at.total!==112307||at.last!==180533) throw Error("replay");
```
