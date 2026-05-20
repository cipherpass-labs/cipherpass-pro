.PHONY: build test clean deploy

build:
	cargo build --target wasm32-unknown-unknown --release

build-opt:
	cargo build --target wasm32-unknown-unknown --release
	soroban contract optimize --wasm target/wasm32-unknown-unknown/release/cipherpass_identity.wasm

test:
	cargo test

clean:
	cargo clean

deploy:
	soroban contract deploy --wasm target/wasm32-unknown-unknown/release/cipherpass_identity.wasm --source ./identity_secret.key

invoke:
	soroban contract invoke --id $(CONTRACT_ID) -- $(FUNCTION) $(ARGS)
