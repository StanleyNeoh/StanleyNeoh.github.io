"use client";

import { useState } from "react";
import { FileText, MessageCircle, NotebookPen } from "lucide-react";
import "./forest.css";

const nodes = {
  paper: {
    icon: FileText,
    title: "Attention Is All You Need",
    kind: "PDF",
    location: "The paper is the root of this tree.",
    context: "Opening the file starts no conversation. A branch can refer to the whole PDF or a specific selection.",
  },
  notes: {
    icon: NotebookPen,
    title: "My notes.md",
    kind: "Markdown",
    location: "A rectangle around the attention diagram in the PDF.",
    context: "This is a file on disk. Following the reference takes me back to the figure I was studying.",
  },
  chat: {
    icon: MessageCircle,
    title: "Why scale the dot product?",
    kind: "Conversation",
    location: "The scaling factor in section 3.2.1 of the PDF.",
    context: "The model can see the selected passage with nearby pages, or the whole paper, along with this chat’s history.",
  },
  followUp: {
    icon: MessageCircle,
    title: "Why would the gradients get small?",
    kind: "Follow-up",
    location: "A sentence about softmax in the first reply.",
    context: "The model gets the selected reply or the chat up to that reply, plus this branch’s history. The original PDF isn’t sent automatically.",
  },
};

type NodeId = keyof typeof nodes;

export function ForestDiagram() {
  const [selection, select] = useState<NodeId>("followUp");
  const current = nodes[selection];
  function node(id: NodeId) {
    const { icon: Icon, title, kind } = nodes[id];
    return (
      <button type="button" aria-pressed={selection === id} onClick={() => select(id)}>
        <Icon size={18} aria-hidden="true" />
        <span><small>{kind}</small>{title}</span>
      </button>
    );
  }
  return (
    <figure className="forest-diagram" aria-label="Example reading tree">
      <div className="forest-layout">
        <div className="forest-tree">
          {node("paper")}
          <ul>
            <li>{node("notes")}</li>
            <li>{node("chat")}
              <ul><li>{node("followUp")}</li></ul>
            </li>
          </ul>
        </div>
        <div className="forest-detail" aria-live="polite" aria-atomic="true">
          <strong>{current.kind}</strong>
          <p>{current.location}</p>
          <p>{current.context}</p>
        </div>
      </div>
      <figcaption>An example from a paper on attention. Select a node to trace its connection to the paper.</figcaption>
    </figure>
  );
}
