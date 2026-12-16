# Exact product cap with a freely chosen fresh XOR reserve

Retain the original fourteen T=1373 minus-board reads, and use ten fresh reads that must include a nondegenerate XOR triangle and bring the twenty codewords to minimum distance five. The smallest possible largest **fresh** product is **285062290626636442777**. The original fourteen may not be used in the reserve. The square side remains 17917453517.

The [24-read theorem](https://github.com/eliottcassidy2000/math/blob/885c4bd523f685b817c1b01593175cee19510308/research/collatz-two-error-bank-fresh-xor-optimal-twenty-four.md) minimizes the number of reads. This optimizes a second objective and compares it to the [23-read no-reserve product cap](https://github.com/eliottcassidy2000/abstract-structures/blob/906c6a1f24e145a782010369fcd27284625046a5/abstract-concepts/collatz-nine-displaced-reads-exact-product-cap.md), which is *higher*, 287593994427270674130.

The full-square quotient sweep shows that a nondegenerate XOR triangle touches at most two of the first nine twin labels, and at each touched label it pays exactly two distinctions. There are 234 candidate triples touching two labels. With seven other reads and a two-distinction ceiling on each, both touched labels must be finished by the triangle and each of the other seven labels must be met twice. Enumerate the possible triangles, carry their exact pair deficits forward, and solve the remaining degree-two problem, allowing quotient-word reuse as a relaxation. This gives the exact integer-word floor 285062290626636442755. No other word enters within the next 21 values. Lucas certificates and a complete divisor check rule out every product from this floor through floor+21 in the square. The ten listed literal pairs attain floor+22, including the first three as the reserve; the 190 pair distances are checked.

```js
const a=[164n,184n,84n,124n,94n,144n,104n,129n,59n,64n], w=[1,2,1,1,2,1,2,2,2,1];
const v=6144n*1373n+1n,U=2124n*v-895n,N=U*v;
const mod=(x,p)=>(x%p+p)%p;
const M=a.map(c=>(c*N-mod(c*1229n-4n*1227n,6144n))/4n); M.push(...M.map(x=>x+12n));
const B=U*U, bit=P=>M.reduce((s,m,i)=>s|(Number(P/m&1n)<<i),0);
const L=[1n,B+1n]; for(const m of M)for(let h=1n;h*m<=B;h++)L.push(h*m);
const F=[...new Set(L)].sort((i,j)=>i<j?-1:i>j?1:0), C=new Map(), intervals=[];
for(let i=0;i+1<F.length;i++){
const lo=F[i],hi=F[i+1]-1n;
if(hi<1n)continue; const b=bit(lo); intervals.push({b,lo,hi});
}
const base=[[3612,0],[4032,0],[5704,0],[6016,-376],[6136,0],[6192,-387],[7176,0],[7224,0],[7316,0],[7316,-165],[7488,0],[7544,0],[7708,0],[7708,25]].map(([y,d])=>BigInt(y)*N/4n+BigInt(d));
const W=base.map(bit),E=[];
for(let i=0;i<20;i++)for(let j=0;j<i;j++){let h=W.filter(b=>((b>>i^b>>j)&1)).length;if(h<5)E.push([i,j,h]);}
const sup=(b,E)=>E.reduce((m,[i,j,h],k)=>m|(((b>>i^b>>j)&1)<<k),0);
const size=x=>{let k=0;for(;x;x&=x-1)k++;return k};

const full=[];
for(const o of intervals){const old=(o.b^(o.b>>10))&511;if(size(old)===2)full.push({...o,old,m:sup(o.b,E),e:[...Array(9).keys()].filter(i=>old>>i&1)});}
const u0=(1<<E.length)-1,v0=E.reduce((m,e,k)=>m|(e[2]===3?1<<k:0),0);
function opt(cap,T){
const D=full.filter(o=>o.lo<=cap),memo=new Set(),by=Array.from({length:9},(_,i)=>D.map((o,j)=>o.old>>i&1?j:-1).filter(j=>j>=0));
function go(X,Y,u,v){
if(X===511)return u?null:[];
const key=[X,Y,u,v].join(",");if(memo.has(key))return null;
let A=null,k=-1;
for(let i=0;i<9;i++)if(!(X>>i&1)){
 const L=by[i].filter(j=>!(D[j].old&X));if(!L.length)return null;
 let n=L.length*(Y>>i&1?1:L.length);
 if(A===null||n<A.length*(Y>>k&1?1:A.length)){A=L;k=i;}
}
const one=(j,x,y,u,v)=>{const m=D[j].old, n=D[j].m;return [x|(y&m),y|m,(u&~n)|(v&n),v&~n];};
for(let z=0;z<A.length;z++){
const j=A[z],V=one(j,X,Y,u,v);
if(Y>>k&1){const w=go(...V);if(w)return [j,...w];}
else for(let zz=z;zz<A.length;zz++){const l=A[zz];if(D[l].old&V[0])continue;const w=go(...one(l,...V));if(w)return [j,l,...w];}
}
memo.add(key);return null;
}
let u=u0,v=v0,mask=0;for(const o of T){const m=sup(o.b,E);[u,v]=[(u&~m)|(v&m),v&~m];mask|=(o.b^(o.b>>10))&511;}const w=go(mask,mask,u,v);return w?.map(j=>D[j])??null;
}

const first=new Map();for(const q of intervals)if(!first.has(q.b))first.set(q.b,q.lo);
const T=[];
for(const [x,u] of first)for(const [y,v] of first)if(x<y){
 const z=x^y,w=first.get(z);
 if(z<=y||w===undefined||!(x&y)||!(x&~y)||!(~x&y)||!((~x&~y)&1048575))continue;
 const n=size((x^(x>>10)|y^(y>>10))&511);
 if(n>2)throw Error('three repaired twins');
 if(n===2)T.push([{b:x,lo:u},{b:y,lo:v},{b:z,lo:w}]);
}
const cut=285062290626636442755n;
function fit(B){return T.some(A=>A.every(o=>o.lo<=B)&&opt(B,A));}
if(T.length!==234||fit(cut-1n)||!fit(cut)||intervals.filter(o=>o.lo>=cut&&o.lo<cut+22n).map(o=>o.lo).join()!==String(cut))throw Error('quotient cut');
const factors=[["3","3","5","11","41","157273","89309270893"],["2","2","3354953089","21241898401"],["17","53","316384340318131457"],["2","3","174337","272520358679489"],["7","23371","2977729","585166243"],["2","2","2","5","733","9722451931331393"],["3","28714403","3309167303329"],["2","157","9311","7307","13343651429"],["443","61","10548876535789381"],["2","2","3","3","3","13","71","2859659430065371"],["5","47","199","64217","138727","684239"],["2","7","11","425977","4345431408827"],["3","37","37","69408884983354381"],["2","2","2","2","173","8039","18433","694985323"],["23","41956667","295400314709"],["2","3","5","31","757","974213","415630129"],["73","3904962885296389627"],["2","2","19","641","5851512657579367"],["3","3","7","643","7037011296912697"],["2","17","977","76630187","111986689"],["5","5","503","25579","886233607003"],["2","2","2","3","5923","2005334364811163"]];
const cert={"1898867":["2",["2","17","55849"]],"1989517":["2",["2","2","3","29","5717"]],"2213837":["2",["2","2","41","13499"]],"2594503":["5",["2","3","3","144139"]],"2936737":["19",["2","2","2","2","2","3","3","3","3","11","103"]],"2977729":["7",["2","2","2","2","2","2","3","13","1193"]],"8445421":["2",["2","2","3","3","5","46919"]],"8658961":["17",["2","2","2","2","3","5","109","331"]],"10819489":["11",["2","2","2","2","2","3","43","2621"]],"10945057":["5",["2","2","2","2","2","3","23","4957"]],"13779793":["5",["2","2","2","2","3","3","13","17","433"]],"14357201":["6",["2","2","2","2","5","5","11","13","251"]],"28714403":["2",["2","14357201"]],"33374167":["12",["2","3","7","31","25633"]],"41956667":["2",["2","83","197","1283"]],"76630187":["2",["2","17","461","4889"]],"97527707":["2",["2","1657","29429"]],"111986689":["7",["2","2","2","2","2","2","2","2","2","2","2","3","11","1657"]],"220915879":["6",["2","3","9631","3823"]],"328624823":["5",["2","2339","70249"]],"411773683":["3",["2","3","31","2213837"]],"415630129":["7",["2","2","2","2","3","8658961"]],"489834419":["2",["2","29","8445421"]],"585166243":["5",["2","3","97527707"]],"694985323":["2",["2","3","61","1898867"]],"1062576059":["2",["2","17","397","78721"]],"1456536451":["12",["2","3","5","5","37","67","3917"]],"3335912857":["10",["2","2","2","3","3","3","17","53","281","61"]],"3354953089":["7",["2","2","2","2","2","2","2","3","277","31541"]],"89309270893":["2",["2","2","3","223","33374167"]],"21241898401":["19",["2","2","2","2","2","3","5","5","23","384817"]],"316384340318131457":["3",["2","2","2","2","2","2","2","2","7","233","757741464971"]],"757741464971":["2",["2","5","7","7","7","220915879"]],"272520358679489":["3",["2","2","2","2","2","2","8693","489834419"]],"9722451931331393":["3",["2","2","2","2","2","2","11","41","317","1062576059"]],"3309167303329":["7",["2","2","2","2","2","3","37","3989","233551"]],"13343651429":["2",["2","2","3335912857"]],"10548876535789381":["2",["2","2","3","5","47","11383","328624823"]],"2859659430065371":["3",["2","3","3","5","2936737","10819489"]],"4345431408827":["2",["2","19","114353458127"]],"114353458127":["5",["2","29","991","1989517"]],"69408884983354381":["6",["2","2","3","3","3","5","17","29","179","1456536451"]],"295400314709":["2",["2","2","199","593","625811"]],"3904962885296389627":["2",["2","3","30223","21534167605777"]],"21534167605777":["10",["2","2","2","2","3","7","563","967","117721"]],"5851512657579367":["3",["2","3","3","3","19","149","14753","2594503"]],"7037011296912697":["5",["2","2","2","3","11","19","3407","411773683"]],"886233607003":["2",["2","3","3","3","3","397","13779793"]],"2005334364811163":["2",["2","7","11","151","7879","10945057"]]};
const gcd=(a,b)=>b?gcd(b,a%b):a;
function pow(u,e,m){let z=1n;for(;e;e>>=1n,u=u*u%m)if(e&1n)z=z*u%m;return z;}
function prime(p){
 if(p<1000000n){if(p<2n)return false;for(let d=2n;d*d<=p;d++)if(p%d===0n)return false;return true;}
 if(!cert[p])return false;const [a,L]=cert[p],F=L.map(BigInt),w=BigInt(a);
 return F.reduce((q,t)=>q*t,1n)===p-1n&&pow(w,p-1n,p)===1n&&F.every(q=>prime(q)&&gcd(pow(w,(p-1n)/q,p)+p-1n,p)===1n);
}
for(let i=0;i<22;i++){
 const k=cut+BigInt(i),L=factors[i].map(BigInt),D=[1n];
 if(L.reduce((q,p)=>q*p,1n)!==k||!L.every(prime))throw Error('factor cert');
 for(const p of L)D.push(...D.map(q=>p*q));
 if(D.some(q=>q<=U&&k/q<=U))throw Error('earlier physical point');
}
const pairs=[["9046706272","11386059592"],["12705512990","16493990936"],["4181374942","10663529774"],["10424440310","13092816634"],["10448588079","13062557779"],["15844304676","12124684534"],["16516891523","17258834099"],["15665436797","13758627063"],["17875977587","15828294610"],["17694619380","15990524216"]];
const add=pairs.map(L=>{const [x,y]=L.map(BigInt);if(x<1n||y<1n||x>U||y>U)throw Error('physical');return x*y;});
const [x,y,z]=add.map(bit);
if((x^y)!==z||!(x&y)||!(x&~y)||!(~x&y)||!((~x&~y)&1048575))throw Error('reserve');
const all=base.concat(add);if(new Set(all).size!==24||add.reduce((a,b)=>a>b?a:b)!==cut+22n)throw Error('cap');
let d=24;for(let i=0;i<20;i++)for(let j=0;j<i;j++)d=Math.min(d,all.filter(p=>(p/M[i]^p/M[j])&1n).length);
if(d!==5)throw Error('distance');
```

This finite comparison is about largest added product, not minimum square side or Collatz convergence.
