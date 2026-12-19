# Cap three: exact maximum number of hole-creating passing appends

The [cap-two theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/9e6bc73239b75bd88f8e4fb04f295b04e4270fff/abstract-concepts/gilbreath-cap-two-single-hole-creating-append.md) permits at most one passing half-gap that makes the next edge develop a hole. The [cap-three parity split](https://github.com/eliottcassidy2000/abstract-structures/blob/7f0c715564e5788bc3ca5cdc7d8c1ddc23a6db37/abstract-concepts/gilbreath-cap-three-parity-split-and-linear-hole-family.md) shows that the number need not stay bounded. Here is the sharp all-width count, with zero excluded as required for positive half-gaps.

Let A be a hole-free list of n drivers from {0,1,2,3}, allowing zero padding. For x in [0,1+sum A], start with x and record all n+1 heights under the folds. Every such x passes the current apex test (last height at most one). Call x bad if the new height list is not hole-free. A list is hole-free exactly when each entry is at most one plus the sum of the later entries (the usual suffix-slack criterion).

| n | Max bad x≥0 | Max bad x>0 |
|--:|--:|--:|
| 0 | 0 | 0 |
| 1 | 0 | 0 |
| 2 | 1 | 1 |
| 3 | 4 | 3 |
| 4 | 4 | 4 |
| odd n≥5 | floor(3n/2)−2 | floor(3n/2)−2 |
| even n≥6 | 3n/2−2 | 3n/2−3 |

This maximizes the number of *different incoming gaps* that spoil the next edge, not the number of holes produced by a single gap. The hypotheses are synthetic integer drivers, not a claim about consecutive primes.

## A fixed-size certificate for arbitrarily long tapes

Prepend a driver d≤3. For x>6, its next height is y=x−d>3. The first new slack minus the following slack is (2y-x=y-d>0), so the first site cannot independently create a hole: x is bad for the extended list iff y is bad on the old list. Over the large launches this is a bijection with the old passing launches y>6−d.

Thus a live summary needs only the seven low launches 0..6. Store for each one the bad bit and the sum of its height list clipped at 7; store the current passing upper bound u=1+sum A clipped at 7 as well. The new low launch x uses y=|x−d|≤6, so its capped sum is min(7,x+S(y)) and its bad bit is oldBad(y) OR [x>1+S(y)]. A prepend is allowed iff d≤u. The change in the bad count is exactly new bad launches ≤6 minus old bad launches ≤6−d, with each count clipped by its own passing bound. These are all exact even with clipping. For general driver cap K the same argument uses 0..2K, clipped at 2K+1, giving a finite weighted graph independent of width.

For an upper certificate keep score 2H−3n, where H is the count including zero. Start with every state at width 4, and repeatedly extend by one driver while retaining the best score in each state and width parity, including old entries. The table stabilizes after 11 passes with 1,062 entries; the largest scores are −4 (even width) and −5 (odd), which proves the inclusive cap at every later width. To exclude zero, subtract twice the stored bad bit at x=0. Starting the same closure at width 5 leaves 1,005 entries and stabilizes after 10 passes; adjusted maxima are −6 (even) and −5 (odd). Finite stabilization is the certificate of bounds for *all* larger widths, not an extrapolation from small widths.

For attainment, at width 4 use 1321. At odd widths n≥5 use (3^{n-5}21321) (the exponent means repetition); its width-5 summary has H=5, zero is good, and after the next two prepends the summary alternates between low bad masks 85 and 42 with all capped sums 7. Those two steps recur with gain 3. At even widths n≥6 inclusive counts use (3^{n-5}21321). For positive counts use 332321 at n=6 and (2\,3^{n-6}21321) for even n≥8: prepending 2 from the mask-42 state keeps that state and adds 1. The small cases follow from the same one-step transitions.

## Complete upper certificate and witness replay

```js
const H=6,X=7,a0={"s":[0,1,2,3,4,5,6],"b":0,"u":1};
function go(a,d){if(d>a.u)return null;const s=[],u=Math.min(7,a.u+d);let b=0;for(let x=0;x<=H;x++){const y=Math.abs(x-d);s.push(Math.min(X,x+a.s[y]));if(((a.b>>y)&1)||x>1+a.s[y])b|=1<<x;}let delta=0;for(let x=0;x<=Math.min(6,u);x++)delta+=(b>>x)&1;for(let x=0;x<=Math.min(6-d,a.u);x++)delta-=(a.b>>x)&1;return [{s,b,u},delta];}
const key=a=>[a.u,a.b,...a.s].join(",");
const put=(V,a,p,q=0)=>{let k=q+","+key(a);if((V.get(k)?.[1]??-Infinity)>=p)return false;V.set(k,[a,p,q]);return true;};
function bound(n){let V=new Map;put(V,a0,0);for(let i=0;i<n;i++){let W=new Map;for(const [a,p,q] of V.values())for(let d=0;d<4;d++){const t=go(a,d);if(t)put(W,t[0],p+2*t[1]-3,1-q);}V=W;}
let rounds=0;for(;;){let W=new Map(V),changed=false;for(const [a,p,q] of V.values())for(let d=0;d<4;d++){const t=go(a,d);if(t){const s=put(W,t[0],p+2*t[1]-3,1-q);changed||=s;}}V=W;rounds++;if(!changed)break;if(rounds>50)throw Error();}const m=(q,pos)=>Math.max(...[...V.values()].filter(x=>x[2]===q).map(([a,p])=>p-(pos?2*(a.b&1):0)));return [n,V.size,rounds,m(0,false),m(1,false),m(0,true),m(1,true)];}
const word=w=>{let a=a0,v=0;for(const d of [...w].reverse()){const [b,c]=go(a,Number(d));a=b;v+=c;}return [key(a),v,v-(a.b&1)];};
if(bound(4).join()!=="4,1062,11,-4,-5,-4,-5" ||
   bound(5).join()!=="5,1005,10,-4,-5,-6,-5") throw Error("upper certificate");
const [,b1]=go(a0,1);
if(b1!==0||word("321").slice(1).join()!=="4,3"||word("1321").slice(1).join()!=="4,4"||
   word("332321")[2]!==6) throw Error("small cases");
const [S,v]=word("3321321");
if(S!=="7,42,7,7,7,7,7,7,7"||v!==8)throw Error("witness state");
const a={u:7,b:42,s:Array(7).fill(7)}, [b,d1]=go(a,3), [c,d2]=go(b,3), [d,d3]=go(a,2);
if(d1!==2||d2!==1||d3!==1||key(c)!==key(a)||key(d)!==key(a)) throw Error("witness cycle");
```
