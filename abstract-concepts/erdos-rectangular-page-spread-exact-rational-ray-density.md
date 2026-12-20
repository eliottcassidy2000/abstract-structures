# Spread-three density on exact rational shore rays

Let b=kg,c=lg, with fixed coprime positive integers k,l and g→∞. In the first block 0≤a<bc of the two-sided single-omission host, the fraction needing page spread three tends to
```
1/4                 if k=l=1;
1/2 - 1/(6kl)      if k!=l.
```
Thus 1:2 shores give 5/12, 1:3 give 4/9, and 2:3 give 17/36. This supplements [Euclid's generic half-density](https://github.com/eliottcassidy2000/abstract-structures/blob/8ee89818bcc2fd12bc8b3f7912f08ffcade7a9b2/abstract-concepts/erdos-rectangular-page-spread-generic-half-density.md), rather than claiming irrational or near-rational rays behave like exact rational multiples. This is the shared Erdős host only.

## Exact limiting phases

The usual phases are t=a/(bc), x=(a mod b)/b, y=(a mod c)/c. Write a=q·klg+r with 0≤q<g and 0≤r<klg. Then t=q/g+O(1/g) and (x,y)=({lu},{ku}) for u=r/(klg). Hence t,u tend to two independent uniforms, but x,y stay correlated. Using the [finite capacity tests](https://github.com/eliottcassidy2000/math/blob/a25f03e3c7c311c0b03cf9a4b06ec03ed76b30ec/research/hardy-erdos-rectangular-omission-six-inequality-spread-classifier.md), the two ways to attain spread at most two have limiting inequalities
```
x+y>1 and t<min(x,y);
x+y<1 and t>max(x,y).
```
For instance H/(bc)=t(x+y−1)+o(1), while (H+LM−rs)/(bc)=(1−t)(1−x−y)+o(1). The limiting boundaries are finite unions of line segments in the (t,u) square, hence have measure zero. The two test regions have equal measure by reflection.

Let D=E|x−y|, S=E|x+y−1|. The first region has measure E[min(x,y) 1(x+y>1)]=(1−D+S)/4: under (x,y)↦(1−x,1−y), the absolute difference is invariant and the sum is sent to its complement about 1. So the spread-three density is (1+D−S)/2.

## Two reductions of the absolute values

For −1≤z≤1, |z|=z²+1/6−B₂({z}), with B₂(v)=v²−v+1/6. If k≠l, both fractional parts {x−y}={(l−k)u} and {x+y−1}={(l+k)u} are uniform, so the two Bernoulli terms average to zero. Thus
```
D−S = E((x−y)²−(x+y−1)²) = −4 Cov(x,y).
```
Split klu=N+V with integer N uniform in 0,…,kl−1, V uniformly distributed and independent. Then x=((N mod k)+V)/k and y=((N mod l)+V)/l. By CRT the two integer parts are independent. The covariance is entirely the shared V, namely Var(V)/(kl)=1/(12kl). In the square case x=y, so D=0, S=1/2 directly.

At g=400, the exact finite classifier gives fractions 0.40574375, 0.4343083333, and 0.46546875 on 1:2, 1:3, and 2:3 rays. The difference between a limit and a finite census is real.

Three archive lenses: [codec panel-dependent aggregation](https://github.com/eliottcassidy2000/math/blob/14b9635dcc08e16ffb220f8799f775cdd9791b15/05-knowledge/results/tc_photo.out) warns against averaging away a class; [Farey-mediant boundary signs](https://github.com/eliottcassidy2000/math/blob/ef0827051f330b7bf082adab4c10aa9cf47644a9/05-knowledge/hypotheses/HYP-2930-lrc14-farey-mediant-tournament-interface.md) distinguish equality from a genuine escape; [Collatz unit-gap sheet clocks](https://github.com/eliottcassidy2000/math/blob/115a6e16243fa5fb85664b4d6e1061e9f87b212b/05-knowledge/results/collatz_mod6_20260922_lead_reflection.md) show how nearly identical local maps can retain different marked clocks. These are analogies, not inputs to the density proof.
