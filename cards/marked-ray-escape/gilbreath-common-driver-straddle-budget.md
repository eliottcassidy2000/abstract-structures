# Shared right tape: strict comparison disagreements consume a finite carry budget

Extend the [depth-eight delayed carry](https://github.com/eliottcassidy2000/math/blob/b552aea6d8641caf8553d256a6c16049972267f3/research/gilbreath_actual_prime_overlap_delayed_carry_depth_eight_20261214.md) beyond the shared-sign prefix. Two left tracks x_r,y_r facing the identical right driver b_r follow x_{r+1}=|x_r−b_r| and y_{r+1}=|y_r−b_r|. Put a_r=min(x_r,y_r), c_r=max(x_r,y_r), and distance D_r=c_r−a_r. The exact telescope is
```
 D_r − D_(r+1) = 2 max(0,min(b_r−a_r,c_r−b_r)).
```
Outside the open interval the absolute difference is a common isometry. Inside it the two outgoing distances to b_r sum to D_r; subtracting the smaller twice proves the identity. Thus strict opposite signs spend at least two integer units each, no matter how long the chamber sequence is. A separation costing its last available two units makes the tracks coincide forever. Ties at an endpoint are not billed as strict disagreements. Since parity of D_r is constant, D_0 bounds the count of strict disagreements by floor(D_0/2). One can use the displayed half-distance toll without storing absolute seed magnitudes if the named interior breakpoint distance is already known.

## Modular aliases can return but only by accumulating whole-modulus tolls

If the two top seeds are equal modulo M, they agree at a later marked row iff the cumulative half-distance toll T_r is divisible by M/gcd(M,2), since D_r=D_0−2T_r. This separates the marked four-vertex XOR equality from the integer debt: many chambers can read as equal again without undoing a single physical loss. Moreover if two consecutive rows both have modular equality, then any strict disagreement at that step spends at least M/gcd(M,2). In an entire run of modular equality, a top separation M therefore admits at most one such step when M is even, and none when M is odd. In the even case that single strict split must merge the two values completely. These conclusions do not require an all-fall prefix.

## Genuine prime fixtures

- Modulo 6, the blocks (11213,11239,11243,11251,11257,11261) and (6197,6199,6203,6211,6217,6221) have differing left half-gaps 13 and 1 and shared tail (2,4,3,2). Driver (2,2,1,1) gives exact distances **12,10,8,8,6**. The modular readings disagree at the three interior depths and rejoin at depth four without integer merger.
- The blocks (1149061,1149131,1149151,1149157,1149163,1149167,1149191,1149193) and (56737,56747,56767,56773,56779,56783,56807,56809) have left seeds 35 and 5 and the same right tail (10,3,3,2,12,1). Driver (10,7,7,6,2,2) gives **30,20,16,6,4,2,0**, with strict opposite chamber signs at every step. The first mismatch alone is therefore not a model of all subsequent signs. Both prime lists in each fixture are consecutive by trial division through square root on the corresponding ranges.

```js
const W=[
 [[11213,11239,11243,11251,11257,11261],[6197,6199,6203,6211,6217,6221],[12,10,8,8,6]],
 [[1149061,1149131,1149151,1149157,1149163,1149167,1149191,1149193],[56737,56747,56767,56773,56779,56783,56807,56809],[30,20,16,6,4,2,0]]
];
function isPrime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true;}
const gaps=p=>p.slice(1).map((x,i)=>(x-p[i])/2);
for(const [A,B,D] of W){
 for(const p of [A,B]){const q=[];for(let n=p[0];n<=p.at(-1);n++)if(isPrime(n))q.push(n);
 if(q.join()!==p.join())throw p;}
 if(A.some((x,i)=>(x-B[i])%12))throw Error("labels");
 let [x,...a]=gaps(A),[y,...b]=gaps(B),obs=[Math.abs(x-y)];
 if(a.join()!==b.join())throw Error("tail");
 while(a.length){x=Math.abs(x-a[0]);y=Math.abs(y-a[0]);obs.push(Math.abs(x-y));
 a=a.slice(1).map((v,i)=>Math.abs(v-a[i]));}
 if(obs.join()!==D.join())throw obs;
}
```

All bounds concern a single shared right driver, not arbitrary simultaneous changes across a growing prime collar. In particular eventual coalescence under an arbitrary driver is not asserted.
