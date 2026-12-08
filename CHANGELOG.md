# Changelog

All notable changes to `network-connection-toolkit` will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-08

### Added
- Initial Vite + TypeScript + native HTML/CSS local-first toolkit architecture with dark/light theme support.
- Local Clash / Mihomo YAML Configuration Validator (`src/tools/yaml-validator/`) with syntax error line/column reporting, indentation/tab checks, port range checks, DNS/TUN structural checks, duplicate proxy/group detection, reference checks, sample configs, and copyable text reports.
- Interactive Network Troubleshooting Wizard (`src/tools/troubleshooting/`) covering 9 real-world scenarios across Windows, macOS, Linux, iOS, and Android with symptom branching and copyable CLI commands.
- Extensible Client Knowledge Reference (`src/data/clients.ts`) covering Clash Verge Rev, Mihomo, Clash Meta, v2rayN, v2rayNG, Shadowrocket, Stash, Quantumult X, and sing-box with verified official links.
- Single-brand service showcase module (`src/data/brand.ts`) with extensible schema, empty-state handling, URL validation, and mandatory commercial promotion disclosure.
- GitHub repository governance and discovery files: Issue templates, Pull Request template, GitHub Pages deployment workflow, `CONTRIBUTING.md`, `SECURITY.md`, `LICENSE-STATUS.md`, and `docs/` playbooks.
