# Consecutive square-like shores need spread three two thirds of the time

Use [Euclid's limiting phase bands](https://github.com/eliottcassidy2000/abstract-structures/blob/8ee89818bcc2fd12bc8b3f7912f08ffcade7a9b2/abstract-concepts/erdos-rectangular-page-spread-generic-half-density.md). The limit for b=c+1 is neither the square value 1/4 nor the generic rectangular value 1/2: it is **2/3**.

Indeed t=a/(bc), x={a/b}, y={a/c} now obey y={x+t}. The pair (t,x) becomes uniform on the unit square by the geometric sum for Fourier characters (the character frequency is h₀+h₁c); the seam x+t=1 has zero limiting measure. More generally if b−c=d is any fixed nonnegative integer, y={x+dt}, and the same argument applies. The phase bands have null boundaries on this surface even for d=0, so their strict inequalities give the limit.

Write h={dt}. The first band x+y>1 and x,y>t occupies, at fixed t, length
```
g_t(h)+g_t(1−h),     g_t(u)=max(0,min(u−t,u/2)).
```
To see this, split x at 1−h and use y=x+h before the split and y=x+h−1 after it. Reflection across the centers of all three phases exchanges the first and second bands and preserves the surface. They are disjoint. Therefore the limiting spread-three proportion at fixed difference d is 1−2∫₀¹[g_t({dt})+g_t(1−{dt})]dt; this recovers 1/4 at d=0.

For d=1 the first g term is identically zero; the other equals (1−t)/2 up to t=1/3, then 1−2t up to t=1/2, then zero. Its integral is 1/6, proving the 2/3 claim. The first departure from a square therefore increases the obstruction more than passing to a generic aspect ratio. This is for the shared omission host, not unrestricted Erdős #600/#1033.
