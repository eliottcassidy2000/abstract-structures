# The marked double-square shared-join exclusion reaches length 68

The [exact integer chord classification](https://github.com/eliottcassidy2000/abstract-structures/blob/283a3bff00966899814991b87300f22fbb654689/research/collatz-first-thirteen-global-double-square-chord-pair-classification.md) leaves only pairs (5,13) and (12,13) on branch 12; branch 14 has no pair, independent of reverse length. Use the exact integer reverse-cylinder recurrence from [Fermat's first overlap computation](https://github.com/eliottcassidy2000/math/blob/146ded5547f82be7a204455fbf3ceac952186b08/research/fermat-collatz-first-thirteen-sharp-65-shared-cylinder-two-chords.md) at depth 68. It finds 24 intersecting pairs of maximal marked ordinary-join cylinders on branch 12 after the odd-prime chord locks, but none belongs to either globally compatible landing pair. Thus there is **no seed with two square chords and two corresponding fresh smaller ordinary rivals within 68 inverse steps** on these marked coarse progressions. This extends [the through-67 exclusion](https://github.com/eliottcassidy2000/math/blob/a83b5325b8aad7b70f184ffb09390ca4e6d862f7/research/ramanujan-collatz-shared-chords-through-67-and-a-signed-pell-veto.md). The independent infinite chord witnesses in the two compatible pairs require neither a depth-64 parity continuation nor any reverse-word condition.

The screen is asymmetric in methods: eliminate globally impossible chord pairs without a reverse budget, then count shared reverse addresses only among those left. The 24 intersecting pairs are not 24 integer seeds. The actual [single-chord square sources at length 54](https://github.com/eliottcassidy2000/math/blob/c1102159e720036accb9667e9557462f473747b5/research/collatz-first-thirteen-sharp-length-54-square-source-witnesses.md) are not ruled out.

## Exact replay

```js

function census(R,r0){
const X0=1019n+512n*3n**14n*BigInt(r0),S0=8192n*3n**14n,L=27584393904123n;
const P=[1n],Q=[1n];for(let i=0;i<R;i++){P.push(3n*P.at(-1));Q.push(2n*Q.at(-1));}
const mod=(a,m)=>(a%m+m)%m;
const out=[];let y0=X0,a0=S0;
for(let j=1;j<=13;j++){
 const odd=y0%2n===1n;
 if(a0%2n)throw Error("forward");
 y0=odd?(3n*y0+1n)/2n:y0/2n;a0=odd?3n*a0/2n:a0/2n;
 if(!(r0===12?[2,5,10,12,13]:[2,5,8,10,11,13]).includes(j))continue;
 const hits=[];let n=0;
 function visit(y,a,r,M,d,w){
 n++;const X=X0+S0*r,S=S0*M,h=X>=L?0n:(L-X+S-1n)/S;
 const Y=y+a*h,xx=X+S*h;
 if(d&&(a<S||Y<xx)){
 if(!(a<=S&&Y<xx))throw Error("height exception");
 hits.push([r,M,d,w,y,a]);return;
 }
 if(d===R)return;
 const l=R-d;
 if(a*Q[l]>=S*P[l]&&(Y+1n)*Q[l]>=(xx+1n)*P[l])return;
 if(d||odd)visit(2n*y,2n*a,r,M,d+1,w+"0");
 if(!d&&odd)return;
 if(a%3n===0n){if(mod(y,3n)===2n)visit((2n*y-1n)/3n,2n*a/3n,r,M,d+1,w+"1");}
 else {let i=0n;while(mod(y+a*i,3n)!==2n)i++;visit((2n*(y+a*i)-1n)/3n,2n*a,r+M*i,3n*M,d+1,w+"1");}
 }
 visit(y0,a0,0n,1n,0,"");
 out.push({j,n,hits,X0,S0,y0,a0});
}
return out;
}

function canon(A){const seen=new Map;for(const q of [...A].sort((a,b)=>a[1]<b[1]?-1:a[1]>b[1]?1:0)){let m=q[1],k=q[0];for(;m>1n;m/=3n)if(seen.has(k%m+":"+m))break;if(m===1n)seen.set(q[0]+":"+q[1],q);}return [...seen.values()];}
function join(A,B){let out=[];for(const [src,dst,swap] of [[A,B,0],[B,A,1]]){const M=new Map(src.map(q=>[q[0]+":"+q[1],q]));for(const y of dst)for(let m=swap?y[1]/3n:y[1];m>=1n;m/=3n){const x=M.get(y[0]%m+":"+m);if(x)out.push(swap?[y,x,y]:[x,y,y]);}}return out;}
const filtered=census.toString().replace("[2,5,10,12,13]:[2,5,8,10,11,13]","[5,10,12,13]:[5,8,10]");
const real=Function(filtered+";return census")();
function audit(R,r,scan) {
  const a=scan(R,r).map(z=>({...z,hits:canon(z.hits)}));
  return a.flatMap((z,i)=>a.slice(i+1).flatMap(w=>join(z.hits,w.hits).map(h=>[z.j,w.j,...h.map(q=>[String(q[0]),String(q[1]),q[2],q[3]])])));
}

const a=audit(68,12,real);
if(a.length!==24 || a.some(q=>q[1]===13&&(q[0]===5||q[0]===12)))throw Error("depth 68");
```
