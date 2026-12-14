# A return gate that only uses upstream ratios

The [first late-six stencil](hofstadter-two-sided-saturation-first-late-six.md) makes two earlier jumps compete. Before or at n−10, their endpoints read (7,B) and (L,n−2−B) with L≤B−7. If the largest upward increment through that row is J, then n≤3J+9. If the largest successive ratio is R, then n≤7R²+2. Both are [exact necessary bounds](https://github.com/eliottcassidy2000/math/commit/02ab86108a432d34640da7c9eab1ecc426c17362), not a bound on the actual trajectory's jumps at all time. The first bound and second bound need not use the same pair.

For a finite check, the maximum successive ratio through 2^23 is 2 (use integer cross multiplication, so no floating-point cutoff). A global ratio bound of 2 would rule out all later sixes since the horizon would be n≤30 and those indices are already checked. This is a conditional target, not a global ratio theorem.
