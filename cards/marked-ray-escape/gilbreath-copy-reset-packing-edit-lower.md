# A disjoint reset packing gives a certified lower bound on physical sign edits

The [exact half-integer edit decoder](https://github.com/eliottcassidy2000/math/blob/9dc9594a5267ed64889e63c779a4676738842c6f/research/gilbreath_physical_bit_distance_to_break_reset_20261214.md) resolves individual tight windows. For long tapes, combine it with the [transported interval test](gilbreath-copy-exact-reset-interval.md). There is a linear-time lower certificate for the minimum physical edits needed to turn the **entire** tape into one nonreset window.

An edge-update window [i,j] uses physical columns i−1 through j, inclusive. If its original map erases all incoming messages, then at least one physical sign in those columns must be edited before the complete tape can fail to reset. A later map, even arbitrarily edited, never recreates dependence on its input once that subwindow has erased it. Thus any packing of resets with disjoint physical columns is a certified edit lower bound. Repeated use of a shared terminal column is not allowed.

The maximum such packing has a greedy replay. On the remaining tape take the first update j for which the full remaining prefix resets. No resetting subwindow in the remainder has an earlier final j, since a reset also erases any longer prefix ending at the same j. Pick the prefix ending at j; using fewer columns on its left would not change the availability of any later candidate. Earliest-finish interval scheduling is optimal by the usual exchange: replace the first interval of any optimal schedule by one finishing no later. Continue at update j+2, not j+1, because update j+1 would reuse physical column j. Compute each prefix reset by the transported interval intersection in constant work per update after the fields and edges have been read.

## Actual million-sign tape at unit prices

| copies | twist zero | twist one |
|---:|---:|---:|
| 2 | 180875 | 180692 |
| 4 | 78794 | 78719 |
| 8 | 35419 | 35444 |
| 16 | 15952 | 15955 |

For instance at eight copies the whole tape cannot be made nonreset by fewer than 35,419 physical sign flips at twist zero, despite one particular tight 20-update witness costing only one flip. This packs independent *necessary edit constraints*, not independent random events. The lower bound need not be the exact edit distance, because overlapping reset constraints may raise the cost. It is linear-time in the physical tape size and does not run the exponential-in-copy-count exact decoder on the whole tape.

```js
function cert(B){let N=1<<20,L=17000000,z=new Uint8Array(L>>1),c=new Uint8Array(N),j=0;for(let p=3;p*p<L;p+=2)if(!z[p>>1])for(let i=p*p;i<L;i+=2*p)z[i>>1]=1;for(let p=3;p<L&&j<N;p+=2)if(!z[p>>1])c[j++]=(p>>1)&1;if(j!==N)throw Error(j);const m=N/B;
return [0,1].map(t=>{let S=1,A=0,lo=-Infinity,hi=Infinity,count=0,skip=false;for(let i=1;i<B;i++){if(skip){skip=false;continue;}let f=0,J=m;for(let r=0;r<m;r++){const j=r*B+i;f+=1-2*(c[j]^((r&1)*t));J-=2*(c[j]^c[j-1]);}let x=-S*A,w=Math.abs(J);lo=Math.max(lo,x-w);hi=Math.min(hi,x+w);if(lo>=hi){count++;skip=true;lo=-Infinity;hi=Infinity;S=1;A=0;continue;}let s=J<0?-1:1;A=f+s*A;S*=s;}return count;});}
for(const B of [1<<19,1<<18,1<<17,1<<16])console.log(B,cert(B));
```

This is about hypothetical edits to prime-sign arrays and their optimizer, not changes to actual primes or control of the integer Gilbreath wall.
