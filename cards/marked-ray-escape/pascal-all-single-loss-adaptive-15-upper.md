# All 35 single-lane losses have repairs of at most 15 fresh reads

The [exact targeted repairs](https://github.com/eliottcassidy2000/math/blob/bfa34be6f01696e0076559ab64ab4fd2a669af2b/research/gilbreath_pascal_adaptive_repair_40_exact8_248_exact9_20261214.md) settle the individual costs 8 and 9 for 40 and 248. Here are explicit witnesses covering **every** old lane loss at the same calibrated prime 84,047, with a maximum of **15** fresh reads, attained by the listed witness for missing lane 56. This is an upper bound on the worst adaptive repair cost, not a proof that 15 is necessary. The loss identity is known before asking for new reads. No fixed layout of just 50 total lanes is asserted.

Start with the additions of the [68-lane protector](https://github.com/eliottcassidy2000/math/blob/e06d572ca0a41b365e7d31dd4e0ae72922f329e9/research/gilbreath_pascal_two_erasure_68_lanes_and_tree_damage_20261214.md) and greedily remove additions while meet closure and the given loss's guarantee survive. Then use the exact syndrome DP (which does not require the repaired set to be meet-closed) to delete more. Replace the two known individual repairs by their shorter exact witnesses. Each row below is reusable on the original tape if its first coordinate is the one missing. Verification only needs the lower-weight assignment of the missing bit, because the other assignment already forces 35 in the original full bucket partition.

```js
const repairs=[[40,[8,9,10,26,72,74,136,138]],[41,[8,9]],[42,[0,8,10,24,26,32]],[56,[0,8,10,24,26,32,64,72,73,96,232,264,280,328,329]],[57,[0,8,9,32,72,73,264,265,328,329]],[58,[0,8,10,24,26,32]],[104,[0,8,32,72]],[106,[0,8,32]],[120,[0,8,32,232]],[122,[0,8,32]],[168,[0,8,32,136]],[170,[0,8,32]],[184,[0,8,9,32,64,72,73,96,232]],[185,[0,8,9,32,72,73]],[186,[0,8,32,64,96]],[187,[0,8,32]],[248,[44,45,46,232,300,302,376,377,172]],[249,[0,8,9,32,64,72,73,96,264,265,328,329]],[250,[0,8,24,26,32,64,96,280,282,284,286]],[251,[0,8,32,64,96]],[252,[0,8,24,28,32,160,164,280,282,284,286]],[253,[0,8,32,64,96]],[254,[0,8,32,280,282,284,286]],[255,[0,8,32]],[296,[8,264]],[312,[8,9,72,73,264,265,328,329]],[313,[8,9,72,73,264,265,328,329]],[504,[8,9,24,26,28,72,73,264,265,280,282,284,328,329]],[505,[0,8,9,32,72,73,264,265,328,329]],[506,[24,26,28,30,280,282,284,286]],[507,[0,8,32]],[508,[24,26,28,30,280,282,284,286]],[509,[0,8,32]],[510,[24,26,28,30,280,282,284,286]],[511,[0,8,32]]];
if(repairs.length!==35 || Math.max(...repairs.map(([,A])=>A.length))!==15)throw Error("layout");
for(const [e,A] of repairs)
 if(!Q.includes(e)||A.some(a=>Q.includes(a))||new Set(A).size!==A.length||exact(A,low(e))<35)
  throw Error("repair");
```

Use Q, low and exact from the linked targeted-repair replay. Every witness guarantees 35 outputs in the free-input model despite the named lost lane. The count does not bound the prime wall, and further redesigns may improve the adaptive maximum.
