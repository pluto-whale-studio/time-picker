# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.0](https://github.com/pluto-whale-studio/time-picker/tree/v2.0.0) - 2026-01-18

### ⚠️ BREAKING CHANGES

- change type of input parameter `setDuration` for `InlineTimePicker` to `((fromPrevious: (previous: Duration) => Duration) => void)`

### 🐛 Bug Fixes

- calculate new state for selected wheel picker value from previous state

  - upgrade `@pluto-whale-studio/repeating-wheel-picker` from `^1.9.0` to `^1.9.1`

### 🚜 Refactor

- initialize in new organization and upgrade dependencies

  - use version 1.4.1 from previous organization and adjust it to use new organization name and links
  - upgrade `@pluto-whale-studio/repeating-wheel-picker` from `^1.2.1` to `^1.9.0`
  - change peer dependency versions to caret ranges

