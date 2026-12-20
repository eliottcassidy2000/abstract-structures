# Cap-seven adjacency: exact tradeoff between number and largest prime

The [29 cap-seven words at lengths 9–14](https://github.com/eliottcassidy2000/math/blob/842889308550e3b3b9dbc92a580d7025e9515f76/research/littlewood-gilbreath-cap-seven-adjacency-prime-cutoffs.md) have an exact joint guard frontier. For each word, a point (p,k) means primes ≤p suffice, using k distinct odd guard primes. We count every phase used to certify an omitted site, not just the ones above some mandatory wheel. The primality of the selected marks is not certified.

- The actual length-nine shape `765154515673` has frontier **(37,11), (41,10)**. So all 11 odd primes through 37 are necessary there, as [Erdős found](https://github.com/eliottcassidy2000/math/blob/fe832e901e46fc03ecc4e1abc77b1a5cd558006a/research/erdos-gilbreath-cap-seven-adjacency-guard-exact-37.md), but raising the cutoff one prime saves a phase. No guard at any cutoff uses fewer than 10.
- The 10-transition palindrome `6515451545156` has **(37,11), (43,10), (47,9)**. It spends two fewer primes at the larger cutoff.
- The 14-transition extremal palindrome has **(43,13), (53,12)**.
- In total **15 of 29** words improve their phase count by raising the cutoff. Four have three frontier points; all others have one or two.

## Exact enumeration

Process one prime at a time; branch on skipping it or spending one allowable residue. The state is the uncovered mask and the prime cursor. An allowable class is one containing no mark. For a remaining prime the maximum possible savings over individual guards is max(0, largest current class cover−1). Summing this gives a valid upper bound on the total savings regardless of overlap, and so a lower bound on the number of phases still required. Equal states previously reached at lower cost can also be discarded.

When size is *unlimited*, any guard covering only one still-uncovered hole can be replaced by a fresh prime larger than the window. Thus optimize among primes with some multi-hole class below the span, and close every residual single with its own fresh prime. This gives an exact endpoint for the finite scan. The number beyond that endpoint cannot fall. No primality heuristic enters the calculation. The 10-prime certificate for the actual nine-run shape is
     
    (3,1),(5,2),(11,8),(13,8),(17,3),(19,6),(29,21),(31,18),(37,24),(41,2)
     
with (p,a) denoting a starting residue −a modulo p. This is one phase that guarantees adjacency on a marked hit, not the actual phase of the nine-run.

```js
const solve=function(w,C){
const Z=[0];for(let d of w)Z.push(Z.at(-1)+2*+d);const H=Array.from({length:Z.at(-1)/2-1},(_,j)=>2*j+2).filter(h=>!Z.includes(h)),F=(1n<<BigInt(H.length))-1n;
const n=x=>{let k=0;for(;x;x&=x-1n)k++;return k;};
const D=Array.from({length:(C??Z.at(-1))+1},(_,p)=>p).filter(p=>p>=3&&p%2&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,j)=>j+2).every(d=>p%d)).map(p=>{const M=new Map(),B=new Set(Z.map(x=>x%p));H.forEach((x,i)=>{let a=x%p;if(!B.has(a))M.set(a,(M.get(a)??0n)|(1n<<BigInt(i)));});return [p,[...M].filter(([a,m])=>C||n(m)>=2)];}).filter(x=>x[1].length).sort((a,b)=>Math.max(...b[1].map(x=>n(x[1])))-Math.max(...a[1].map(x=>n(x[1]))));
let best=C?H.length+1:H.length,ans=[],memo=new Map(),left=[];
function go(i,x,k,c){const rem=n(x);if((!C||!x)&&k+rem<best){best=k+rem;ans=c.slice();left=H.filter((_,j)=>x>>BigInt(j)&1n);}if(i===D.length)return;
 const key=x+":"+i;if((memo.get(key)??1e6)<=k)return;memo.set(key,k);
 let savings=0;for(let j=i;j<D.length;j++)savings+=Math.max(0,...D[j][1].map(([a,m])=>n(m&x)-1));
 if(k+rem-savings>=best||(C&&D.length-i<rem-savings))return;
 const [p,B]=D[i];for(const [a,m] of B)if(n(m&x)>(C?0:1)){c.push([p,a]);go(i+1,x&~m,k+1,c);c.pop();}go(i+1,x,k,c);
}
go(0,F,0,[]);return {w,holes:H.length,best,ans,left,nodes:memo.size};
};
const fronts={"376515451545":[[31,10]],"376515451567":[[37,11],[41,10]],"765154515451":[[31,10],[37,9]],"765154515673":[[37,11],[41,10]],"651545154515":[[31,9]],"515451545156":[[31,9]],"154515451567":[[31,10],[37,9]],"545154515673":[[31,10]],"724272427242":[[23,8]],"724272427246":[[29,9]],"242724272427":[[23,8]],"642724272427":[[29,9]],"3765154515451":[[37,10]],"3765154515673":[[37,11]],"7651545154515":[[37,10]],"6515451545156":[[37,11],[43,10],[47,9]],"5154515451567":[[37,10]],"1545154515673":[[37,10]],"7242724272427":[[31,9]],"37651545154515":[[37,11],[41,10]],"76515451545156":[[41,12],[43,11],[47,10]],"65154515451567":[[41,12],[43,11],[47,10]],"51545154515673":[[37,11],[41,10]],"376515451545156":[[41,12],[43,11]],"765154515451567":[[43,13],[47,12],[61,11]],"651545154515673":[[41,12],[43,11]],"3765154515451567":[[43,13],[47,12]],"7651545154515673":[[43,13],[47,12]],"37651545154515673":[[43,13],[53,12]]};
const prime=p=>Array.from({length:Math.floor(Math.sqrt(p))-1},(_,j)=>j+2).every(d=>p%d);
for(const [w,front] of Object.entries(fronts)){
 let [first]=front[0], [last,kmin]=front.at(-1), got=[],b=Infinity;
 if(solve(w,first-1).best<=solve(w,first-1).holes)throw Error("earlier guard");
 for(let p=first;p<=last;p++)if(prime(p)){
  const n=solve(w,p).best;if(n<b){got.push([p,n]);b=n;}
 }
 if(JSON.stringify(got)!==JSON.stringify(front)||solve(w).best!==kmin)throw Error(w);
}
console.log(Object.keys(fronts).length);
```
