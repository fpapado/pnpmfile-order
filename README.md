# pnpmfile `updateConfig` order with configuration dependencies

This repository demonstrates the order of pnpmfile hook calls, when autoloaded configuration dependencies are used.

The expectation, from reading the docs, is that first configuration dependencies will be called, and then the workspace's own pnpmfile. However, the opposite seems to happen.

This seems to happen both in pnpm 10.15.0 (the latest, at the time of writing), as well as any version over 10.8.0 (where auto-loading of config dependencies was introduced, at least for `@pnpm` packages).

## Instructions

```shell
# install the dependencies first
pnpm install

# patch plugin-better-defaults to log out its updateConfig invocation
patch -p1 < add-log.patch

pnpm install
```

Observe the console output:

```txt
own pnpmfile updateConfig
plugin-better-defaults pnpmfile updateConfig
```
