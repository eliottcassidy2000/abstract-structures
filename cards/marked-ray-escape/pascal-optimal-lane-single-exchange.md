# Single-lane exchange at the information bound

The [meet criterion](pascal-raw-read-saturation-meet-closure.md) and the [exact erasure law](https://github.com/eliottcassidy2000/math/blob/263e553d9a70a67610df002477dd92538afe3dfc/research/gilbreath_pascal_saturated_lane_certificates_erasures_and_nested_orders_20261214.md) distinguish losing a lane from repairing it by reading a different one. Here is the exact one-exchange rule and census at the 35-lane fixture.

From a saturated lane set Q remove x, let S=Q−{x}, and try a fresh lane v. The set S∪{v} saturates with the given underlying tape iff:
1. For every u in S, v is a submask of u exactly when x is a submask of u.
2. The new set is meet-closed.
3. The observed raw parity at v is the parity of the number of members of the new set below v (including itself).

The first rule is forced because every retained measurement was the parity of its old down-set; a single deletion and a single insertion can preserve that parity only when their contribution is the same. The other rules are the equality criterion, and together the three are sufficient. Thus exchange is an operation on named upper traces, not arbitrary matching by a score or the number of lost units.

Scanning the actual lane parities at prime 84,047 in the [35-lane replay](https://github.com/eliottcassidy2000/math/blob/5853ad2434f2a0a25ea79dda8cbeee9f6eb2a8fb/research/gilbreath_pascal_35_lane_information_optimum_20261214.md), the only legal one-exchange pairs (lost lane, fresh lane) are **(187,43), (187,59), (313,297)**. In particular the two most expensive erasures, 40 and 248, cannot be repaired with one different raw lane. The absence result covers all 35×477 candidates, not just the parallel Pascal fibers. It holds for this given actual tape and only for restoring saturation with exactly 35 reads. It is not an all-prime bound, and does not rule out recovery using more than one added raw lane.

Replay, after defining Q and lane exactly as in the linked prime code:
```js
const out=[];
for(const x of Q)for(let v=0;v<512;v++)if(!Q.includes(v)){
 const S=Q.filter(u=>u!==x),P=S.concat(v),U=new Set(P);
 if(S.some(u=>((u&v)===v)!==((u&x)===x)))continue;
 if(lane[v]===P.filter(w=>(w&v)===w).length%2 &&
    P.every(a=>P.every(b=>U.has(a&b))))out.push([x,v]);
}
if(JSON.stringify(out)!=="[[187,43],[187,59],[313,297]]")throw Error("exchange census");
```
