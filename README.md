# Universal Agent Protocol (UAP)

A monorepo implementing a **Universal Agent Protocol (UAP)**—a unified event bus and schema for connecting UIs, agents, tools, runtimes, and adapters across JavaScript/TypeScript and Python.

This repository provides:

* **Canonical protocol/schema** (TypeScript + JSON Schema)
* **SDKs** for JS, React, and Python
* **Node & Python runtimes**
* **Adapters** (LangChain, Autogen, Agno, CopilotKit, Google ADK)
* **Tools** (file, search) in TS & Python
* **Utilities** for logging & event helpers
* **Example UI** (Vite + React)

---

## Table of Contents

* [What is UAP](#what-is-uap)
* [Repo Structure](#repo-structure)
* [Prerequisites](#prerequisites)
* [Setup (JS/TS)](#setup-jsts)
* [Setup (Python)](#setup-python)
* [Testing the System](#testing-the-system)
* [Publishing (NPM & PyPI)](#publishing-npm--pypi)
* [Scripts](#scripts)
* [Troubleshooting](#troubleshooting)
* [License](#license)

---

# What is UAP

The **Universal Agent Protocol** defines a common event format (`UAPEvent`) that enables:

* Agent ↔ Tool ↔ UI interoperability
* Multi-language runtimes (JS + Python)
* Pluggable adapters (LangChain, Autogen, Agno, CopilotKit, etc.)
* Consistent messaging across ecosystems

UAP is designed to be:

* **Framework-agnostic**
* **Language-agnostic**
* **Extensible**
* **Easy to plug into any agent framework**

---

# Repo Structure

```
/packages
  protocol/
  sdk-js/
  sdk-react/
  sdk-py/
  adapters/ts/*
  adapters/py/*
  tools/ts/*
  tools/py/*
  utils/ts/logger
  utils/ts/event-helpers
  utils/py
/apps
  uap-node-server
  uap-python-server
  uap-demo-ui
```

---

# Prerequisites

### JavaScript / TypeScript

* Node 18+
* pnpm

Install pnpm:

```
npm install -g pnpm
```

### Python

* Python 3.10+
* Recommended: `uv`

Install uv:

```
pip install uv
```

### Publishing tools

```
pip install build twine
npm login
```

---

# Setup (JS/TS)

### Install dependencies

```
pnpm install
```

### Build all TypeScript packages

```
pnpm -r build
```

### Start Node runtime

```
pnpm --filter uap-node-server dev
```

### Start demo UI

```
pnpm --filter uap-demo-ui dev
```

Open: `http://localhost:5173`

---

# Setup (Python)

### Install for each Python package

Example:

```
cd packages/sdk-py
uv sync
```

```
cd apps/uap-python-server
uv sync
```

### Start Python runtime

```
uvicorn app.main:app --reload --port 8001
```

---

# Testing the System

### UI → Node Runtime

1. Start Node server and UI
2. Send messages via ChatPanel
3. Check Node logs for incoming UAP events

### Tools test

UI:

```
sendEvent({ type:"tool", name:"file.read", payload:{ path:"./README.md" } })
```

Node returns file content.

### Adapter test

```
sendEvent({ type:"agent", name:"test-langchain", payload:{ msg:"hello" } })
```

LangChainAdapter placeholder responds.

### Python client → Node runtime

```
from uap.client import UAPClient
```

Connect & send events to WS server.

---

# Publishing (NPM & PyPI)

## NPM (JS/TS packages)

Add script to root package.json:

```
"publish:all": "pnpm -r build && pnpm -r --filter \"packages/protocol\" --filter \"packages/sdk-js\" --filter \"packages/sdk-react\" --filter \"packages/utils/ts/logger\" --filter \"packages/utils/ts/event-helpers\" --filter \"packages/tools/ts/*\" --filter \"packages/adapters/ts/*\" publish --access public"
```

Run:

```
pnpm publish:all
```

## PyPI (Python packages)

```
python -m build
twine upload dist/*
```

To test:

```
twine upload --repository testpypi dist/*
```

---

# Scripts

* `pnpm install` — install JS deps
* `pnpm -r build` — build everything
* `pnpm --filter uap-node-server dev` — run Node server
* `pnpm --filter uap-demo-ui dev` — run UI
* `pnpm publish:all` — publish all JS packages

---

# Troubleshooting

### Cannot find `@uap/protocol` types

* Build protocol first: `pnpm --filter @uap/protocol build`
* Ensure tsconfig paths point to `dist`

### Python uv sync fails with file path

Use absolute PEP 508 path on Windows:

```
uap-sdk @ file:///D:/path/to/repo/packages/sdk-py
```

### React import errors in sdk-js

`useUAP` must be in `sdk-react`, not sdk-js.

---

# License

MIT (or specify your license).
