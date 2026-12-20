# Two missing terminal gaps through Gilbreath row 8192
     
Freeze exact prior prime ancestry at 80,420,113. For *every* positive synthetic penultimate half-gap u from 1 through 4,064, at row 8,192 the output is 1 for every positive even final half-gap up to its own exact cutoff. The smallest cutoff is **4,070**, at u=2, so there is a common rectangle of **8,270,240** ordered pairs. Counting each larger cutoff separately gives **11,227,283,692** pairs in this tested u range. At u=4,064 the cutoff is 16,620,728. This extends the [row-129 two-gap fiber](https://github.com/eliottcassidy2000/math/blob/19ec8829b69bf0700d4f087478a6f020dce84dd5/research/weil-gilbreath-row129-two-terminal-gap-fiber.md) in depth, not to all penultimate gaps. Synthetic endpoints need not be prime.
     
For each u the intermediate right diagonal C is generated from the fixed ancestral diagonal D by C[0]=u and C[i+1]=|C[i]−D[i]|. Once the final gap g exceeds sum(C), its output is g−sum(C) with no reflection. On the even interval [2,sum(C)+1], each fold transports its exact minimum and maximum because a parity interval maps onto a parity interval. The replay verifies odd sum(C) and maximum 1 simultaneously in the stated range. Each cutoff is sharp, since the next even input gives 3.

```js
const old=(function(N){const isp=n=>{if(n<2||(!(n%2)&&n!==2))return false;for(let p=3;p*p<=n;p+=2)if(n%p===0)return false;return true};let P=[80420113];for(let n=P[0]-2;P.length<=N;n-=2)if(isp(n))P.push(n);P.reverse();let a=Uint8Array.from(P.slice(1),(p,i)=>(p-P[i])/2),L=[];for(let len=a.length;len;len--){L.push(a[len-1]);for(let i=0;i<len-1;i++)a[i]=Math.abs(a[i+1]-a[i]);}return {L,start:P[0]}})(8191);
const z=(function(D,N){let cnt=0,bad=[],max=0,min=Infinity,selected={},total=0, tail=D.reduce((a,b)=>a+b,0);for(let u=1;u<=tail+2;u++){
 let C=[u];for(let i=0;i<N-1;i++)C.push(Math.abs(C[i]-D[i]));
 let T=C.reduce((a,b)=>a+b,0), p=(T+1)&1, end=T+1,min0=p?1:2,lo=min0,hi=end;if(p)throw Error('terminal parity');
 for(let l of C){let m=Math.max(Math.abs(lo-l),Math.abs(hi-l)),n=l<lo?lo-l:l>hi?l-hi:(lo-l)&1;lo=n;hi=m;}
 if(hi===1){cnt++;total+=(end-min0)/2+1; if(end>max)max=end;if(end<min)min=end;}else if(bad.length<12)bad.push([u,hi]);
 if([1,2,91,92,tail,tail+1,tail+2].includes(u))selected[u]=[end,hi];
 }
 return {cnt,bad,max,min,total,tail,selected};})(old.L,8192);
if(old.start!==80272229||z.cnt!==4064||z.bad.length||z.min!==4070||z.max!==16620728||z.total!==11227283692||z.selected[2].join()!=="4070,1")throw Error("replay");
```

## Brier query model with *disjoint physical sites*

For the six-mask register (b,x,y) with xy=0 and physical support sizes 8,2,2, [Erdős's all-fault result](https://github.com/eliottcassidy2000/math/blob/main/research/erdos-brier-six-mask-all-fault-adaptive-pairs.md) permits rereading. If each physical phase may participate at most once, **one announced erasure needs exactly four reports**, using b, x, b XOR y, x XOR y at distinct physical sites (two sites per named bit). Their XOR is zero and any three determine the native bits. After an erasure at least three reports are necessary to distinguish six states. One silent lie, or two announced erasures, is impossible without rereads, even for adaptive arbitrary pools: two states differing only in x can be distinguished by at most two reports on a common transcript. An adversary erases those two, or chooses one conflicting answer for each candidate.

For the four-mask two-bit register (two supports of size 8), let d=2t+e+1 for t silent lies and e announced erasures. The exact **fixed disjoint-site** pooled budget is ceil(3d/2) for d≤8, and impossible thereafter. If a,b,c are counts of the three useful linear probes, each pairwise sum must be at least d. Take a=b=ceil(d/2), c=floor(d/2), so each physical bit is used d times. If d>8, the pair differing only at one physical bit cannot be distinguished by the required distance. This is about reading a selected mask, not guard construction.

Archive leads: [Vandermonde co-occurrence](https://github.com/eliottcassidy2000/math/blob/fcfe141f76226fd11f774a3b4a24a98ace0f0b97/01-canon/theorems/THM-143-general-co-occ-linearity.md) suggests computing the joint rather than the marginals; [Gray-code tournaments](https://github.com/eliottcassidy2000/math/blob/71d6ef86bb8a3e8fdaf135c4d1a8e6b2952faf88/05-knowledge/results/gray_code_s160.out) provide a literal single-coordinate contrast; [staircase encodings](https://github.com/eliottcassidy2000/math/blob/83ad66be0d84e132a8e54696b25556fa5bc820a5/05-knowledge/results/staircase_source_sink_s164.out) suggest retaining the two named border registers when enlarging a triangle.
