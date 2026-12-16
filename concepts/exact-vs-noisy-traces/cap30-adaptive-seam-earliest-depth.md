# Optimize the last available depth as well as the tap count

The earliest prefix with enough Hamming distance need not automatically admit a tap-optimal adaptive decoder. In the cap-30 seam it does: depths through 122 suffice for fifteen taps against one lie, and depths through 126 suffice for sixteen with one lie and one flagged erasure. A basis-first strategy tracks which of its eleven single-coordinate alternatives already spent the lie.

[Explicit certificates](https://github.com/eliottcassidy2000/math/blob/67e2c2444660b1ef2f4b25ec27b421f6c602baf1/research/gilbreath-cap30-adaptive-one-lie-and-one-erasure-sharp.md). The depth cap is not a chronological-query constraint.
