# Guitar Studio 16.0 Intel — Intelligent Fusion

Based on the existing 15.3 Lite release, not a downgrade to the uploaded 15.0 archive. Original BTC and CREMA ONNX model files, feature extraction, native CPU runtime, model checksums, offline architecture, HPSS/HPCP-style acoustic worker, automatic Beat This rhythm option, four practice views and project identifier are retained.

The native fusion now combines per-frame model distributions using an adaptive weight derived from their top-two margins, corroborating pitch and root evidence, and a bounded dynamic temporal path. Strong agreement and acoustic changes reduce the switching penalty so brief passing chords are not automatically discarded. A short no-chord gap can be bridged only with corroboration from both pitch representations. Bass inversions require agreement between neural and acoustic low-register estimates over multiple frames. The existing conservative Harmony151 correction still runs afterward. No new model assets or dependencies. Chord vocabulary is unchanged; add9 is not newly supported.

Synthetic fixtures cover a one-frame passing chord, suspended chord, explicit no-chord boundaries, inversion, missing spectral evidence, and monotonic times. The Intel package build executes them and the existing real-model smoke test. These tests are not a benchmark of real-song accuracy or speed. Reanalysis is manual; saved projects keep their original analysis and edits.

No claim is made that probabilities are calibrated or that Beat This is newly integrated. The native CPU engine was already present in 15.3.
