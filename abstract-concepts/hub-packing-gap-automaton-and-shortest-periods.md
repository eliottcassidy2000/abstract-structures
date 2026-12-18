# Gap automata and physical periodic witnesses

The cap-291 Gilbreath hub guard tests give a packing problem on the starts passing a depth-specific local bank. Upper density and physical attainability are different tests. Exclude finite ordered gap strings by intersecting the shared physical letters, then use the longest relevant suffix as a finite state. A potential paying for the number of starts per unit span gives an upper bound on all tapes. To attain it keep the real word at each slot and check residue occupancy in every selected window.

[Exact densities and replay](https://github.com/eliottcassidy2000/math/blob/9c49adda362c61a793c15657eff560b747bae533/research/gilbreath-hub-exact-depth-eight-nine-packing-densities.md): depth eight is 3/8, depth nine is 5/14. The shortest attaining tape periods are **16 and 14**, respectively. At those shortest periods the passing-start gap necklaces are unique up to rotation: **224233 and 22325**. This does not claim the physical word tape itself is unique.

For a period P, density u/v in lowest terms implies v divides P. At depth eight the only possible smaller period is therefore 8. Its two candidate gap necklaces (224,233) both fail the periodic shared-letter test. For periods 16 and 14, the complete composition counts and passing necklaces are below. A rotation of the starts only relabels physical slots, so it suffices to check one lexicographically least rotation per necklace. For the tests use `solve` from [Riemann's wheel replay](https://github.com/eliottcassidy2000/math/blob/9e5ea9fe950aaf8fb4631700fb47a7c74bb7ebd1/research/riemann-gilbreath-tight-spacing-runs-and-density.md).

```js
for(const [m,P,n,nc,want] of [[8,8,3,2,""],[8,16,6,22,"224233"],[9,14,5,14,"22325"]]){
 let cases=0, accepted=[];
 function rec(G,left){
  if(G.length===n){
   if(left)return;
   const w=G.join("");
   for(let j=1;j<n;j++)if(G.slice(j).concat(G.slice(0,j)).join("")<w)return;
   cases++;
   const S=G.reduce((a,g)=>(a.push(a.at(-1)+g),a),[0]).slice(0,-1);
   if(solve(m,S,P))accepted.push(w);
   return;
  }
  for(let g=2;g<=left-2*(n-G.length-1);g++)rec([...G,g],left-g);
 }
 rec([],P);
 if(cases!==nc||accepted.join()!==want)throw Error([m,P,cases,accepted]);
}
```

Compare the [marked single-slot histogram](./named-lock-masks-laminar-crt-periodic-hubs.md) and the [adjacent overlapping-window repairs](https://github.com/eliottcassidy2000/math/blob/93ee19f47cf83c9d12c08475c0ea77172b6a127c/research/riemann-gilbreath-three-window-overlap-and-single-read-repairs.md): preserving the phase marginal, gap total, or overlap counts cannot recover a physical periodic tape. Local phases may still reset between windows, so this gives no consecutive-prime run or Gilbreath proof.
