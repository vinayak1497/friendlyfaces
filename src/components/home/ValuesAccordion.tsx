"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { CORE_VALUES } from "@/data/content";

export default function ValuesAccordion() {
  const [open, setOpen] = useState(0);

  return (
    <div className="values" data-anim="stagger">
      {CORE_VALUES.map((value, i) => {
        const isOpen = open === i;
        return (
          <div
            key={value.index}
            className="value-row"
            data-open={isOpen ? "true" : "false"}
            data-accent={value.accent}
            data-stagger-item
          >
            <button
              type="button"
              className="value-row__trigger"
              aria-expanded={isOpen}
              aria-controls={`value-panel-${i}`}
              id={`value-trigger-${i}`}
              onClick={() => setOpen(isOpen ? -1 : i)}
            >
              <span className="value-row__index">{value.index}</span>
              <span className="value-row__title">{value.title}</span>
              <span className="value-row__sub">{value.subtitle}</span>
              <span className="value-row__icon" aria-hidden="true">
                <Plus />
              </span>
            </button>
            <div
              className="value-row__panel"
              id={`value-panel-${i}`}
              role="region"
              aria-labelledby={`value-trigger-${i}`}
              aria-hidden={!isOpen}
            >
              <div className="value-row__panel-inner">
                <p>{value.body}</p>
              </div>
            </div>
            <span className="value-row__bar" aria-hidden="true" />
          </div>
        );
      })}
    </div>
  );
}
