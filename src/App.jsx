import { useState } from "react";
import WorkflowCanvas from "./components/WorkflowCanvas";
import { initialWorkflow } from "./utils/initialWorkflow";

export default function App() {
  const [workflow, setWorkflow] = useState(initialWorkflow);

  const handleSave = () => {
    const data = JSON.stringify(workflow, null, 2);

    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "workflow-builder.json";
    document.body.appendChild(a);
    a.click();

    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ padding: "24px" }}>
      {/* HEADER */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "16px"
        }}
      >
        <h2>Workflow Builder</h2>

        <button
          onClick={handleSave}
          style={{
            background: "#4f46e5",
            color: "#ffffff",
            border: "none",
            padding: "8px 16px",
            borderRadius: "8px",
            fontWeight: "500",
            cursor: "pointer"
          }}
        >
          💾 Save Workflow
        </button>
      </div>

      {/* CANVAS */}
      <div
        style={{
          background: "#ffffff",
          padding: "24px",
          borderRadius: "12px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
          minHeight: "80vh"
        }}
      >
        <WorkflowCanvas workflow={workflow} setWorkflow={setWorkflow} />
      </div>
    </div>
  );
}
