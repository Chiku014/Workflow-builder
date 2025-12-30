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

## ⚙️ How It Works

- The application initializes with a **Start** node as the root of the workflow.
- Users can add **Action**, **Branch**, or **End** nodes dynamically.
- Action nodes allow a single sequential flow.
- Branch nodes split the workflow into **True** and **False** paths.
- Each node can be edited inline or deleted safely without breaking the flow.
- The entire workflow is maintained as a recursive JSON structure in state.
- Clicking **Save Workflow** exports the workflow as a downloadable JSON file.

## 🧠 Design Decisions & Assumptions

- The workflow is modeled as a recursive tree structure for scalability.
- Branch nodes explicitly separate **True** and **False** paths for clarity.
- No third-party UI or workflow libraries were used, as per requirements.
- Layout prioritizes readability over auto-positioning or drag-and-drop.
- Saving the workflow exports JSON for easy future persistence or backend integration.


