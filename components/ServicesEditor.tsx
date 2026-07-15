"use client";

import type { ServiceItem } from "@/lib/types";

interface ServicesEditorProps {
  services: ServiceItem[];
  onChange: (services: ServiceItem[]) => void;
}

export default function ServicesEditor({ services, onChange }: ServicesEditorProps) {
  function addService() {
    onChange([
      ...services,
      { id: crypto.randomUUID(), name: "", description: "", price: "" },
    ]);
  }

  function updateService(id: string, patch: Partial<ServiceItem>) {
    onChange(services.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  }

  function removeService(id: string) {
    onChange(services.filter((s) => s.id !== id));
  }

  return (
    <div className="space-y-3">
      {services.map((service, index) => (
        <div
          key={service.id}
          className="rounded-xl border border-brand-100 bg-brand-50/50 p-4"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="grid flex-1 gap-3 sm:grid-cols-3">
              <input
                className="input"
                placeholder={`Service ${index + 1} name`}
                value={service.name}
                onChange={(e) => updateService(service.id, { name: e.target.value })}
              />
              <input
                className="input sm:col-span-1"
                placeholder="Price (optional)"
                value={service.price}
                onChange={(e) => updateService(service.id, { price: e.target.value })}
              />
              <input
                className="input sm:col-span-1"
                placeholder="Short description (optional)"
                value={service.description}
                onChange={(e) =>
                  updateService(service.id, { description: e.target.value })
                }
              />
            </div>
            <button
              type="button"
              onClick={() => removeService(service.id)}
              className="btn-danger shrink-0 px-3 py-2"
              aria-label="Remove service"
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      <button type="button" onClick={addService} className="btn-secondary">
        + Add service
      </button>
    </div>
  );
}
