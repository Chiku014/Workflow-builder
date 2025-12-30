import { useState } from "react";

export default function Node({
  node,
  onAdd,
  onDelete,
  onEdit,
  isRoot
}) {
  if (!node) return null;

  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(node.label);

  const save = () => {
    if (!value.trim()) return;
    onEdit(node.id, value);
    setEditing(false);
  };

  return (
    <div
      style={{
        border: "1px solid #c7d2fe",
        padding: "14px",
        borderRadius: "10px",
        width: "240px",
        marginBottom: "24px", // ⭐ spacing fix
        background: "#ffffff",
        boxShadow: "0 4px 10px rgba(0,0,0,0.04)"
      }}
    >
      {/* LABEL */}
      {editing ? (
        <>
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            style={{ width: "100%" }}
          />
          <div style={{ marginTop: "6px" }}>
            <button onClick={save}>Save</button>{" "}
            <button onClick={() => setEditing(false)}>Cancel</button>
          </div>
        </>
      ) : (
        <>
          <strong style={{ fontSize: "14px" }}>{node.label}</strong>
          <div style={{ fontSize: "11px", color: "#6b7280" }}>
            {node.type.toUpperCase()}
          </div>
        </>
      )}

      {/* ACTION BUTTONS */}
      {!editing && node.type === "action" && (
        <div style={{ marginTop: "8px" }}>
          <button onClick={() => onAdd(node.id, "action")}>+ Action</button>{" "}
          <button onClick={() => onAdd(node.id, "branch")}>+ Branch</button>{" "}
          <button onClick={() => onAdd(node.id, "end")}>+ End</button>
        </div>
      )}

      {/* EDIT / DELETE */}
      {!editing && (
        <div style={{ marginTop: "8px" }}>
          <button onClick={() => setEditing(true)}>Edit</button>{" "}
          {!isRoot && (
            <button
              style={{ color: "red" }}
              onClick={() => onDelete(node.id)}
            >
              Delete
            </button>
          )}
        </div>
      )}

      {/* ACTION CHILDREN */}
      {node.type === "action" &&
        node.children?.map((child) => (
          <Node
            key={child.id}
            node={child}
            onAdd={onAdd}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}

      {/* BRANCH CHILDREN */}
      {node.type === "branch" && (
        <div
          style={{
            display: "flex",
            gap: "16px",
            marginTop: "16px",
            alignItems: "flex-start" // ⭐ MAIN OVERLAP FIX
          }}
        >
          {/* TRUE COLUMN */}
          <div
            style={{
              flex: 1,
              background: "#f0fdf4",
              border: "1px dashed #86efac",
              padding: "10px",
              borderRadius: "8px",
              minHeight: "60px" // ⭐ space reservation
            }}
          >
            <strong style={{ color: "#15803d" }}>TRUE</strong>
            <div style={{ marginTop: "6px" }}>
              <button onClick={() => onAdd(node.id, "action", "true")}>
                + Action
              </button>
            </div>

            {node.branches.true.map((child) => (
              <Node
                key={child.id}
                node={child}
                onAdd={onAdd}
                onDelete={onDelete}
                onEdit={onEdit}
              />
            ))}
          </div>

          {/* FALSE COLUMN */}
          <div
            style={{
              flex: 1,
              background: "#fef2f2",
              border: "1px dashed #fca5a5",
              padding: "10px",
              borderRadius: "8px",
              minHeight: "60px" // ⭐ space reservation
            }}
          >
            <strong style={{ color: "#b91c1c" }}>FALSE</strong>
            <div style={{ marginTop: "6px" }}>
              <button onClick={() => onAdd(node.id, "action", "false")}>
                + Action
              </button>
            </div>

            {node.branches.false.map((child) => (
              <Node
                key={child.id}
                node={child}
                onAdd={onAdd}
                onDelete={onDelete}
                onEdit={onEdit}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
