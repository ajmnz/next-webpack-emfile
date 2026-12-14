# Next.js webpack EMFILE

Node.js 24 and Yarn 4.

```sh
yarn install --immutable
bash -c 'ulimit -n 1024 && yarn build'
```

Webpack compiles, then file tracing fails with `EMFILE` on Next.js `16.6.0-canary.18`. The same build completes at a limit of 4096.
