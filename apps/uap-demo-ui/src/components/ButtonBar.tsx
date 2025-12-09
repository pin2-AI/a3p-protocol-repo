import type { UAPEvent } from "@uap/protocol";

export default function ButtonBar({
  send
}: {
  send: (event: UAPEvent) => void;
}) {
  return (
    <div className="flex gap-2 mt-2">
      <button
        className="bg-blue-500 text-white px-3 py-1 rounded"
        onClick={() =>
          send({
            type: "agent",
            name: "joke",
            routing: { from: "ui", to: "gemini" },
            payload: { topic: "AI" }
          })
        }
      >
        Joke (Autogen)
      </button>

      <button
        className="bg-green-600 text-white px-3 py-1 rounded"
        onClick={() =>
          send({
            type: "tool",
            name: "list-files",
            routing: { from: "ui", to: "file-tool" },
          })
        }
      >
        List Files (Tool)
      </button>

      <button
        className="bg-purple-600 text-white px-3 py-1 rounded"
        onClick={() =>
          send({
            type: "agent",
            name: "validate",
            routing: { from: "ui", to: "agno" },
            payload: { summary: "Test summary" }
          })
        }
      >
        Validate (Agno)
      </button>
    </div>
  );
}
