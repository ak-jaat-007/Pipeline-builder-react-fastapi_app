# 🚀 Pipeline Builder Frontend Technical Project

## Overview

This project is a pipeline builder application built using **React + ReactFlow (Frontend)** and **FastAPI (Backend)**.

Users can:
- Create pipelines using draggable nodes
- Connect nodes with edges
- Dynamically configure text nodes
- Submit the pipeline to the backend
- Receive analysis including:
  - Total number of nodes
  - Total number of edges
  - Whether the pipeline forms a Directed Acyclic Graph (DAG)

---

# 🏗 Architecture

## 1️⃣ Node Abstraction

To avoid duplication across node types, a reusable `BaseNode` component was created.

All nodes (Input, Output, LLM, Text, and 5 additional nodes) extend this abstraction.

### Benefits:
- Centralized styling
- Shared layout (header + body)
- Configurable accent color
- Consistent handle styling
- Easy scalability for future nodes

### Additional Nodes Created:
- Email Node
- Filter Node
- CSV Node
- Sentiment Node
- Webhook Node

These nodes demonstrate how easily new node types can be created using the abstraction.

---

# 🎨 Styling Approach

The UI was redesigned using:
- Chakra UI (custom theme)
- ReactFlow (custom dark canvas)
- Glass-style node components
- Smooth hover animations
- Unified typography using Inter font

Design goals:
- Clean SaaS-style layout
- Visual hierarchy
- Subtle animations
- Professional aesthetic

---

# 🧠 Text Node Logic (Dynamic Behavior)

The Text node was enhanced with two major features:

## 1️⃣ Auto-Resizing

The Text node dynamically adjusts its width and height based on user input, improving visibility and usability.

## 2️⃣ Dynamic Variable Handles

When users enter a variable using double curly braces:

```js
{{variableName}}
```

The system:
- Detects valid JavaScript variable names via parsing logic
- Dynamically creates a new handle on the left side
- Removes the handle if the variable is deleted

This ensures the UI always reflects the text content.

---

# 🔌 Backend Integration

Frontend integrates with FastAPI backend via:

```
POST /pipelines/parse
```

### Sent Payload:

```json
{
  "nodes": [...],
  "edges": [...]
}
```

### Backend Response:

```json
{
  "num_nodes": int,
  "num_edges": int,
  "is_dag": bool
}
```

### DAG Detection

The backend verifies whether the pipeline forms a Directed Acyclic Graph using graph traversal logic.

---

# 📊 Result Display

Instead of using a default browser alert, a custom overlay result card was implemented to:
- Display node and edge counts
- Indicate DAG validity using color-coded badges
- Maintain smooth ReactFlow interaction without freezing

---

# 🛠 Tech Stack

Frontend:
- React
- ReactFlow
- Chakra UI
- JavaScript (ES6)

Backend:
- Python
- FastAPI

---

# ⚙️ Running the Project

## Frontend

```bash
cd frontend
npm install
npm start
```

App runs at:
```
http://localhost:3000
```

## Backend

```bash
cd backend
uvicorn main:app --reload
```

Backend runs at:
```
http://127.0.0.1:8000
```

---

# 📁 Project Structure (Frontend)

```
src/
│
├── nodes/
│   ├── BaseNode.js
│   ├── inputNode.js
│   ├── llmNode.js
│   ├── outputNode.js
│   ├── textNode.js
│   ├── EmailNode.js
│   ├── FilterNode.js
│   ├── CsvNode.js
│   ├── SentimentNode.js
│   └── WebhookNode.js
│
├── submit.js
├── ui.js
├── draggableNode.js
├── App.js
└── index.js
```

---

# ✅ Project Coverage

| Part | Status |
|------|--------|
| Node Abstraction | Completed |
| Styling | Completed |
| Text Node Dynamic Logic | Completed |
| Backend Integration | Completed |

---

# 🖼 Application Preview

## Main Interface

<img src="./frontend/screenshots/Ui_overview.png" width="900" />

## Cycle Detection Result

<img src="./frontend/screenshots/Cycle_detected_Case.png" width="600" />

## Dynamic Text Node Handles

<img src="./frontend/screenshots/text-node-dynamic.png" width="600" />

## Valid DAG Detection Result

<img src="./frontend/screenshots/Valid_Dag_case.png" width="600" />

---

# 🧩 Design Decisions

### Why a BaseNode Abstraction?
A shared BaseNode component ensures scalability and consistency across all node types.  
This reduces duplication and makes it easy to introduce new nodes with minimal code changes.

### Why Custom Result Overlay Instead of Default Alert?
Using a custom overlay avoids browser-native alerts and ensures smooth interaction with ReactFlow without UI freezes.

### Why Dark Canvas?
A dark ReactFlow canvas improves visual contrast and aligns with modern SaaS design patterns, making nodes more readable.

---

# 🎯 Final Notes

This implementation focuses on:
- Clean abstraction
- Maintainable architecture
- Dynamic UI behavior
- Smooth frontend-backend integration
- Professional UI polish

The goal was to build a scalable and extensible pipeline builder system rather than implementing production-level business logic within each node.