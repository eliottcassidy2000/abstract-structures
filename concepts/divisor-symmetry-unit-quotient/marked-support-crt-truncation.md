# Transfer a complete marked law without the joint CRT modulus

**Carrier:** independent local CRT channels in the model, with a possibly varying finite nonzero alphabet. On the real input each marked partial configuration corresponds to a single residue modulo the product of its named channel moduli.

**Operation:** truncate inclusion–exclusion by the number of nonzero marks, not by the number of available channels. An exact configuration with fewer than J hits has a remainder controlled by its J-mark extensions. Summing over every configuration charges each extension at most 2^J times. Large configurations are controlled by the same binomial moment. Thus a bound for weighted progression errors at partial-support products plus a factorial tail can transfer the **whole labelled law** in total variation.

**Failure test:** matching only first moments does not transfer a miss event whose model probability is very small. Multiplying every local modulus also destroys the usable arithmetic range. When physical moduli share factors, the product model needs replacement by a compatible joint law.

**Witnesses:** the [two preferred ordinary Type II colors](https://github.com/eliottcassidy2000/math/blob/875a45490f1868a6f7c6d193ec36497b446d2c31/research/erdos_straus_ordinary_prime_modulus_full_mark_vector_20261214.md) give independent Gaussian limits for their two counts; the [first-hit bank with every named witness class](https://github.com/eliottcassidy2000/math/blob/9f91555ec5dac8bc0adc82bb631cf936ea6fa66a/research/erdos_straus_prime_modulus_first_hit_sieve_subexponential_window_20261214.md) illustrates pricing a variable alphabet and transferring a rare miss probability. Neither is a guarantee for every prime.
