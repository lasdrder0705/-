# Gemini CLI Installation Report

## Status
**Installed, but requires Node.js upgrade.**

## Details
- **Package**: `@google/gemini-cli`
- **Installation Method**: Global npm install (`npm install -g @google/gemini-cli`)
- **Current Node.js Version**: v18.19.0
- **Required Node.js Version**: v20.0.0 or higher (estimated based on error)

## Issue Encountered
When running `gemini --version`, the following error occurs:
```
SyntaxError: Invalid regular expression flags
```
This error indicates that the CLI uses modern JavaScript features (likely regex `v` flag) that are not supported in Node.js v18.

## Recommended Action
Please upgrade your Node.js installation to the latest LTS version (v20 or v22).
You can download it from [nodejs.org](https://nodejs.org/).

After upgrading, you should be able to run the CLI using:
```bash
gemini --version
```
or
```bash
npx @google/gemini-cli chat
```
