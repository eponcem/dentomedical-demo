(function () {
  'use strict';

  if (window.__deltomedicalReservaLoaded) {
    return;
  }
  window.__deltomedicalReservaLoaded = true;

  const STYLE_ID = 'dm-reserva-styles';
  const DIALOG_ID = 'dm-reserva-dialog';

  const SPECIALTIES = [
    {
      name: 'Evaluación dental',
      aliases: ['evaluacion', 'evaluacion dental', 'diagnostico', 'consulta', 'general']
    },
    {
      name: 'Limpieza dental',
      aliases: ['limpieza', 'limpieza dental', 'higiene', 'profilaxis', 'destartraje']
    },
    {
      name: 'Ortodoncia',
      aliases: ['ortodoncia', 'frenillos', 'brackets', 'alineadores']
    },
    {
      name: 'Implantes dentales',
      aliases: ['implantes', 'implante', 'implantes dentales', 'implantologia']
    },
    {
      name: 'Estética dental',
      aliases: ['estetica', 'estetica dental', 'blanqueamiento', 'carillas', 'diseno de sonrisa']
    },
    {
      name: 'Odontopediatría',
      aliases: ['odontopediatria', 'pediatria', 'infantil', 'ninos', 'niños']
    }
  ];

  const CSS_TEXT = `
html.dm-res-lock {
  overflow: hidden;
}

dialog.dm-res-dialog {
  --dm-blue: var(--blue, #2e6aa9);
  --dm-blue-hover: var(--blue-dark, #1d5088);
  --dm-ink: var(--ink, #12365a);
  --dm-ink-muted: #415d76;
  --dm-aqua: var(--aqua-soft, #e5f7fa);
  --dm-aqua-soft: #f3f9fd;
  --dm-aqua-border: #accadf;
  --dm-border: #cfdfed;
  --dm-surface: #ffffff;
  --dm-ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --dm-ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);

  box-sizing: border-box;
  margin: auto;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--dm-ink);
  font-family: 'Manrope', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  font-size: 16px;
  font-weight: 500;
  line-height: 1.45;
  -webkit-font-smoothing: antialiased;
  width: min(560px, calc(100vw - 32px));
  max-width: calc(100vw - 32px);
  max-height: min(740px, calc(100dvh - 32px));
  overflow: visible;
  opacity: 0;
  transform: scale(0.96) translateY(8px);
  transform-origin: center;
  transition:
    opacity 250ms var(--dm-ease-out),
    transform 250ms var(--dm-ease-out);
}

dialog.dm-res-dialog::backdrop {
  background: rgba(16, 47, 80, 0.56);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  opacity: 0;
  transition: opacity 250ms var(--dm-ease-out);
}

dialog.dm-res-dialog[data-state="open"] {
  opacity: 1;
  transform: scale(1) translateY(0);
}

dialog.dm-res-dialog[data-state="open"]::backdrop {
  opacity: 1;
}

dialog.dm-res-dialog[data-state="closing"] {
  opacity: 0;
  transform: scale(0.96) translateY(6px);
  transition:
    opacity 190ms var(--dm-ease-out),
    transform 190ms var(--dm-ease-out);
}

dialog.dm-res-dialog[data-state="closing"]::backdrop {
  opacity: 0;
  transition: opacity 190ms var(--dm-ease-out);
}

dialog.dm-res-dialog *,
dialog.dm-res-dialog *::before,
dialog.dm-res-dialog *::after {
  box-sizing: border-box;
}

dialog.dm-res-dialog svg {
  display: block;
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
  flex: none;
}

dialog.dm-res-dialog ::selection {
  background: #ffdf9e;
  color: var(--dm-ink);
}

dialog.dm-res-dialog :focus-visible {
  outline: 2px solid var(--dm-blue);
  outline-offset: 2px;
}

dialog.dm-res-dialog .dm-res-surface {
  display: flex;
  flex-direction: column;
  max-height: min(740px, calc(100dvh - 32px));
  background: var(--dm-surface);
  border: 1px solid rgba(18, 54, 90, 0.12);
  border-radius: 24px;
  box-shadow:
    0 24px 60px -16px rgba(16, 47, 80, 0.28),
    0 6px 20px -6px rgba(16, 47, 80, 0.12);
  overflow: hidden;
}

dialog.dm-res-dialog .dm-res-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 22px 24px 16px;
  background: var(--dm-surface);
  border-bottom: 2px solid var(--gold, #d79618);
  flex-shrink: 0;
}

dialog.dm-res-dialog .dm-res-head-copy {
  min-width: 0;
}

dialog.dm-res-dialog .dm-res-title {
  margin: 0;
  font-size: 1.4375rem;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.03em;
  color: var(--dm-ink);
}

dialog.dm-res-dialog .dm-res-title:focus {
  outline: none;
}

dialog.dm-res-dialog .dm-res-title:focus-visible {
  outline: 2px solid var(--dm-blue);
  outline-offset: 4px;
  border-radius: 4px;
}

dialog.dm-res-dialog .dm-res-subtitle {
  margin: 5px 0 0;
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.4;
  color: var(--dm-ink-muted);
}

dialog.dm-res-dialog .dm-res-close {
  appearance: none;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0;
  width: 40px;
  height: 40px;
  margin: -2px -2px 0 0;
  padding: 0;
  border: 1px solid var(--dm-aqua-border);
  border-radius: 50%;
  background: var(--dm-surface);
  color: var(--dm-blue);
  cursor: pointer;
  transition:
    background-color 160ms ease,
    border-color 160ms ease,
    color 160ms ease,
    transform 160ms var(--dm-ease-out);
}

dialog.dm-res-dialog .dm-res-close svg {
  width: 18px;
  height: 18px;
}

dialog.dm-res-dialog .dm-res-close:active {
  transform: scale(0.95);
}

dialog.dm-res-dialog .dm-res-body {
  flex: 1 1 auto;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 20px 24px 22px;
  scrollbar-width: thin;
  scrollbar-color: var(--dm-aqua-border) transparent;
}

dialog.dm-res-dialog .dm-res-body::-webkit-scrollbar {
  width: 7px;
}

dialog.dm-res-dialog .dm-res-body::-webkit-scrollbar-track {
  background: transparent;
}

dialog.dm-res-dialog .dm-res-body::-webkit-scrollbar-thumb {
  background: var(--dm-aqua-border);
  border-radius: 999px;
}

dialog.dm-res-dialog .dm-res-view {
  animation: dm-res-view-in 210ms var(--dm-ease-out) both;
}

dialog.dm-res-dialog .dm-res-view[hidden] {
  display: none;
}

@keyframes dm-res-view-in {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

dialog.dm-res-dialog .dm-res-group {
  margin: 0;
  padding: 0;
}

dialog.dm-res-dialog .dm-res-group + .dm-res-group {
  margin-top: 20px;
}

dialog.dm-res-dialog .dm-res-group-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 10px;
}

dialog.dm-res-dialog .dm-res-legend {
  margin: 0;
  padding: 0;
  font-size: 0.875rem;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.01em;
  color: var(--dm-ink);
}

dialog.dm-res-dialog .dm-res-meta {
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--dm-ink-muted);
  font-variant-numeric: tabular-nums;
}

dialog.dm-res-dialog .dm-res-specialties {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

dialog.dm-res-dialog .dm-res-spec-btn {
  appearance: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  min-height: 46px;
  margin: 0;
  padding: 10px 12px 10px 14px;
  border: 1px solid var(--dm-border);
  border-radius: 14px;
  background: var(--dm-surface);
  color: var(--dm-ink);
  font-family: inherit;
  font-size: 0.90625rem;
  font-weight: 600;
  line-height: 1.25;
  text-align: left;
  cursor: pointer;
  transition:
    background-color 160ms ease,
    border-color 160ms ease,
    box-shadow 160ms ease,
    color 160ms ease,
    transform 160ms var(--dm-ease-out);
}

dialog.dm-res-dialog .dm-res-spec-btn:active {
  transform: scale(0.98);
}

dialog.dm-res-dialog .dm-res-spec-btn[aria-checked="true"] {
  background: var(--dm-aqua);
  border-color: var(--dm-blue);
  box-shadow: inset 0 0 0 0.5px var(--dm-blue);
  color: var(--dm-ink);
}

dialog.dm-res-dialog .dm-res-spec-label {
  min-width: 0;
}

dialog.dm-res-dialog .dm-res-spec-check {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 1.5px solid var(--dm-aqua-border);
  background: var(--dm-surface);
  color: #ffffff;
  transition:
    background-color 160ms ease,
    border-color 160ms ease;
}

dialog.dm-res-dialog .dm-res-spec-check svg {
  width: 12px;
  height: 12px;
  stroke-width: 2.6;
  opacity: 0;
  transform: scale(0.75);
  transition:
    opacity 150ms var(--dm-ease-out),
    transform 150ms var(--dm-ease-out);
}

dialog.dm-res-dialog .dm-res-spec-btn[aria-checked="true"] .dm-res-spec-check {
  background: var(--dm-blue);
  border-color: var(--dm-blue);
}

dialog.dm-res-dialog .dm-res-spec-btn[aria-checked="true"] .dm-res-spec-check svg {
  opacity: 1;
  transform: scale(1);
}

dialog.dm-res-dialog .dm-res-dates {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 8px;
}

dialog.dm-res-dialog .dm-res-date-btn {
  appearance: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  min-height: 70px;
  margin: 0;
  padding: 9px 6px;
  border: 1px solid var(--dm-border);
  border-radius: 14px;
  background: var(--dm-surface);
  color: var(--dm-ink);
  font-family: inherit;
  text-align: center;
  cursor: pointer;
  font-variant-numeric: tabular-nums;
  transition:
    background-color 160ms ease,
    border-color 160ms ease,
    color 160ms ease,
    transform 160ms var(--dm-ease-out);
}

dialog.dm-res-dialog .dm-res-date-btn:active {
  transform: scale(0.97);
}

dialog.dm-res-dialog .dm-res-date-dow {
  font-size: 0.75rem;
  font-weight: 600;
  line-height: 1.2;
  color: var(--dm-ink-muted);
  transition: color 160ms ease;
}

dialog.dm-res-dialog .dm-res-date-num {
  font-size: 1.125rem;
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: var(--dm-ink);
  transition: color 160ms ease;
}

dialog.dm-res-dialog .dm-res-date-mon {
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1.2;
  color: var(--dm-ink-muted);
  transition: color 160ms ease;
}

dialog.dm-res-dialog .dm-res-date-btn[aria-checked="true"] {
  background: var(--dm-blue);
  border-color: var(--dm-blue);
  color: #ffffff;
}

dialog.dm-res-dialog .dm-res-date-btn[aria-checked="true"] .dm-res-date-dow,
dialog.dm-res-dialog .dm-res-date-btn[aria-checked="true"] .dm-res-date-mon {
  color: #effbfc;
}

dialog.dm-res-dialog .dm-res-date-btn[aria-checked="true"] .dm-res-date-num {
  color: #ffffff;
}

dialog.dm-res-dialog .dm-res-times {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

dialog.dm-res-dialog .dm-res-times[data-cols="4"] {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

dialog.dm-res-dialog .dm-res-time-btn {
  appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0;
  min-height: 44px;
  margin: 0;
  padding: 10px 8px;
  border: 1px solid var(--dm-border);
  border-radius: 12px;
  background: var(--dm-surface);
  color: var(--dm-ink);
  font-family: inherit;
  font-size: 0.9375rem;
  font-weight: 600;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  transition:
    background-color 160ms ease,
    border-color 160ms ease,
    color 160ms ease,
    transform 160ms var(--dm-ease-out);
}

dialog.dm-res-dialog .dm-res-time-btn:active {
  transform: scale(0.97);
}

dialog.dm-res-dialog .dm-res-time-btn[aria-checked="true"] {
  background: var(--dm-blue);
  border-color: var(--dm-blue);
  color: #ffffff;
}

dialog.dm-res-dialog .dm-res-summary-intro {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  margin-bottom: 18px;
}

dialog.dm-res-dialog .dm-res-summary-badge {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--dm-aqua);
  border: 1px solid var(--dm-aqua-border);
  color: var(--dm-blue);
}

dialog.dm-res-dialog .dm-res-summary-badge svg {
  width: 22px;
  height: 22px;
}

dialog.dm-res-dialog .dm-res-summary-title {
  margin: 0;
  font-size: 1.0625rem;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.02em;
  color: var(--dm-ink);
}

dialog.dm-res-dialog .dm-res-summary-title:focus {
  outline: none;
}

dialog.dm-res-dialog .dm-res-summary-desc {
  margin: 3px 0 0;
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.45;
  color: var(--dm-ink-muted);
}

dialog.dm-res-dialog .dm-res-dl {
  margin: 0;
  padding: 4px 18px;
  background: var(--dm-aqua-soft);
  border: 1px solid var(--dm-border);
  border-radius: 16px;
}

dialog.dm-res-dialog .dm-res-dl-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 0;
}

dialog.dm-res-dialog .dm-res-dl-row + .dm-res-dl-row {
  border-top: 1px solid var(--dm-border);
}

dialog.dm-res-dialog .dm-res-dl dt {
  margin: 0;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--dm-ink-muted);
  flex-shrink: 0;
}

dialog.dm-res-dialog .dm-res-dl dd {
  margin: 0;
  font-size: 0.9375rem;
  font-weight: 700;
  color: var(--dm-ink);
  text-align: right;
  font-variant-numeric: tabular-nums;
}

dialog.dm-res-dialog .dm-res-notice {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-top: 14px;
  padding: 12px 14px;
  background: var(--dm-aqua);
  border: 1px solid var(--dm-aqua-border);
  border-radius: 14px;
  color: var(--dm-ink);
}

dialog.dm-res-dialog .dm-res-notice svg {
  width: 18px;
  height: 18px;
  margin-top: 2px;
  color: var(--dm-blue);
}

dialog.dm-res-dialog .dm-res-notice p {
  margin: 0;
  font-size: 0.84375rem;
  font-weight: 500;
  line-height: 1.45;
  color: var(--dm-ink);
}

dialog.dm-res-dialog .dm-res-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 16px 24px 18px;
  background: var(--dm-surface);
  border-top: 1px solid var(--dm-border);
  font-size: 1rem;
  flex-shrink: 0;
}

dialog.dm-res-dialog .dm-res-footer[hidden] {
  display: none;
}

dialog.dm-res-dialog .dm-res-live {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

dialog.dm-res-dialog .dm-res-live-spec {
  font-size: 0.9375rem;
  font-weight: 700;
  line-height: 1.25;
  color: var(--dm-ink);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

dialog.dm-res-dialog .dm-res-live-slot {
  font-size: 0.8125rem;
  font-weight: 500;
  line-height: 1.3;
  color: var(--dm-ink-muted);
  font-variant-numeric: tabular-nums;
}

dialog.dm-res-dialog .dm-res-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
  width: 100%;
}

dialog.dm-res-dialog .dm-res-btn {
  appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 46px;
  margin: 0;
  padding: 0 24px;
  border-radius: 999px;
  font-family: inherit;
  font-size: 0.9375rem;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.01em;
  cursor: pointer;
  white-space: nowrap;
  transition:
    background-color 160ms ease,
    border-color 160ms ease,
    color 160ms ease,
    transform 160ms var(--dm-ease-out);
}

dialog.dm-res-dialog .dm-res-btn:active {
  transform: scale(0.97);
}

dialog.dm-res-dialog .dm-res-btn-primary {
  border: 1px solid var(--dm-blue);
  background: var(--dm-blue);
  color: #ffffff;
}

dialog.dm-res-dialog .dm-res-btn-secondary {
  border: 1px solid var(--dm-aqua-border);
  background: var(--dm-surface);
  color: var(--dm-ink);
}

dialog.dm-res-dialog .dm-res-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

@media (hover: hover) and (pointer: fine) {
  dialog.dm-res-dialog .dm-res-close:hover {
    background: var(--dm-aqua);
    border-color: #79c9d2;
    color: var(--dm-blue-hover);
  }

  dialog.dm-res-dialog .dm-res-spec-btn:hover:not([aria-checked="true"]),
  dialog.dm-res-dialog .dm-res-date-btn:hover:not([aria-checked="true"]),
  dialog.dm-res-dialog .dm-res-time-btn:hover:not([aria-checked="true"]) {
    background: var(--dm-aqua-soft);
    border-color: #79c9d2;
  }

  dialog.dm-res-dialog .dm-res-btn-primary:hover {
    background: var(--dm-blue-hover);
    border-color: var(--dm-blue-hover);
  }

  dialog.dm-res-dialog .dm-res-btn-secondary:hover {
    background: var(--dm-aqua);
    border-color: #79c9d2;
  }
}

@media (max-width: 600px) {
  dialog.dm-res-dialog {
    margin: auto 0 0 0;
    width: 100vw;
    max-width: 100vw;
    max-height: 92dvh;
    opacity: 1;
    transform: translateY(100%);
    transition: transform 320ms var(--dm-ease-drawer);
  }

  dialog.dm-res-dialog[data-state="open"] {
    transform: translateY(0);
  }

  dialog.dm-res-dialog[data-state="closing"] {
    opacity: 1;
    transform: translateY(100%);
    transition: transform 220ms var(--dm-ease-out);
  }

  dialog.dm-res-dialog .dm-res-surface {
    max-height: 92dvh;
    border-radius: 24px 24px 0 0;
    border-bottom: 0;
    border-left: 0;
    border-right: 0;
  }

  dialog.dm-res-dialog .dm-res-header {
    padding: 18px 20px 14px;
  }

  dialog.dm-res-dialog .dm-res-title {
    font-size: 1.3125rem;
  }

  dialog.dm-res-dialog .dm-res-body {
    padding: 18px 20px 20px;
  }

  dialog.dm-res-dialog .dm-res-dates {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  dialog.dm-res-dialog .dm-res-times,
  dialog.dm-res-dialog .dm-res-times[data-cols="4"] {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  dialog.dm-res-dialog .dm-res-times[data-cols="4"] {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  dialog.dm-res-dialog .dm-res-footer {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
    padding: 14px 20px calc(16px + env(safe-area-inset-bottom, 0px));
  }

  dialog.dm-res-dialog .dm-res-footer-select .dm-res-btn-primary {
    width: 100%;
  }

  dialog.dm-res-dialog .dm-res-actions {
    flex-direction: column-reverse;
    align-items: stretch;
  }

  dialog.dm-res-dialog .dm-res-actions .dm-res-btn {
    width: 100%;
  }
}

@media (max-width: 440px) {
  dialog.dm-res-dialog .dm-res-spec-btn {
    min-height: 44px;
    padding: 9px 10px 9px 12px;
    gap: 6px;
    font-size: 0.84375rem;
  }

  dialog.dm-res-dialog .dm-res-spec-check {
    width: 18px;
    height: 18px;
  }

  dialog.dm-res-dialog .dm-res-dl {
    padding: 2px 15px;
  }

  dialog.dm-res-dialog .dm-res-dl-row {
    padding: 10px 0;
    gap: 12px;
  }

  dialog.dm-res-dialog .dm-res-dl dt {
    font-size: 0.8125rem;
  }

  dialog.dm-res-dialog .dm-res-dl dd {
    font-size: 0.875rem;
  }
}

@media (max-width: 340px) {
  dialog.dm-res-dialog .dm-res-specialties {
    grid-template-columns: 1fr;
  }

  dialog.dm-res-dialog .dm-res-dl-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 2px;
  }

  dialog.dm-res-dialog .dm-res-dl dd {
    text-align: left;
  }
}

@media (prefers-reduced-motion: reduce) {
  dialog.dm-res-dialog {
    opacity: 0;
    transform: none;
    transition: opacity 120ms ease;
  }

  dialog.dm-res-dialog[data-state="open"] {
    opacity: 1;
    transform: none;
  }

  dialog.dm-res-dialog[data-state="closing"] {
    opacity: 0;
    transform: none;
    transition: opacity 120ms ease;
  }

  dialog.dm-res-dialog::backdrop,
  dialog.dm-res-dialog[data-state="closing"]::backdrop {
    transition: opacity 120ms ease;
  }

  dialog.dm-res-dialog .dm-res-view {
    animation: dm-res-fade-only 120ms ease both;
  }

  @keyframes dm-res-fade-only {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  dialog.dm-res-dialog .dm-res-close:active,
  dialog.dm-res-dialog .dm-res-spec-btn:active,
  dialog.dm-res-dialog .dm-res-date-btn:active,
  dialog.dm-res-dialog .dm-res-time-btn:active,
  dialog.dm-res-dialog .dm-res-btn:active {
    transform: none;
  }
}
`;

  function normalizeText(value) {
    if (!value) {
      return '';
    }
    return String(value)
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[-_]+/g, ' ')
      .replace(/\s+/g, ' ');
  }

  function matchSpecialtyIndex(rawValue) {
    const clean = normalizeText(rawValue);
    if (!clean) {
      return 0;
    }

    for (let i = 0; i < SPECIALTIES.length; i += 1) {
      const normalizedName = normalizeText(SPECIALTIES[i].name);
      if (normalizedName === clean) {
        return i;
      }
      if (SPECIALTIES[i].aliases.indexOf(clean) !== -1) {
        return i;
      }
    }

    for (let i = 0; i < SPECIALTIES.length; i += 1) {
      const normalizedName = normalizeText(SPECIALTIES[i].name);
      if (normalizedName.indexOf(clean) !== -1 || clean.indexOf(normalizedName) !== -1) {
        return i;
      }
    }

    return 0;
  }

'use strict';
const blocked=new Set();
  const WEEKDAYS_SHORT = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const WEEKDAYS_LONG = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const MONTHS_SHORT = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const MONTHS_LONG = [
    'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
    'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'
  ];

  // Feriados fijos principales en Chile para que la agenda simulada sea coherente
  const CHILE_FIXED_HOLIDAYS = new Set(['1-1', '5-1', '5-21', '9-18', '9-19', '12-25']);

  const WEEKDAY_SLOT_POOL = ['09:00', '09:45', '10:30', '11:30', '12:15', '15:00', '15:45', '16:30', '17:30', '18:15'];
  const SATURDAY_SLOT_POOL = ['09:00', '09:45', '10:30', '11:15', '12:00'];
  function capitalize(text) {
    return text ? text.charAt(0).toUpperCase() + text.slice(1) : '';
  }
  function chileNow() {
    const values = new Intl.DateTimeFormat('sv-SE', {
      timeZone:'America/Santiago', year:'numeric', month:'2-digit', day:'2-digit',
      hour:'2-digit', minute:'2-digit', hourCycle:'h23'
    }).formatToParts(new Date());
    const p = Object.fromEntries(values.map(({type,value}) => [type,value]));
    return {iso:p.year+'-'+p.month+'-'+p.day, time:p.hour+':'+p.minute};
  }

  function daySlots(day) {
    if(day.closed)return [];
    const now = chileNow();
    const available = simulatedOpenTimes(day);
    return (day.isSaturday ? SATURDAY_SLOT_POOL : WEEKDAY_SLOT_POOL).map(time => {
      const id = day.iso+' '+time;
      const status = id <= now.iso+' '+now.time ? 'past' :
        !available.includes(time) ? 'busy' : blocked.has(id) ? 'blocked' : 'free';
      return {id,time,status};
    });
  }

  function generateSimulatedDates(count,start=chileNow().iso,calendar=false) {
    const list = [];
    const cursor = new Date(start+'T12:00:00');
    cursor.setHours(12, 0, 0, 0);
    

    let guard = 0;
    while (list.length < count && guard < 30) {
      guard += 1;
      const dow = cursor.getDay();
      const month = cursor.getMonth();
      const day = cursor.getDate();
      const holidayKey = (month + 1) + '-' + day;

      const closed=dow===0 || CHILE_FIXED_HOLIDAYS.has(holidayKey);
      if (calendar || !closed) {
        const iso =
          cursor.getFullYear() +
          '-' +
          String(month + 1).padStart(2, '0') +
          '-' +
          String(day).padStart(2, '0');
        const shortLabel = WEEKDAYS_SHORT[dow] + ' ' + day + ' ' + MONTHS_SHORT[month];
        const fullLabel = capitalize(WEEKDAYS_LONG[dow]) + ' ' + day + ' de ' + MONTHS_LONG[month];

        list.push({
          iso: iso,
          ...(closed?{closed:true}:{}),
          dow: dow,
          dowShort: WEEKDAYS_SHORT[dow],
          dayNum: String(day),
          monthShort: MONTHS_SHORT[month],
          shortLabel: shortLabel,
          fullLabel: fullLabel,
          isSaturday: dow === 6
        });
      }

      cursor.setDate(cursor.getDate() + 1);
    }

    return list;
  }

  function simulatedOpenTimes(dateItem) {
    const pool = dateItem.isSaturday ? SATURDAY_SLOT_POOL : WEEKDAY_SLOT_POOL;
    const targetCount = dateItem.isSaturday ? 4 : 6;
    const step = dateItem.isSaturday ? 2 : 3;

    // Selección determinista para mostrar disponibilidad mañana y tarde verosímil
    let seed = 31;
    for (let i = 0; i < dateItem.iso.length; i += 1) {
      seed = (seed * 17 + dateItem.iso.charCodeAt(i)) % 997;
    }

    const pickedIndices = [];
    let cursor = seed % pool.length;

    while (pickedIndices.length < targetCount && pickedIndices.length < pool.length) {
      if (pickedIndices.indexOf(cursor) === -1) {
        pickedIndices.push(cursor);
      }
      cursor = (cursor + step) % pool.length;
    }

    pickedIndices.sort(function (a, b) {
      return a - b;
    });

    return pickedIndices.map(function (idx) {
      return pool[idx];
    });
  }

  function getSimulatedSlots(day){return day.times}
  function createSvg(paths, size) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('width', String(size));
    svg.setAttribute('height', String(size));
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');

    for (let i = 0; i < paths.length; i += 1) {
      const def = paths[i];
      const node = document.createElementNS(ns, def.tag);
      const keys = Object.keys(def.attrs);
      for (let k = 0; k < keys.length; k += 1) {
        node.setAttribute(keys[k], def.attrs[keys[k]]);
      }
      svg.appendChild(node);
    }

    return svg;
  }

  const ICON_CLOSE = [
    { tag: 'path', attrs: { d: 'M18 6 6 18' } },
    { tag: 'path', attrs: { d: 'm6 6 12 12' } }
  ];

  const ICON_CHECK_SM = [
    { tag: 'path', attrs: { d: 'M20 6 9 17l-5-5' } }
  ];

  const ICON_CHECK_CIRCLE = [
    { tag: 'circle', attrs: { cx: '12', cy: '12', r: '9' } },
    { tag: 'path', attrs: { d: 'm9 12 2 2 4-4' } }
  ];

  const ICON_INFO = [
    { tag: 'circle', attrs: { cx: '12', cy: '12', r: '9' } },
    { tag: 'path', attrs: { d: 'M12 16v-4' } },
    { tag: 'path', attrs: { d: 'M12 8h.01' } }
  ];

  const state = {
    dates: [],
    specialtyIndex: 0,
    dateIndex: 0,
    slots: [],
    slotIndex: 0,
    view: 'select',
    lastPageTarget: null,
    returnFocusTarget: null,
    closingTimer: null,
    pointerStartedOnBackdrop: false
  };

  let refs = null;

  function prefersReducedMotion() {
    return typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function isElementVisible(el) {
    return Boolean(el) && document.contains(el) && typeof el.getClientRects === 'function' && el.getClientRects().length > 0;
  }

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) {
      return;
    }
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = CSS_TEXT;
    (document.head || document.documentElement).appendChild(style);
  }

  function announce(message) {
    if (!refs || !refs.liveRegion) {
      return;
    }
    refs.liveRegion.textContent = '';
    window.requestAnimationFrame(function () {
      if (refs && refs.liveRegion) {
        refs.liveRegion.textContent = message;
      }
    });
  }

  function syncRadioGroupState(groupEl, selectedIndex) {
    const radios = groupEl.querySelectorAll('[role="radio"]');
    for (let i = 0; i < radios.length; i += 1) {
      const checked = i === selectedIndex;
      radios[i].setAttribute('aria-checked', checked ? 'true' : 'false');
      radios[i].tabIndex = checked ? 0 : -1;
    }
  }

  function handleRadioKeydown(event, groupEl, onSelect) {
    const key = event.key;
    const isNext = key === 'ArrowRight' || key === 'ArrowDown';
    const isPrev = key === 'ArrowLeft' || key === 'ArrowUp';
    const isHome = key === 'Home';
    const isEnd = key === 'End';

    if (!isNext && !isPrev && !isHome && !isEnd) {
      return;
    }

    const radios = Array.prototype.slice.call(groupEl.querySelectorAll('[role="radio"]'));
    if (!radios.length) {
      return;
    }

    const currentIndex = radios.indexOf(event.currentTarget);
    if (currentIndex === -1) {
      return;
    }

    event.preventDefault();
    let nextIndex = currentIndex;

    if (isNext) {
      nextIndex = (currentIndex + 1) % radios.length;
    } else if (isPrev) {
      nextIndex = (currentIndex - 1 + radios.length) % radios.length;
    } else if (isHome) {
      nextIndex = 0;
    } else if (isEnd) {
      nextIndex = radios.length - 1;
    }

    onSelect(nextIndex);
    const updatedRadios = groupEl.querySelectorAll('[role="radio"]');
    if (updatedRadios[nextIndex]) {
      updatedRadios[nextIndex].focus();
    }
  }

  function buildSpecialtyButtons(container) {
    container.textContent = '';

    for (let i = 0; i < SPECIALTIES.length; i += 1) {
      (function (index) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'dm-res-spec-btn';
        btn.setAttribute('role', 'radio');
        btn.setAttribute('aria-checked', 'false');
        btn.tabIndex = -1;

        const label = document.createElement('span');
        label.className = 'dm-res-spec-label';
        label.textContent = SPECIALTIES[index].name;

        const checkWrap = document.createElement('span');
        checkWrap.className = 'dm-res-spec-check';
        checkWrap.setAttribute('aria-hidden', 'true');
        checkWrap.appendChild(createSvg(ICON_CHECK_SM, 12));

        btn.appendChild(label);
        btn.appendChild(checkWrap);

        btn.addEventListener('click', function () {
          selectSpecialty(index);
        });
        btn.addEventListener('keydown', function (event) {
          handleRadioKeydown(event, container, selectSpecialty);
        });

        container.appendChild(btn);
      })(i);
    }
  }

  function renderDates() {
    const container = refs.dateGroup;
    container.textContent = '';

    for (let i = 0; i < state.dates.length; i += 1) {
      (function (index) {
        const item = state.dates[index];
        const isChecked = state.dateIndex === index;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'dm-res-date-btn';
        btn.setAttribute('role', 'radio');
        btn.setAttribute('aria-checked', isChecked ? 'true' : 'false');
        btn.setAttribute('aria-label', item.fullLabel);
        btn.tabIndex = isChecked ? 0 : -1;

        const dow = document.createElement('span');
        dow.className = 'dm-res-date-dow';
        dow.textContent = item.dowShort;

        const num = document.createElement('span');
        num.className = 'dm-res-date-num';
        num.textContent = item.dayNum;

        const mon = document.createElement('span');
        mon.className = 'dm-res-date-mon';
        mon.textContent = item.monthShort;

        btn.appendChild(dow);
        btn.appendChild(num);
        btn.appendChild(mon);

        btn.addEventListener('click', function () {
          selectDate(index);
        });
        btn.addEventListener('keydown', function (event) {
          handleRadioKeydown(event, container, selectDate);
        });

        container.appendChild(btn);
      })(i);
    }
  }

  function renderTimes() {
    const container = refs.timeGroup;
    container.textContent = '';

    const count = state.slots.length;
    refs.reviewBtn.disabled = count === 0;
    if (!count) container.innerHTML = '<p class="empty-times">Sin cupos para este día. Elige otra fecha.</p>';
    refs.timeMeta.textContent = count + (count === 1 ? ' disponible' : ' disponibles');
    container.setAttribute('data-cols', count === 4 ? '4' : '3');

    for (let i = 0; i < count; i += 1) {
      (function (index) {
        const slot = state.slots[index];
        const isChecked = state.slotIndex === index;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'dm-res-time-btn';
        btn.setAttribute('role', 'radio');
        btn.setAttribute('aria-checked', isChecked ? 'true' : 'false');
        btn.setAttribute('aria-label', slot + ' horas');
        btn.tabIndex = isChecked ? 0 : -1;
        btn.textContent = slot;

        btn.addEventListener('click', function () {
          selectSlot(index);
        });
        btn.addEventListener('keydown', function (event) {
          handleRadioKeydown(event, container, selectSlot);
        });

        container.appendChild(btn);
      })(i);
    }
  }

  function updateLiveSelection() {
    const specialty = SPECIALTIES[state.specialtyIndex].name;
    const dateItem = state.dates[state.dateIndex];
    const slot = state.slots[state.slotIndex];

    refs.liveSpec.textContent = specialty;
    refs.liveSlot.textContent = dateItem.shortLabel + ' · ' + (slot ? slot + ' hrs' : 'Sin cupos');
  }

  function updateSummaryContent() {
    const specialty = SPECIALTIES[state.specialtyIndex].name;
    const dateItem = state.dates[state.dateIndex];
    const slot = state.slots[state.slotIndex];

    refs.sumSpecialty.textContent = specialty;
    refs.sumDate.textContent = dateItem.fullLabel;
    refs.sumTime.textContent = slot + ' hrs';
  }

  function syncSlotsForSelection(keepTimeIfAvailable) {
    const previousTime = keepTimeIfAvailable ? state.slots[state.slotIndex] : null;
    state.slots = getSimulatedSlots(state.dates[state.dateIndex]);

    const preservedIndex = previousTime ? state.slots.indexOf(previousTime) : -1;
    state.slotIndex = preservedIndex !== -1 ? preservedIndex : 0;
  }

  function selectSpecialty(index) {
    if (state.specialtyIndex === index) {
      return;
    }
    state.specialtyIndex = index;
    syncSlotsForSelection(true);
    syncRadioGroupState(refs.specialtyGroup, state.specialtyIndex);
    renderTimes();
    updateLiveSelection();
    announce('Especialidad seleccionada: ' + SPECIALTIES[index].name + '. ' + state.slots.length + ' horarios disponibles.');
  }

  function selectDate(index) {
    if (state.dateIndex === index) {
      return;
    }
    state.dateIndex = index;
    syncSlotsForSelection(true);
    syncRadioGroupState(refs.dateGroup, state.dateIndex);
    renderTimes();
    updateLiveSelection();
    announce('Fecha seleccionada: ' + state.dates[index].fullLabel + '. ' + state.slots.length + ' horarios disponibles.');
  }

  function selectSlot(index) {
    if (state.slotIndex === index) {
      return;
    }
    state.slotIndex = index;
    syncRadioGroupState(refs.timeGroup, state.slotIndex);
    updateLiveSelection();
  }

  function setView(nextView, moveFocus) {
    state.view = nextView;
    const isSummary = nextView === 'summary';

    refs.viewSelect.hidden = isSummary;
    refs.viewSummary.hidden = !isSummary;
    refs.footerSelect.hidden = isSummary;
    refs.footerSummary.hidden = !isSummary;

    if (isSummary) {
      updateSummaryContent();
      refs.title.textContent = 'Revisa tu hora';
      refs.subtitle.textContent = 'Dentomedical Chillán · Horarios simulados';
      refs.body.scrollTop = 0;
      if (moveFocus) {
        refs.summaryTitle.focus();
      }
      announce('Resumen de la simulación.');
    } else {
      refs.title.textContent = 'Agendar hora';
      refs.subtitle.textContent = 'Dentomedical Chillán · Horarios simulados';
      refs.body.scrollTop = 0;
      if (moveFocus) {
        refs.title.focus();
      }
    }
  }

  function createSummaryRow(label) {
    const row = document.createElement('div');
    row.className = 'dm-res-dl-row';

    const dt = document.createElement('dt');
    dt.textContent = label;

    const dd = document.createElement('dd');

    row.appendChild(dt);
    row.appendChild(dd);
    return { row: row, dd: dd };
  }

  function finalizeCloseState() {
    document.documentElement.classList.remove('dm-res-lock');
    if (refs && refs.dialog) {
      refs.dialog.removeAttribute('data-state');
    }
    if (state.closingTimer) {
      window.clearTimeout(state.closingTimer);
      state.closingTimer = null;
    }
    const target = state.returnFocusTarget;
    state.returnFocusTarget = null;
    if (isElementVisible(target) && typeof target.focus === 'function') {
      target.focus();
    }
  }

  function ensureDialog() {
    if (refs) {
      return refs;
    }

    injectStyles();

    const existing = document.getElementById(DIALOG_ID);
    if (existing && existing.parentNode) {
      existing.parentNode.removeChild(existing);
    }

    const dialog = document.createElement('dialog');
    dialog.id = DIALOG_ID;
    dialog.className = 'dm-res-dialog';
    dialog.setAttribute('aria-labelledby', 'dm-res-title');
    dialog.setAttribute('aria-describedby', 'dm-res-subtitle');

    const surface = document.createElement('div');
    surface.className = 'dm-res-surface';

    // Header
    const header = document.createElement('header');
    header.className = 'dm-res-header';

    const headCopy = document.createElement('div');
    headCopy.className = 'dm-res-head-copy';

    const title = document.createElement('h2');
    title.id = 'dm-res-title';
    title.className = 'dm-res-title';
    title.tabIndex = -1;
    title.textContent = 'Agendar hora';

    const subtitle = document.createElement('p');
    subtitle.id = 'dm-res-subtitle';
    subtitle.className = 'dm-res-subtitle';
    subtitle.textContent = 'Dentomedical Chillán · Horarios simulados';

    headCopy.appendChild(title);
    headCopy.appendChild(subtitle);

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'dm-res-close';
    closeBtn.setAttribute('aria-label', 'Cerrar diálogo de reserva');
    closeBtn.appendChild(createSvg(ICON_CLOSE, 18));
    closeBtn.addEventListener('click', closeDialog);

    header.appendChild(headCopy);
    header.appendChild(closeBtn);

    // Body
    const body = document.createElement('div');
    body.className = 'dm-res-body';

    // View 1: Selection
    const viewSelect = document.createElement('div');
    viewSelect.className = 'dm-res-view';

    // Group 1: Specialties
    const specSection = document.createElement('section');
    specSection.className = 'dm-res-group';

    const specHead = document.createElement('div');
    specHead.className = 'dm-res-group-head';

    const specLegend = document.createElement('h3');
    specLegend.id = 'dm-res-spec-legend';
    specLegend.className = 'dm-res-legend';
    specLegend.textContent = 'Especialidad';

    specHead.appendChild(specLegend);

    const specialtyGroup = document.createElement('div');
    specialtyGroup.className = 'dm-res-specialties';
    specialtyGroup.setAttribute('role', 'radiogroup');
    specialtyGroup.setAttribute('aria-labelledby', 'dm-res-spec-legend');
    buildSpecialtyButtons(specialtyGroup);

    specSection.appendChild(specHead);
    specSection.appendChild(specialtyGroup);

    // Group 2: Dates
    const dateSection = document.createElement('section');
    dateSection.className = 'dm-res-group';

    const dateHead = document.createElement('div');
    dateHead.className = 'dm-res-group-head';

    const dateLegend = document.createElement('h3');
    dateLegend.id = 'dm-res-date-legend';
    dateLegend.className = 'dm-res-legend';
    dateLegend.textContent = 'Fecha';

    const dateMeta = document.createElement('span');
    dateMeta.className = 'dm-res-meta';
    dateMeta.textContent = 'Lun a Sáb · Chillán';

    dateHead.appendChild(dateLegend);
    dateHead.appendChild(dateMeta);

    const dateGroup = document.createElement('div');
    dateGroup.className = 'dm-res-dates';
    dateGroup.setAttribute('role', 'radiogroup');
    dateGroup.setAttribute('aria-labelledby', 'dm-res-date-legend');

    dateSection.appendChild(dateHead);
    dateSection.appendChild(dateGroup);

    // Group 3: Times
    const timeSection = document.createElement('section');
    timeSection.className = 'dm-res-group';

    const timeHead = document.createElement('div');
    timeHead.className = 'dm-res-group-head';

    const timeLegend = document.createElement('h3');
    timeLegend.id = 'dm-res-time-legend';
    timeLegend.className = 'dm-res-legend';
    timeLegend.textContent = 'Horario';

    const timeMeta = document.createElement('span');
    timeMeta.className = 'dm-res-meta';

    timeHead.appendChild(timeLegend);
    timeHead.appendChild(timeMeta);

    const timeGroup = document.createElement('div');
    timeGroup.className = 'dm-res-times';
    timeGroup.setAttribute('role', 'radiogroup');
    timeGroup.setAttribute('aria-labelledby', 'dm-res-time-legend');

    timeSection.appendChild(timeHead);
    timeSection.appendChild(timeGroup);

    viewSelect.appendChild(specSection);
    viewSelect.appendChild(dateSection);
    viewSelect.appendChild(timeSection);

    // View 2: Summary
    const viewSummary = document.createElement('div');
    viewSummary.className = 'dm-res-view';
    viewSummary.hidden = true;

    const summaryIntro = document.createElement('div');
    summaryIntro.className = 'dm-res-summary-intro';

    const summaryBadge = document.createElement('div');
    summaryBadge.className = 'dm-res-summary-badge';
    summaryBadge.appendChild(createSvg(ICON_CHECK_CIRCLE, 22));

    const summaryText = document.createElement('div');
    const summaryTitle = document.createElement('h3');
    summaryTitle.className = 'dm-res-summary-title';
    summaryTitle.tabIndex = -1;
    summaryTitle.textContent = 'Resumen de la simulación';

    const summaryDesc = document.createElement('p');
    summaryDesc.className = 'dm-res-summary-desc';
    summaryDesc.textContent = 'Revisa la especialidad, la fecha y la hora que elegiste.';

    summaryText.appendChild(summaryTitle);
    summaryText.appendChild(summaryDesc);
    summaryIntro.appendChild(summaryBadge);
    summaryIntro.appendChild(summaryText);

    const dl = document.createElement('dl');
    dl.className = 'dm-res-dl';

    const rowSpec = createSummaryRow('Especialidad');
    const rowDate = createSummaryRow('Fecha');
    const rowTime = createSummaryRow('Horario');
    const rowClinic = createSummaryRow('Clínica');
    rowClinic.dd.textContent = 'Dentomedical · Chillán';


    dl.appendChild(rowSpec.row);
    dl.appendChild(rowDate.row);
    dl.appendChild(rowTime.row);
    dl.appendChild(rowClinic.row);


    const notice = document.createElement('div');
    notice.className = 'dm-res-notice';
    notice.appendChild(createSvg(ICON_INFO, 18));
    const noticeCopy = document.createElement('p');
    noticeCopy.textContent =
      'No se ha reservado una hora. Para pedir una cita, llama a la clínica al +56 9 9937 0386.';
    notice.appendChild(noticeCopy);

    viewSummary.appendChild(summaryIntro);

    viewSummary.appendChild(dl);
    viewSummary.appendChild(notice);

    body.appendChild(viewSelect);
    body.appendChild(viewSummary);

    // Footer View 1
    const footerSelect = document.createElement('footer');
    footerSelect.className = 'dm-res-footer dm-res-footer-select';

    const liveBox = document.createElement('div');
    liveBox.className = 'dm-res-live';

    const liveSpec = document.createElement('span');
    liveSpec.className = 'dm-res-live-spec';

    const liveSlot = document.createElement('span');
    liveSlot.className = 'dm-res-live-slot';

    liveBox.appendChild(liveSpec);
    liveBox.appendChild(liveSlot);

    const reviewBtn = document.createElement('button');
    reviewBtn.type = 'button';
    reviewBtn.className = 'dm-res-btn dm-res-btn-primary';
    reviewBtn.textContent = 'Revisar resumen';
    reviewBtn.addEventListener('click', function () {
      setView('summary', true);
    });

    footerSelect.appendChild(liveBox);
    footerSelect.appendChild(reviewBtn);

    // Footer View 2
    const footerSummary = document.createElement('footer');
    footerSummary.className = 'dm-res-footer dm-res-footer-summary';
    footerSummary.hidden = true;

    const actions = document.createElement('div');
    actions.className = 'dm-res-actions';

    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'dm-res-btn dm-res-btn-secondary';
    backBtn.textContent = 'Cambiar selección';
    backBtn.addEventListener('click', function () {
      setView('select', true);
    });

    const doneBtn = document.createElement('button');
    doneBtn.type = 'button';
    doneBtn.className = 'dm-res-btn dm-res-btn-primary';
    doneBtn.textContent='Cerrar demo';
    doneBtn.onclick=closeDialog;
    actions.appendChild(backBtn);
    actions.appendChild(doneBtn);
    footerSummary.appendChild(actions);

    // Screen reader live region
    const liveRegion = document.createElement('div');
    liveRegion.className = 'dm-res-sr';
    liveRegion.setAttribute('role', 'status');
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');

    surface.appendChild(header);
    surface.appendChild(body);
    surface.appendChild(footerSelect);
    surface.appendChild(footerSummary);
    surface.appendChild(liveRegion);
    dialog.appendChild(surface);

    // Interceptar Escape para mantener transición suave y restaurar foco
    dialog.addEventListener('cancel', function (event) {
      event.preventDefault();
      closeDialog();
    });

    // Cerrar al hacer click en el backdrop solo si el gesto empezó fuera de la superficie
    dialog.addEventListener('pointerdown', function (event) {
      state.pointerStartedOnBackdrop = event.target === dialog;
    });

    dialog.addEventListener('click', function (event) {
      if (event.target === dialog && state.pointerStartedOnBackdrop) {
        closeDialog();
      }
      state.pointerStartedOnBackdrop = false;
    });

    // Limpieza garantizada ante cualquier cierre nativo
    dialog.addEventListener('close', finalizeCloseState);

    (document.body || document.documentElement).appendChild(dialog);

    refs = {
      dialog: dialog,
      title: title,
      subtitle: subtitle,
      body: body,
      viewSelect: viewSelect,
      viewSummary: viewSummary,
      specialtyGroup: specialtyGroup,
      dateGroup: dateGroup,
      timeGroup: timeGroup, reviewBtn: reviewBtn,
      timeMeta: timeMeta,
      liveSpec: liveSpec,
      liveSlot: liveSlot,
      footerSelect: footerSelect,
      footerSummary: footerSummary,
      summaryTitle: summaryTitle,
      sumSpecialty: rowSpec.dd,
      sumDate: rowDate.dd,
      sumTime: rowTime.dd,
      liveRegion: liveRegion
    };

    return refs;
  }

  function resolveReturnFocusTarget(triggerEl) {
    const candidate = triggerEl || document.activeElement;
    if (candidate && typeof candidate.closest === 'function') {
      const parentDialog = candidate.closest('dialog');
      if (parentDialog && !parentDialog.open && isElementVisible(state.lastPageTarget)) {
        return state.lastPageTarget;
      }
    }
    return candidate;
  }

  async function openDialog(rawSpecialty, triggerEl) {
    const dates=generateSimulatedDates(7).map(day=>({...day,times:daySlots(day).filter(s=>s.status==='free').map(s=>s.time)}));
    const ui = ensureDialog();

    if (state.closingTimer) {
      window.clearTimeout(state.closingTimer);
      state.closingTimer = null;
    }

    state.returnFocusTarget = resolveReturnFocusTarget(triggerEl);
    state.dates = dates;
    state.specialtyIndex = matchSpecialtyIndex(rawSpecialty);
    state.dateIndex = Math.max(0, state.dates.findIndex(day => getSimulatedSlots(day).length));
    syncSlotsForSelection(false);

    syncRadioGroupState(ui.specialtyGroup, state.specialtyIndex);
    renderDates();
    renderTimes();
    updateLiveSelection();
    setView('select', false);

    ui.dialog.removeAttribute('data-state');

    if (!ui.dialog.open) {
      if (typeof ui.dialog.showModal === 'function') {
        ui.dialog.showModal();
      } else {
        ui.dialog.setAttribute('open', '');
      }
    }

    document.documentElement.classList.add('dm-res-lock');

    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        ui.dialog.setAttribute('data-state', 'open');
      });
    });

    ui.title.focus();

    if (rawSpecialty && normalizeText(rawSpecialty)) {
      announce('Diálogo de reserva abierto con ' + SPECIALTIES[state.specialtyIndex].name + ' preseleccionada.');
    }
  }

  function performNativeClose(dialog) {
    if (typeof dialog.close === 'function') {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
      finalizeCloseState();
    }
  }

  function closeDialog() {
    if(state.saving)return;
    if (!refs || !refs.dialog.open) {
      return;
    }

    if (state.closingTimer) {
      return;
    }

    const dialog = refs.dialog;
    if (prefersReducedMotion()) {
      performNativeClose(dialog);
      return;
    }

    dialog.setAttribute('data-state', 'closing');
    state.closingTimer = window.setTimeout(function () {
      state.closingTimer = null;
      if (dialog.open) {
        performNativeClose(dialog);
      }
    }, 200);
  }

  function isTriggerDisabled(el) {
    return Boolean(el.disabled) || el.getAttribute('aria-disabled') === 'true';
  }

  function rememberExternalTarget(node) {
    if (!node || typeof node.closest !== 'function') {
      return;
    }
    if (node.closest('dialog')) {
      return;
    }
    const interactive = node.closest('button, a, [tabindex]');
    if (interactive) {
      state.lastPageTarget = interactive;
    }
  }

  document.addEventListener('click', function (event) {
    if (event.defaultPrevented || event.button !== 0) {
      return;
    }
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    const target = event.target;
    if (!target || typeof target.closest !== 'function') {
      return;
    }

    rememberExternalTarget(target);

    const trigger = target.closest('[data-reservar]');
    if (!trigger || isTriggerDisabled(trigger)) {
      return;
    }

    event.preventDefault();
    openDialog(trigger.getAttribute('data-reservar'), trigger);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Enter' && event.key !== ' ') {
      return;
    }
    const target = event.target;
    if (!target || typeof target.closest !== 'function') {
      return;
    }

    rememberExternalTarget(target);

    const trigger = target.closest('[data-reservar]');
    if (!trigger || isTriggerDisabled(trigger)) {
      return;
    }

    const tag = trigger.tagName;
    if (tag === 'BUTTON' || tag === 'A' || tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') {
      return;
    }

    event.preventDefault();
    openDialog(trigger.getAttribute('data-reservar'), trigger);
  });

  window.DeltomedicalReserva = {
    open: function (especialidad, triggerEl) {
      openDialog(especialidad, triggerEl || document.activeElement);
    },
    close: closeDialog,
    especialidades: SPECIALTIES.map(function (item) {
      return item.name;
    })
  };
})();
