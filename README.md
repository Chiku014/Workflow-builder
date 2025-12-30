# Workflow Builder UI

A visual workflow builder built using **React (Vite)** that allows users to create, edit, and manage dynamic workflows with actions, conditions (branches), and end nodes.

This project was developed as part of a **Frontend Intern Take-Home Assignment**, focusing on data modeling, component architecture, state management, and user experience.

---

## 🔗 Live Demo

👉 https://workflow-builder-khaki.vercel.app/

---

## 🛠 Tech Stack

- **React** (Functional Components + Hooks)
- **Vite**
- **JavaScript**
- **CSS (No UI libraries used)**

> ❌ No workflow/diagram libraries  
> ❌ No animation libraries  
> ✅ Pure React + CSS as required

---

## ✨ Features

### 🧩 Workflow Canvas
- Starts with a default **Start** node
- Visual tree-based layout
- Clear hierarchy between nodes

### 🔀 Node Types
- **Action Node**
  - Represents a single step
  - Allows only one sequential child
- **Branch (Condition) Node**
  - Supports **True / False** paths
  - Independent flows for each branch
- **End Node**
  - Terminal node with no children

### ✏️ Editing & Interaction
- Inline editing of node labels
- Add nodes dynamically after any valid node
- Delete nodes with automatic reconnection
- True / False branch selection for conditions

### 💾 Save Workflow
- Export the entire workflow as a **JSON file**
- Downloads directly to the user’s system
- Can be reused or persisted later

---

## 🧠 Data Modeling

The workflow is represented as a recursive tree structure:

- Each node has:
  - `id`
  - `type` (`action | branch | end`)
  - `label`
- Action nodes use `children`
- Branch nodes use `branches.true` and `branches.false`

This structure allows scalable and flexible workflow composition.

---

## 🧪 Running Locally

```bash
git clone https://github.com/<your-username>/workflow-builder.git
cd workflow-builder
npm install
npm run dev

