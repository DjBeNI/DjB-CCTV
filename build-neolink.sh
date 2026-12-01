#!/bin/bash
# Builds the static aarch64 Neolink used by the app (GStreamer-free "native" RTSP backend).
# Run it from the folder that contains neolink-playback.patch. Needs git, rustup, zig and cargo-zigbuild. These are the standard steps; the published
# binary was built with an equivalent but different toolchain setup.
set -e
git clone https://github.com/onemorepereira/neolink neolink-src
cd neolink-src
git checkout 53345c388b5f207f79fed613176894f0d92fbd12
# recordings (list / play): our patch, part of the source offer for the AGPL binary
git apply ../neolink-playback.patch
rustup target add aarch64-unknown-linux-musl
cargo zigbuild --release --locked --no-default-features --features native-rtsp --target aarch64-unknown-linux-musl
cp target/aarch64-unknown-linux-musl/release/neolink ../neolink
