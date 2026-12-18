# Genuine consecutive-prime cooling rebounds at the four depth-118 horizons

The [depth-118 synthetic minimax board](https://github.com/eliottcassidy2000/abstract-structures/blob/5b543d722de209b02df87d46ec3e1aa5c8bba0dc/abstract-concepts/gilbreath-depth118-global-joint-cooling-minimax-and-reflection-kernel.md) appends marks five through eight after an old list of 118 half-gaps. It does not give a genuine prime instance. The corresponding actual test uses **every block of 127 consecutive odd primes through 30,000,000**, and reads the integer apices of its nested half-gap prefixes of lengths 123,124,125,126. Let C mean apex ≤1 and H mean apex >1. Keep the same start prime for all four reads.

There are **1,857,732** complete blocks. **110** have C,H at the first two lengths. Every one of those 110 is already C at length 125, at the very next append, and **67** remain C at 126. The earliest C,H,C,C block starts at **3,824,231** and ends at **3,826,187**. Its apices are (1,2,1,0). The sharp largest depth-124 half-height among the 110 is **21**, reached by a C,H,C,C block from **20,829,181** through **20,831,593**. Its last five primes are 20,831,299; 20,831,323; 20,831,533; 20,831,557; 20,831,593 and its four apices are **(1,21,0,1)**. The last two half-gaps are only **(12,18)**. Thus even genuine prime cooling is not forward-invariant, and the huge synthetic next-gap costs cannot be transferred merely from the four-symbol profile.

A genuine block with the smallest possible max of its last two half-gaps has last two half-gaps (2,1), apices (0,2,1,1), and ends at **17,984,299**. The maximum cannot be one: the last two gaps would then both be 2, yielding three primes >3 with consecutive offsets 0,2,4, impossible mod 3. This sharp lower bound uses actual prime arithmetic rather than parity alone.

## Exact scope and replay

Counts by the four-bit indicator of C, indexed from 0000 to 1111 in binary order:

    40,12,0,60,3,0,0,20,0,0,43,67,40,6,42,1857399

Rolling right-edge update: append half-gap g as the first entry, then at each depth replace the running value with the absolute difference against the *previous* right-edge entry at that depth. Just four past vectors at heights 122 through 125 suffice to compare nested prefixes with the same start. The three witnesses were also replayed by explicitly differencing the complete finite triangles. This scans actual consecutive primes but **does not** test the leading wall from the distinguished prime 2 or establish a uniform immediate-return theorem.

```js
const limit=30000000,C=new Uint8Array(limit+1),d=new Int32Array(126),P=[],H=[];
for(let p=3;p*p<=limit;p+=2)if(!C[p])for(let i=p*p;i<=limit;i+=2*p)C[i]=1;
let last=0;const counts=Array(16).fill(0),rebound=Array(1000).fill(0),rows=[],byStart={},seventh=Array(500).fill(0),eighth=Array(500).fill(0);let amax=0,best=null,small=null,hotMax=0,first=null;
for(let p=3;p<=limit;p+=2)if(!C[p]){
 P.push(p);const n=P.length-1;if(last===0){last=p;continue;}
 let v=(p-last)/2;last=p;
 for(let i=0,j=Math.min(n,126);i<j;i++){const u=d[i];d[i]=v;v=Math.abs(v-u);}
 H[n&3]=[d[122],d[123],d[124],d[125]];
 if(n<126)continue;
 const h=[H[(n-3)&3][0],H[(n-2)&3][1],H[(n-1)&3][2],H[n&3][3]];
 const m=h.reduce((s,x)=>2*s+Number(x<=1),0);
 counts[m]++;
 if((m&12)===8&&h[1]>hotMax){hotMax=h[1];}
 if(m!==11)continue;
 const g=(p-P[n-1])/2,f=(P[n-1]-P[n-2])/2;
 seventh[f]++;eighth[g]++;rebound[h[1]]++;
 if(!first)first=[n,...h,f,g];
 if(h[1]>amax){amax=h[1];best=[n,...h,f,g];}
 if(!small || Math.max(f,g)<Math.max(small[5],small[6]))small=[n,...h,f,g];
}
const full=w=>{if(!w)return null;const [n]=w;const Q=P.slice(n-126,n+1),T=Q.slice(1).map((p,j)=>(p-Q[j])/2);
 function apex(a){while(a.length>1)a=a.slice(1).map((x,j)=>Math.abs(x-a[j]));return a[0];}
 const h=[123,124,125,126].map(k=>apex(T.slice(0,k)));if(String(h)!==String(w.slice(1,5)))throw Error("independent");
 return {first:Q[0],last:Q.at(-1),lastFive:Q.slice(-5),h,gaps:w.slice(5),n};
};
const witnesses=[full(first),full(best),full(small)];
if(String(counts)!=="40,12,0,60,3,0,0,20,0,0,43,67,40,6,42,1857399"||
   hotMax!==21||amax!==21||String(witnesses.map(w=>w.last))!=="3826187,20831593,17984299")
 throw Error("census");
console.log(witnesses);

```
