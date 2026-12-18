# When a Shiu pulse block pays for a right-diagonal reset

This connects the [punctured Pascal prefix lower bound](https://github.com/eliottcassidy2000/abstract-structures/blob/9176cdab8bda06c7678592571878c5619867cec1/abstract-concepts/gilbreath-shiu-prime-runs-punctured-pascal-driver-mass.md) to the [strict-fold exact-modulus test](./gilbreath-left-column-infinite-strict-fold-two-read-reset.md). Unlike the latter's fixed left columns, this takes the next *actual consecutive prime* at a moving right endpoint.

Suppose a residue switch follows L same-residue half-gaps (even half-gap parity). At t endpoints after the switch let x be the incoming next-prime half-gap. At any R≤L+t, put

    B(R,t) = #{0≤j≤R : (j & t)=t}.

If B(R,t)>x, a true strict reflection D>u occurs by row R. Otherwise every gate through R subtracts its driver without reflection, so the nonnegative remaining height is x−ΣD_j; each odd driver costs at least one, and the Pascal count lower bounds their number. At the first strict reflection the corresponding two adjacent mod-M reads isolate the moving height exactly when M>max(u,D−u) and M≠2(D−u), with the original driver fixed. For example at 509→521 the parity test promises a strict fold by row 6; the exact array reaches driver 1 and moving height 0 at row 4. At 521→523 the same pulse's halo certifies row 3; the actual row 0 has driver 6 and input 1, so modulus 6 suffices there despite the absence of a unit gate.

Through 3,000,000, restricting to L≥4 and t≤L with both endpoints verified, the parity promise B>x covers **2,314** appends. Its largest promised row is 11, and the largest true first strict-fold row in that subset is 5. The smallest valid modulus at that first fold is at most 39. Only 99 of those first folds are the old unit gate. This condition does not have all endpoints in its scope, does not control the final apex, and does not claim infinite occurrence of the joint small-next-gap condition. The useful unproved target is a next-half-gap upper bound after long congruent-prime runs, rather than more standalone parity mass.

```js

const N=3_000_000, S=new Uint8Array(N+1),P=[];
for(let p=2;p<=N;p++)if(!S[p]){if(p>2)P.push(p);if(p*p<=N)for(let j=p*p;j<=N;j+=p)S[j]=1;}
const H=P.slice(1).map((p,i)=>(p-P[i])/2), stats={}, witnesses=[];
let last=-1,L=0;
for(let i=0;i<H.length-1;i++){
 if(H[i]&1){L=i-last-1;last=i;}
 const t=i-last,x=H[i+1];if(last<0||L<4||t>L||L+t>i)continue;
 let count=0,r=-1;
 for(let j=0;j<=L+t;j++)if((j&t)===t&&++count>x){r=j;break;}
 if(r<0)continue;
 let y=x,j=0,U=Array.from({length:r+1},(_,k)=>H[i-k]),G=Math.max(x,...U);
 for(;j<=r;j++){if(U[0]>y)break;y-=U[0];for(let k=0;k<r-j;k++)U[k]=Math.abs(U[k+1]-U[k]);}
 if(j>r)throw Error([P[i+1],r]);
 const D=U[0],d=D-y;let M=Math.max(y,d)+1;if(M===2*d)M++;
 if(M>G+2)throw Error("budget");
 const z=stats[t]??(stats[t]=[0,0,0,0,0]);z[0]++;z[1]=Math.max(z[1],r);z[2]=Math.max(z[2],j);z[3]=Math.max(z[3],M);z[4]+=+(y===0&&D===1);
 if(witnesses.length<5||r>=22)witnesses.push([P[i+1],P[i+2],L,t,x,r,j,y,D,M]);
}
console.log({stats,witnesses});

```
