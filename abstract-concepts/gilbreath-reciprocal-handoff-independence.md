# Distinct raw reflection centers give independent pairs of parity tests

Use the [palindromic-prefix handoff filter](https://github.com/eliottcassidy2000/math/commit/c480f2300723278ab396c53605ce8c39bfd49e87). Its Pascal-XOR checks at raw width n are represented by reciprocal polynomials about (n−1)/2, regardless of the comparison depth r. Two distinct reflection centers cannot share a nonzero check polynomial. Hence any two different raw widths give pairwise independent tests on a fair binary tape, even at different prescribed depths. At one width the tests instead nest. Three different widths need not give joint independence.

The pass probability is 2^−floor((n−r)/2). Pairwise independence gives a sharp series test for infinitely many passes at any predetermined depth schedule, with critical retained width about 2 log₂ n (the next cutoff is 2 log₂ log n). It also gives a fixed-depth mean of three and variance 4/3. This is a model for calibration, not a distribution proved for primes or for integer folds.

[Proof and finite checks](https://github.com/eliottcassidy2000/math/blob/6961f489674df101089ba612cb94b9c035a807ab/research/gilbreath_random_parity_handoffs_reciprocal_independence_20261214.md).
