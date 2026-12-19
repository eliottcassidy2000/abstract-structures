# Cap four is the threshold for asymptotically full bad-gap density

Use the [cap-three sharp certificate](https://github.com/eliottcassidy2000/abstract-structures/blob/8e544dd7aa086de298de8e4e60465cc8d529421d/abstract-concepts/gilbreath-cap-three-sharp-bad-launch-count.md). A passing launch is bad if the new list of heights is not hole-free. We count distinct incoming half-gaps, not holes at the next stage. This is the bounded integer-fold model; no claim that prime gaps choose or realize these words is made.

**Cap four, exact.** For a hole-free list of n drivers in {0,1,2,3,4}, the greatest possible number of positive passing bad half-gaps is **4n−16** for every n≥8. If zero is allowed, it is 4n−15. For n=1 through 7 the maxima (the same with or without zero) are 0,1,4,6,7,10,13.

**Every cap K≥4, asymptotically sharp.** For fixed K≥4, the maximum positive count is **Kn−O_K(1)**. More strongly, explicit extremal-rate words have exactly five safe passing launches, regardless of length. By comparison, cap three has rate 3/2 at most, cap two has at most one bad launch, and caps zero and one have none.

## Propagate badness without paying for new holes

Let U=1+sum A. Write Safe(A) for the launches in [0,U] whose new height lists are hole-free. Suppose every x from 0 through m is bad. For any 1≤d≤m prepend d. Then there is the exact translation
```
Safe(dA) = d + Safe(A).
```
For launch x the downstream launch is y=|x−d|. If y was bad, its negative slack persists as part of the new height list. If y was safe, then y>m≥d, so its sole nonnegative lift is x=d+y. At the extra first site, its slack minus the child's first slack is y−d≥0. So the lift is safe. This proves the translation and increases the length of the initial bad interval by d.

The six-driver word (2,1,4,3,1,1) has exact safe set {5,6,7,8,13}; direct folds below verify this small seed. Starting with m=4, repeatedly prepend d=m until the bad interval reaches m≥K. Each prepended driver is allowed, and the interval doubles each time. Thereafter prepend K indefinitely. More explicitly, choose the least j≥0 with m=4·2^j≥K. After the j doubling prepends and t prepends of K, the word has length n=6+j+t, upper bound U=m+9+Kt and positive bad count U−5=m+4+Kt. The maximum possible positive bad count is at most Kn, since U≤Kn+1 and the maximal launch U is always safe: each new slack is a suffix sum of old slacks, with terminal slack zero. The family therefore achieves the asymptotically best rate K with a construction of logarithmic seed length in the cap. Taking only d=4 gives the exact cap-four lower bounds, starting already at n=6.

## Cap-four upper certificate

The cap-three transition extends to cap four by retaining heights 0..8, capped sums and passing bound at 9, and the bad mask. For x>8 the classification is inherited under x→x−d, because the first new slack exceeds the downstream first slack by x−2d>0. So the exact weight increment uses just the nine low launch bits. Starting with all exact width-eight states, close the graph under prepends with adjusted increment change in count minus four. The 3,000-label table stops improving after ten passes. The best inclusive adjusted count is −15. Subtracting the stored bad bit for launch zero gives best adjusted positive count −16. No larger widths can improve either value, since a fixed label table bounds the result of every further transition.

A tool for choosing the next prime still needs more than the width or bound on an old edge: even with a hole-free old edge, the number of safe choices can stay constant.

## Replay

```js
const K=4,H=8,X=9,a0={"s":[0,1,2,3,4,5,6,7,8],"b":0,"u":1};
function go(a,d){if(d>a.u)return null;const s=[],u=Math.min(X,a.u+d);let b=0;for(let x=0;x<=H;x++){const y=Math.abs(x-d);s.push(Math.min(X,x+a.s[y]));if(((a.b>>y)&1)||x>1+a.s[y])b|=1<<x;}let delta=0;for(let x=0;x<=Math.min(H,u);x++)delta+=(b>>x)&1;for(let x=0;x<=Math.min(H-d,a.u);x++)delta-=(a.b>>x)&1;return [{s,b,u},delta];}
const key=a=>[a.u,a.b,...a.s].join(",");
const put=(V,a,p)=>{let k=key(a);if((V.get(k)?.[1]??-Infinity)>=p)return false;V.set(k,[a,p]);return true;};
function run(m){let V=new Map;put(V,a0,0);const first=[];for(let n=1;n<=m;n++){let W=new Map;for(const [a,p] of V.values())for(let d=0;d<=K;d++){const t=go(a,d);if(t)put(W,t[0],p+t[1]-K);}V=W;first.push([n,Math.max(...[...V.values()].map(([a,p])=>p+K*n)),Math.max(...[...V.values()].map(([a,p])=>p+K*n-(a.b&1)))]);}let rounds=0;for(;;){let W=new Map(V),changed=false;for(const [a,p] of V.values())for(let d=0;d<=K;d++){const t=go(a,d);if(t){const s=put(W,t[0],p+t[1]-K);changed||=s;}}V=W;rounds++;if(!changed)break;if(rounds>60)throw Error();}return {m,states:V.size,rounds,inc:Math.max(...[...V.values()].map(x=>x[1])),pos:Math.max(...[...V.values()].map(([a,p])=>p-(a.b&1))),first};}
const r=run(8);
if(r.states!==3000||r.rounds!==10||r.inc!==-15||r.pos!==-16||
   r.first.map(x=>x[2]).join()!=="0,1,4,6,7,10,13,16")throw Error("certificate");
const a=[2,1,4,3,1,1], safe=[];
for(let x=0;x<=13;x++){
 const b=[x];for(const d of a)b.push(Math.abs(b.at(-1)-d));
 let s=1,ok=true;for(const y of b.reverse()){if(y>s)ok=false;s+=y;}
 if(ok)safe.push(x);
}
if(safe.join()!=="5,6,7,8,13")throw Error("witness");
```
