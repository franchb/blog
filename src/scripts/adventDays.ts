import type { adventDayLink } from "@/utils/adventOfCode";

const previewKey = "advent-day-picker:long-pressed";
const unsaved = new Set<string>();

function remember(key: string) {
  try {
    localStorage.setItem(key, "1");
  } catch {
    // Still remember the flag across Astro navigations if storage is blocked.
    unsaved.add(key);
  }
}

function remembered(key: string) {
  if (unsaved.has(key)) return true;
  try {
    return localStorage.getItem(key) === "1";
  } catch {
    return false;
  }
}

type DayLink = ReturnType<typeof adventDayLink>;

function updateProgress(
  output: HTMLOutputElement,
  link: HTMLAnchorElement,
  completion: HTMLElement,
  days: DayLink[]
) {
  const remaining = days.filter(day => !remembered(day.key));
  const summary = `${days.length - remaining.length} of ${days.length} days visited`;
  if (output.value !== summary) output.value = summary;

  const [next] = remaining;
  const title = link.querySelector<HTMLElement>(".day-title")!;
  link.hidden = !next;
  completion.hidden = days.length === 0 || remaining.length > 0;
  if (next) {
    link.href = next.href;
    link.setAttribute("aria-label", `Continue reading ${next.label}`);
    title.textContent = next.label;
  } else {
    title.textContent = "";
    link.removeAttribute("href");
    link.removeAttribute("aria-label");
  }
}

function positionTitle(link: HTMLAnchorElement, title: HTMLElement) {
  // Center on the link, then shift just enough to clear the viewport edges.
  const rect = link.getBoundingClientRect();
  const width = title.offsetWidth;
  const center = rect.left + (rect.width - width) / 2;
  const left = Math.max(
    12,
    Math.min(center, document.documentElement.clientWidth - width - 12)
  );
  title.style.left = `${left - rect.left}px`;

  // Keep the preview clear of the series link and the other row of days.
  const list = link.closest("ol");
  const preferBelow = list
    ? link.offsetTop > 0 ||
      (list.querySelector("[aria-current]") !== null &&
        list.offsetHeight === link.offsetHeight)
    : link.closest('[data-day-controls="summary"]') !== null;
  const space = title.offsetHeight + 8;
  title.classList.toggle(
    "below",
    rect.top < space || (preferBelow && innerHeight - rect.bottom >= space)
  );
}

function touchedDayLink(event: TouchEvent, controls: HTMLElement) {
  if (event.touches.length !== 1 || !(event.target instanceof Element)) return;
  const link = event.target.closest<HTMLAnchorElement>("a[data-day-link]");
  return link && controls.contains(link) ? link : undefined;
}

function bindTouch(
  controls: HTMLElement,
  signal: AbortSignal,
  show: (link: HTMLAnchorElement) => void,
  hide: (link: HTMLAnchorElement) => void
) {
  const holdDelay = 450;
  let start: Touch | undefined;
  let timer: number | undefined;
  let held: HTMLAnchorElement | undefined;
  function stopTimer() {
    window.clearTimeout(timer);
    start = undefined;
  }

  function cancelTouch() {
    stopTimer();
    if (held) hide(held);
    held = undefined;
  }

  // A new touch dismisses the last preview, including a second finger or a
  // tap outside the picker. Let the browser handle scrolling and zooming.
  document.addEventListener(
    "touchstart",
    event => {
      cancelTouch();
      const link = touchedDayLink(event, controls);
      if (!link) return;
      start = event.touches[0];
      timer = window.setTimeout(() => {
        if (link.hidden) return;
        held = link;
        show(link);
        const hint = controls.querySelector<HTMLElement>(".hint");
        if (hint) hint.hidden = true;
        remember(previewKey);
      }, holdDelay);
    },
    { passive: true, signal }
  );

  controls.addEventListener(
    "touchmove",
    event => {
      if (!start) return;
      const { clientX, clientY } = event.touches[0];
      const distance = Math.hypot(
        clientX - start.clientX,
        clientY - start.clientY
      );
      if (distance > 10) {
        stopTimer();
        if (held) hide(held);
      }
    },
    { passive: true, signal }
  );
  controls.addEventListener("touchcancel", cancelTouch, { signal });
  controls.addEventListener(
    "touchend",
    event => {
      stopTimer();
      // Cancel the synthetic click only for this hold. The next tap remains native.
      if (held && event.cancelable) event.preventDefault();
    },
    { passive: false, signal }
  );

  controls.addEventListener(
    "contextmenu",
    event => {
      if (
        event.target instanceof Element &&
        (start || held?.contains(event.target))
      )
        event.preventDefault();
    },
    { signal }
  );
  window.addEventListener("blur", cancelTouch, { signal });
  signal.addEventListener("abort", cancelTouch, { once: true });
  return cancelTouch;
}

