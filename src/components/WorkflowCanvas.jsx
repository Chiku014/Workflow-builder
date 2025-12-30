import Node from "./Node";

export default function WorkflowCanvas({ workflow, setWorkflow }) {
  /* ---------- CREATE NODE ---------- */
  const createNode = (type) => {
    if (type === "action") {
      return {
        id: crypto.randomUUID(),
        type: "action",
        label: "New Action",
        children: []
      };
    }

    if (type === "branch") {
      return {
        id: crypto.randomUUID(),
        type: "branch",
        label: "Condition",
        branches: { true: [], false: [] }
      };
    }

    return {
      id: crypto.randomUUID(),
      type: "end",
      label: "End"
    };
  };

  /* ---------- ADD NODE ---------- */
  const addNode = (parentId, type, branchKey = "true") => {
    const newNode = createNode(type);

    const addRecursively = (node) => {
      if (!node) return;

      if (node.id === parentId) {
        if (node.type === "action") {
          node.children = [newNode];
        } else if (node.type === "branch") {
          node.branches[branchKey].push(newNode);
        }
        return;
      }

      node.children?.forEach(addRecursively);
      node.branches?.true.forEach(addRecursively);
      node.branches?.false.forEach(addRecursively);
    };

    const updated = structuredClone(workflow);
    addRecursively(updated);
    setWorkflow(updated);
  };

  /* ---------- DELETE NODE ---------- */
  const deleteNode = (nodeId) => {
    const deleteRecursively = (node) => {
      if (!node) return;

      if (node.children) {
        const idx = node.children.findIndex((c) => c.id === nodeId);
        if (idx !== -1) {
          const deleted = node.children[idx];
          node.children.splice(idx, 1);
          if (deleted.children?.length) {
            node.children.push(...deleted.children);
          }
          return;
        }
        node.children.forEach(deleteRecursively);
      }

      if (node.branches) {
        ["true", "false"].forEach((key) => {
          const idx = node.branches[key].findIndex((c) => c.id === nodeId);
          if (idx !== -1) {
            const deleted = node.branches[key][idx];
            node.branches[key].splice(idx, 1);

            if (deleted.branches?.true?.length) {
              node.branches[key].push(...deleted.branches.true);
            } else if (deleted.children?.length) {
              node.branches[key].push(...deleted.children);
            }
            return;
          }
          node.branches[key].forEach(deleteRecursively);
        });
      }
    };

    const updated = structuredClone(workflow);
    deleteRecursively(updated);
    setWorkflow(updated);
  };

  /* ---------- EDIT NODE ---------- */
  const editNode = (nodeId, newLabel) => {
    if (!newLabel) return;

    const editRecursively = (node) => {
      if (!node) return;

      if (node.id === nodeId) {
        node.label = newLabel;
        return;
      }

      node.children?.forEach(editRecursively);
      node.branches?.true.forEach(editRecursively);
      node.branches?.false.forEach(editRecursively);
    };

    const updated = structuredClone(workflow);
    editRecursively(updated);
    setWorkflow(updated);
  };

  if (!workflow) return null;

  return (
    <Node
      node={workflow}
      onAdd={addNode}
      onDelete={deleteNode}
      onEdit={editNode}
      isRoot
    />
  );
}
