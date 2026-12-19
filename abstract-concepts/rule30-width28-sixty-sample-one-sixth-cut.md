# Rule 30: the fresh one-sixth cycle already has a 60-sample width-28 cut

Under center alternation, [Hadamard's merged width-29 graph](https://github.com/eliottcassidy2000/math/blob/6cfd50e65d4333ae858ed330cd6fb8bf795974a9/research/hadamard-rule30-width29-75-sample-one-sixth-core-cut.md) supplied the periodic candidate
```
411341134244141113411342441413
```
and later restarts gave 75- and 65-sample exclusions. Restarting after **19 complete gaps** gives
```
113424414134113411342441411134
```
and the shorter factor **11342441413411341** is impossible in an arbitrary-start, free-exterior **width-28** strip. It consists of 17 complete gaps closed by the terminal mark at **sample 60**. Width 29 fails at the same sample. This also strengthens the [older 77-sample width-29 cut](https://github.com/eliottcassidy2000/math/blob/22fd6362360081d741b452f9170cd7520f71c247/research/rule30-width29-one-sixth-gap-ceiling.md) whose forbidden factor `11134111342441413411341` ends in the new factor. The 65-sample factor from the same cycle is a different word and is not replaced simply by substring containment.

## Replay

Use the [arbitrary-start hybrid](https://github.com/eliottcassidy2000/math/blob/d2429c58ef1388a0fab5156b448392b8c4d8fb32/research/rule30-width26-time-upper-twenty-four-over-109.md#replay). Retain the full *projected* width-24 bank through sample 24, then restore every assignment on the outer bits before continuing the exact two-tick update at width W. This is a superset of the possible physical width-W bank at that point, so its extinction excludes the factor without a periodic start. The width-28 and width-29 restored banks have 67,392 and 134,784 states respectively.

```js
const w="411341134244141113411342441413";
const u=w.slice(19)+w.slice(0,19), f="11342441413411341";
if(!u.startsWith(f)||1+[...f].reduce((n,g)=>n+1+ +g,0)!==60)throw Error("factor");
for(const [W,sizes] of [
 [28,[2698,2953,3373,3844,4387,5060,5847,0]],
 [29,[3676,4109,4678,5360,6127,6951,8018,0]],
]){
 const v=hyb(u,W,24,60);
 if(v.length!==60||v[23]*2**(W-24)!==4212*2**(W-24)||String(v.slice(-8))!==String(sizes))throw Error("cut");
}
```

With this same delayed lift, widths 26 and 27 leave 1,809 and 2,462 candidate states at sample 60, so the width-28 result is not just a re-expression of an extinction at those delayed-lift widths. This does not establish that the word is physically realizable at width 27. I have not recalculated the maximum cycle mean of the merged graph. The 1/6 bound remains conditional on center alternation and no singleton prize is settled.
