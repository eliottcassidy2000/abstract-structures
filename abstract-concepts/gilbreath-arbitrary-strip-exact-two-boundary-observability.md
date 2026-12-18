# Gilbreath strips of arbitrary width: the exact observable state is two boundaries

The [three-append theorem](https://github.com/eliottcassidy2000/math/blob/f6435da8b6382c30bb5558a775721aa678965078/research/gilbreath-three-append-sharp-four-output-observability.md) identifies the exact observable state for three adjacent carries. The same question at any width k has a boundary answer. Keep the two edges of the ordinary absolute-difference triangle of the length-k state. **Two states with the same known old output have identical future outputs under every drive iff these two edges agree.** A fixed sequence of positive large probes, even with prescribed parities, distinguishes any two different boundary records in a bounded set using at most **2k−2** new outputs (k≥2). This is an upper bound, not a claim of sharp output count at larger k.

## Which boundary is retained?

For a state s indexed 1,…,k, write b_i and e_i for the first and last entries of the i-th ordinary absolute-difference row, 0≤i≤k−1. Thus e_0 is the known initial output, b_0=s_1, and b_(k−1)=e_(k−1). A drive x_t updates the whole state by taking adjacent absolute differences of (x_t, old-state), and the last entry is observed.

At time t<j, index j has not yet been influenced by a drive. It equals the entry of row t whose initial window is s_(j−t),…,s_j. The observed outputs for t<k are therefore e_t. In the driven cone t≥j, the only old-state entries read across its boundary occur at t=j: the second parent is b_(j−1). This proves that the two boundaries determine every possible output, regardless of the internal entries.

The quotient can be strictly smaller than the whole first difference row. At width four the states (2,1,1,0) and (2,3,1,0) have the identical boundary pair (2,1,1,0)/(0,1,1,0). Their first difference rows are (1,0,1) and (1,2,1), respectively. Yet no output after any sequence of entering heights can tell them apart. A proposed state code that merely remembers the first full difference row is therefore not minimal.

## A fixed drive that exposes both boundaries

Assume all initial heights are ≤H. Choose x_0=H+1 and x_t=B x_(t−1)+η_t for 1≤t≤2k−2, with B=2^(2k+2) and η_t∈{0,1} setting the desired parity. In a touched cell (t,j), the newest available drive is x_(t−j+1). It enters only the left parent and its coefficient is +1. Inductively all previous terms of the difference between the parents have sum of absolute values ≤2^t max(H,x_(t−j)), strictly below that newest drive. Thus the absolute-value choice in this cone is the same for either initial state: left parent minus right parent.

Take the signed difference of their outputs and call the two candidate boundary differences δb_i and δe_i. In the untouched output cone we read δe_i directly. For the touched part let F_j(z)=Σ_(m≥0) δ(state at time j+m, index j) z^m, used only to the precision needed for the finite drive. The first touch at index j reads δb_(j−1), after which the rule is left difference minus previous difference at the same index. This gives

    (1+z)F_1 = −δb_0,
    (1+z)F_j = F_(j−1)−δb_(j−1)   (j≥2).

Hence the observed tail satisfies

    −(1+z)^k F_k(z) = Σ_(i=0)^(k−1) δb_i(1+z)^i.

The term δb_(k−1) is already known from δe_(k−1). The remaining polynomial has degree at most k−2, and the first k−1 touched outputs, at times k,…,2k−2, determine it. The polynomials (1+z)^i are a triangular basis, so every δb_i can be recovered. In particular, if those outputs and the previous fixed outputs all agree, the entire boundary pair agrees. This is an exact integer statement; reducing outputs modulo two would identify extra states.

The [actual append-51 proof](https://github.com/eliottcassidy2000/math/blob/14e9715b081344342f072af8fe663a4ba11ce1ab/research/gilbreath-last-receipt-full-lift-box-exact-reset-51.md) is a separate finite synchronization theorem for one genuine prime tape. The quotient here is for arbitrary drives and the probes are not claims about allowable actual prime gaps. It suggests a way to merge strip states before examining named future gaps, but does not claim further speedup on that proof.

## An exact transition without rebuilding the strip

The quotient has a simple closed update. Given old boundaries b_0,…,b_(k−1) and e_0,…,e_(k−1), start B_(−1)=x and compute

    B_i = |B_(i−1) − b_i|       (0≤i<k).
    E_i = e_(i+1)              (0≤i<k−1).
    E_(k−1) = B_(k−1).

Here B and E are the new left and right boundaries. To see this, put the drive in front of the old state. In each row of its extended difference triangle, the old triangle is still the entire segment to the right of the newly inserted first entry; each new first entry folds against b_i. Removing row zero gives the updated state. Thus the observable machine consists of one fold along the left boundary and one shift of the right output queue. If the future output is already pinned (as in an inverse carry cut), any proposed state whose right boundary disagrees with the next k−1 pinned heights can be excluded before considering arbitrary old input heights.

This is a quotient of one *full* driven state. It cannot be substituted blindly for a window's exact overlap coordinates in the six-strip relaxation, because two equal output futures need not retain equal subwindow coordinates. One can use the right-boundary check as a pruning constraint, or use the full-state quotient wherever only the observed output remains in scope.

## Replay

This checks the theorem for all states in {0,1,2,3}^k at widths 2 through 6, with alternating prescribed drive parities.

```js
function D(a){return a.slice(1).map((v,i)=>v>a[i]?v-a[i]:a[i]-v);}
function signature(a){const l=[],r=[];while(a.length){l.push(a[0]);r.push(a.at(-1));a=D(a);}return l.join()+"/"+r.join();}
let checked=0;
for(let k=2;k<=6;k++){
 const B=1n<<BigInt(2*k+2), byOutput=new Map(),bySig=new Map();
 for(let b=0;b<4**k;b++){
  const a=Array.from({length:k},(_,i)=>BigInt(b>>>(2*i)&3));
  let row=a.slice(), x=4n, out=[row.at(-1)];
  for(let t=1;t<=2*k-2;t++){x=B*x+BigInt(t&1);row=D([x,...row]);out.push(row.at(-1));}
  const j=out.join(),s=signature(a);
  if(byOutput.has(j)&&byOutput.get(j)!==s)throw Error("missed distinction");
  if(bySig.has(s)&&bySig.get(s)!==j)throw Error("false distinction");
  byOutput.set(j,s);bySig.set(s,j);checked++;
 }
}
if(checked!==5456)throw Error(checked);

```
