# Prime 31 first buys strictly new resilience at four shared erasures

Use the cap-12, one-hot, depth-42 model of the [two- and three-erasure protection table](https://github.com/eliottcassidy2000/math/commit/6615aa797888a55fe2fd167e6513044919b0759c), with mandatory tests 3,5,7,11,19. Adding 31 to optional tests 13,17,23 does not change the full minimal blind-set family through three erasures. At exactly four, it removes **four inclusion-minimal blind sets**. Thus even before optimizing protected-slot counts the fourth test has a strictly observable benefit.

The four eliminated sets, in zero-based offset slots, are
```
4,34,38,40
4,15,34,38
3,5,9,39
5,9,28,39
```
They arise from only one raw word and its reversal:
```
32122321312321013212223212321010b2120212223
3222120212b01012321232221231012321312322123
```
Here b denotes gap 11. Each of the four erasure sets blinds the tests at 13,17,23 on exactly its listed orientation but cannot blind 31. For no protected slots, compare the erased sets as concrete events; this does not assert that 31 improves the optimum slot count.

Reuse the linked replay to obtain its exact 104-word bank W and class masks A. Replace the protection optimization with this minimal-edge read:
```js
function family(bank,e){
 let E=new Set();
 for(const word of A){
   let F=[0n];
   for(const [p,classes] of word)if(bank.includes(p)){
     let G=new Set();
     for(const f of F)for(const c of classes)if(pc(f|c)<=e)G.add(f|c);
     F=[...G];
   }
   for(const f of F)E.add(f);
 }
 let H=[];
 for(const x of [...E].sort((a,b)=>pc(a)-pc(b)))
   if(!H.some(y=>(x&y)===y))H.push(x);
 return H;
}
for(const [e,before,after] of [[2,35,35],[3,407,407],[4,1561,1557]]){
 const H=family([13,17,23],e),G=family([13,17,23,31],e);
 if(H.length!==before||G.length!==after||G.some(x=>!H.includes(x)))throw Error("clutter");
}
```
The fourth test's added classes do not enter the earliest two erasure frontiers at all. This separates its value as an extra mark from the number of slots one needs after choosing the bank. No prime-realization or unbounded-gap claim is made.
