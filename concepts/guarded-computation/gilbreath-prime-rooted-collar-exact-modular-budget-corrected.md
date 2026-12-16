# Prime-rooted Gilbreath collars: when a threshold beats every compressed residue

This corrected note supersedes the [first draft](./gilbreath-prime-rooted-collar-exact-modular-budget.md). The disconnected-set corollary needs both cutoff inequalities below; the interval result is unchanged. This continues the [exact folded first boundary read and its grafted prime-hole examples](https://github.com/eliottcassidy2000/math/blob/d49a906fdd542396d63e357063b036cf643b8d05/research/gilbreath-collar-sharp-boundary-read-and-consecutive-prime-holes.md). Here the prime controls start at 2, and the question is specifically what a **residue-only observer on a bounded incoming value** must retain.

## Sufficient local certificate

Let a be the known prefix of the half-gaps beginning after 3, let D denote adjacent absolute differences, and let e_i be the last entry of D^i a (in increasing depth). The wall starts at 1 and stays there at an update exactly when the adjoining half-height is at most 1. After the already known updates pass, the first exposed update passes exactly when the composition of x ↦ |x−e_i|, in increasing i, sends the incoming half-gap x to {0,1}. Write B=1+sum e_i. No x>B can pass, and B always passes, by subtracting all the drivers until 1 remains.

If every e_i≤1+sum_{j>i} e_j, the full nonnegative safe set is [0,B] in integer units. Indeed, start at [0,1] and work back: the preimage of [0,b] under x ↦ |x−e| on x≥0 is [max(0,e−b),e+b]. The suffix condition makes the left endpoint zero at each step. This is a local certificate, not an assertion that an arbitrary collar has an interval of safe values. For example the grafted (1,2,4,6,3,6) in the linked work has a hole at x=6.

A useful sufficient variant: once a right-edge suffix is binary, count its ones. If that count plus one is at least the maximum driver in the remaining right-edge prefix, the suffix condition follows. The binary suffix can be read as ordinary mod-two Pascal values **after** its heights are independently certified to be binary. This does not assert that prime cones become binary uniformly, or that the next prime gap falls below B.

## Sharp bounded residue cost

Assume arbitrary integer inputs 1≤x≤M and the safe set on positive integers is [1,B], with M>B. The least modulus q that decides safety is **M**. For 1≤q≤B use the bad B+1 paired with the good B+1−q. For B<q<M use the good 1 paired with the bad 1+q. Modulo M is injective on the domain. A bank of residues gives exactly the equivalence classes of the lcm of its moduli, so it fails whenever that lcm is below M. In contrast one order comparison x≤B suffices. This is an exact worst-case distinction on the full bounded interval, not a lower bound after independently excluding some candidate x.

For a disconnected safe set with least positive element a and greatest B, the least modulus is **M−a+1** once M≥max(2B−a,B+a−1) and M>B. For q>B−a with q≤M−a, pair a with a+q. For q≤B−a use the first member of a+qZ above B, which is at most B+q≤M. At q=M−a+1, no upward collision from a safe value is in the domain. No downward collision exists either because M≥B+a−1 gives q≥B, whereas two positive values with the larger safe differ by at most B−1. Both bounds matter to this argument: for a single driver 19 the safe set is [18,20]; at M=22 the first draft's modulus 5 does not work (13 and 18 collide). Without an upper bound no finite congruence bank decides even when there are no holes.

## Genuine root and finite check

With consecutive primes from 2 through 23 the known half-gap right edge is (2,1,0,0,0,0,1), so B=5. The actual next prime 29 gives x=3 and passes. Replacing only the next endpoint by the prime 89 gives x=33, the same residue mod 30 (and endpoints congruent mod 60), but the adjacent half-height is 29 and the wall update is |1−2·29|=57. The failure in this extension is due to allowing a nonconsecutive endpoint, not a counterexample to Gilbreath.

In the replay below every one of the first 25,000 nonempty collars beginning at the prime 2 obeys the suffix test. The last endpoint checked as an incoming prime is 287149, and the largest B is 12825. This is finite evidence only. An [independent prime-rooted audit](https://github.com/eliottcassidy2000/math/blob/80973b4cf8ce0b11442a9ec2c939cbeedae85dae/research/gilbreath-cutoff-collar-antidiagonal-prime-audit.md) extended the suffix check through depth 32,768. The two distinct infinite obligations are justifying contiguous safe sets or a weaker replacement, and placing the true next prime inside that set.

```js
const limit=350000, bad=new Uint8Array(limit+1), p=[];
for(let j=2;j<=limit;j++) if(!bad[j]){
  if(j>2)p.push(j);
  if(j*j<=limit)for(let k=j*j;k<=limit;k+=j)bad[k]=1;
}
const e=new Int32Array(25000);
let max=0;
for(let k=1;k<=25000;k++){
  let z=(p[k]-p[k-1])/2;
  for(let i=0;i<k;i++){
    const old=e[i]; e[i]=z; z=Math.abs(z-old);
  }
  let s=0;
  for(let i=k-1;i>=0;i--){
    if(e[i]>s+1)throw Error('suffix condition at '+k);
    s+=e[i];
  }
  const B=s+1, x=(p[k+1]-p[k])/2;
  if(x>B)throw Error('next gap at '+k);
  max=Math.max(max,B);
}
if(max!==12825||p[25001]!==287149)throw Error('checksum');
```

## Three historical transfers

- [Polygonal minus sheet](https://github.com/eliottcassidy2000/math/blob/9edafc84f46405ddb406b791c5873af5cae55827/05-knowledge/results/collatz_coincidence_atlas_20260927.md): keeping a reflected branch makes a hidden region visible. For the folded ray both backward sheets must be kept when the suffix interval does not contain 0; discarding the reflected sheet cannot detect holes.
- [Chan–Pak physical free seam](https://github.com/eliottcassidy2000/math/blob/51f6e782fc8c0922dc5d22394a3eb6e3048c78a6/05-knowledge/results/chanpak_free_seam_second_move_20261117/README.md): a fixed congruence-compatible placement is not an exact small residual. Here one comparison decides placement even when any small-lcm residue bank provably cannot.
- [Integral Kummer overlap](https://github.com/eliottcassidy2000/math/blob/09d64aeb73fbec2fc9fe59182e9053096abe4aa6/05-knowledge/results/absolute_kummer_overlap_integral_clocks_20261209.md): the glue must retain more than the quotient's apparent agreement. The prime-rooted 29/89 control identifies the erased constraint concretely as consecutiveness, not primality or residue agreement.