function bindPreviews(controls: HTMLElement, signal: AbortSignal) {
  let active: HTMLAnchorElement | undefined;
  function hide(link = active) {
    if (!link || link !== active) return;
    link.querySelector<HTMLElement>(".day-title")!.hidden = true;
    active = undefined;
  }

  function show(link: HTMLAnchorElement) {
    hide();
    if (link.hidden) return;
    active = link;
    const title = link.querySelector<HTMLElement>(".day-title")!;
    title.hidden = false;
    positionTitle(link, title);
  }
  const cancelTouch = bindTouch(controls, signal, show, hide);
  for (const link of controls.querySelectorAll<HTMLAnchorElement>(
    "a[data-day-link]"
  )) {
    link.onpointerenter = event => {
      if (event.pointerType !== "touch") show(link);
    };
    link.onpointerleave = event => {
      if (event.pointerType === "touch" || active !== link) return;
      const focused = controls.querySelector<HTMLAnchorElement>(
        "a[data-day-link]:focus-visible"
      );
      if (focused) show(focused);
      else hide(link);
    };
    link.onfocus = () => show(link);
    link.onblur = () => hide(link);
  }
  document.addEventListener(
    "keydown",
    event => {
      if (event.key === "Escape") {
        cancelTouch();
        hide();
      }
    },
    { signal }
  );
  return () => {
    if (active) show(active);
  };
}

function initAdventDays() {
  const controls = document.querySelector<HTMLElement>(
    "[data-day-controls], [data-day-picker]"
  );
  if (!controls) return;
  const controller = new AbortController();
  const { signal } = controller;
  const refreshPreview = bindPreviews(controls, signal);
  const links =
    controls.querySelectorAll<HTMLAnchorElement>("a[data-visit-key]");
  const current = controls.querySelector<HTMLAnchorElement>(
    "a[data-visit-key][aria-current]"
  );
  const hint = controls.querySelector<HTMLElement>(".hint");
  const progress = controls.querySelector<HTMLOutputElement>(
    "[data-day-progress]"
  );
  const resume = controls.querySelector<HTMLAnchorElement>(
    "[data-continue-reading]"
  );
  const completion = controls.querySelector<HTMLElement>(
    "[data-series-complete]"
  );
  const days: DayLink[] = progress ? JSON.parse(progress.dataset.days!) : [];

  // Only opening a day article counts as a visit.
  if (current) remember(current.dataset.visitKey!);

  const refresh = () => {
    if (hint) hint.hidden = remembered(previewKey);
    for (const link of links) {
      const visited = link !== current && remembered(link.dataset.visitKey!);
      link.toggleAttribute("data-visited", visited);
      if (visited) link.setAttribute("aria-description", "Previously visited");
      else link.removeAttribute("aria-description");
    }
    if (progress && resume && completion) {
      updateProgress(progress, resume, completion, days);
    }
    refreshPreview();
  };
  refresh();
  window.addEventListener("resize", refreshPreview, { signal });
  window.addEventListener("storage", refresh, { signal });
  window.addEventListener("pageshow", refresh, { signal });
  document.addEventListener("astro:before-swap", () => controller.abort(), {
    once: true,
  });
}

initAdventDays();
document.addEventListener("astro:after-swap", initAdventDays);
