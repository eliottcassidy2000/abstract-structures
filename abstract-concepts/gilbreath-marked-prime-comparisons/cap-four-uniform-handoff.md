# A uniform depth-46 handoff for every normalized-cap-four prime cone

The [finite hot-count and spacing cutoffs](https://github.com/eliottcassidy2000/math/commit/6e04fd55c848111119eb0fd47198d7d275f6fec4) can be made unconditional in the number or spacing of hot gaps. For every cone of consecutive primes all above 47 whose normalized gaps are at most four, the apex is binary from depth **46**. The same statement holds for globally admissible offset words, and is sharp there: precisely four length-46 words still have a bad apex at depth 45, and they are all globally admissible. Their actual consecutive-prime realization is not claimed.

This establishes a local handoff only for a raw cap of four, not for arbitrary gaps or the marked prime-3 boundary. Full-strength enumeration needs the wheel primes only through 47: once the bad-word bank is empty, heredity keeps it empty. There is no bound on the number of fours and no forbidden motif imposed. For the separate interior finite audit through 20 million, the last bad apex with raw normalized cap four is at depth 13, starting at 4201. Its word is `42040404204042`, and the apex is 2. The deeper wheel ceiling should not be interpreted as the observed prime depth.

## Hereditary replay

At depth four start with all 5^5 raw words that pass the wheel and have apex at least two. Any bad child of length one more has a bad prefix or a bad suffix of the preceding length, since a difference between two binary values is binary. Extend both ends of all retained words, deduplicate, and test the literal apex and CRT admissibility. The offset count is at most 47 through depth 46, so larger primes never matter. The peak bank size is 6198. The last nine bank sizes are 22,30,24,36,16,8,4,4,0.

```js
function f(pr,ban,D){
const apex=w=>{const a=Array.from(w,Number);for(let n=a.length;n>1;n--)for(let j=0;j<n-1;j++)a[j]=Math.abs(a[j]-a[j+1]);return a[0]};
function legal(w){if(ban.some(x=>w.includes(x)))return false;let os=[0];for(let c of w)os.push(os.at(-1)+2*(+c+1));return pr.every(p=>p>os.length||new Set(os.map(x=>x%p)).size<p);}
let s=new Set();for(let i=0;i<3125;i++){const w=i.toString(5).padStart(5,"0");if(apex(w)>=2&&legal(w))s.add(w);}
let out=[[4,s.size]],last=[...s];for(let d=5;d<=D&&s.size;d++){const t=new Set(),seen=new Set();for(const w of s)for(let g=0;g<=4;g++)for(const v of [w+g,g+w])if(!seen.has(v)){seen.add(v);if(legal(v)&&apex(v)>=2)t.add(v);}out.push([d,t.size]);if(t.size)last=[...t];s=t;if(s.size>40000)break;}return {out,last:last.slice(0,8)};}
const r=f([3,5,7,11,13,17,19,23,29,31,37,41,43,47],[],46);
if(r.out.at(-1).join()!=="46,0"||r.out.slice(-9).map(x=>x[1]).join()!=="22,30,24,36,16,8,4,4,0")throw Error(JSON.stringify(r));
if(r.last.length!==4||Math.max(...r.out.map(x=>x[1]))!==6198)throw Error("census");
```

The four survivors are `4010402101232242312234343404340404340401232104`, `4010402101232224312234343404340404340401232104`, `4012321040434040434043434322132422321012040104`, `4012321040434040434043434322134222321012040104`. Their arrangement includes clustered fours, so they are not reached by allowing only isolated edge hot inputs. For small exceptional prime starts this uniform local argument is not needed; if a wheel prime lies in a cone itself it must be checked directly rather than treated as a unit.
