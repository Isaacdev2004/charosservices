"use client";

import { useEffect, useRef } from "react";

function setPressed(button: Element, active: boolean, selectedAttr: "aria-expanded" | "aria-selected") {
  button.classList.toggle("bg-primary", active);
  button.classList.toggle("text-on-primary", active);
  button.classList.toggle("bg-surface", !active);
  button.classList.toggle("text-on-surface", !active);
  button.classList.toggle("border", !active);
  button.classList.toggle("border-border-subtle", !active);
  if (selectedAttr === "aria-selected") {
    button.setAttribute("aria-selected", String(active));
  }
}

function applyInsightFilter(root: HTMLElement) {
  const active = root.querySelector(".insight-cat.bg-primary");
  const category = active?.getAttribute("data-cat") || "all";
  const query = (root.querySelector<HTMLInputElement>("#insights-search")?.value || "").trim().toLowerCase();
  root.querySelectorAll<HTMLElement>(".insight-card").forEach((card) => {
    const categoryOk = category === "all" || card.getAttribute("data-cat") === category;
    const textOk = !query || (card.textContent || "").toLowerCase().includes(query);
    card.classList.toggle("hidden", !(categoryOk && textOk));
  });
}

export function StitchPage({ html }: { html: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const currentPath = window.location.pathname.replace(/\/$/, "") || "/";
    root.querySelectorAll<HTMLAnchorElement>("#services-mega-menu a[href]").forEach((link) => {
      const href = link.getAttribute("href") || "";
      if (href !== currentPath) return;
      link.classList.add("border-primary", "bg-sage-surface");
      link.classList.remove("border-border-subtle", "bg-surface-subtle");
    });

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;

      const servicesBtn = target.closest("#services-menu-btn");
      const megaMenu = root.querySelector<HTMLElement>("#services-mega-menu");
      const mobileBtn = target.closest("#mobile-menu-btn");
      const mobileDrawer = root.querySelector<HTMLElement>("#mobile-drawer");

      if (servicesBtn && megaMenu) {
        const isOpen = !megaMenu.classList.contains("hidden");
        megaMenu.classList.toggle("hidden", isOpen);
        servicesBtn.setAttribute("aria-expanded", String(!isOpen));
        return;
      }

      if (mobileBtn && mobileDrawer) {
        const isOpen = !mobileDrawer.classList.contains("hidden");
        mobileDrawer.classList.toggle("hidden", isOpen);
        mobileBtn.setAttribute("aria-expanded", String(!isOpen));
        const icon = mobileBtn.querySelector(".material-symbols-outlined");
        if (icon) icon.textContent = isOpen ? "menu" : "close";
        return;
      }

      if (mobileDrawer && target.closest("#mobile-drawer a")) {
        mobileDrawer.classList.add("hidden");
        root.querySelector("#mobile-menu-btn")?.setAttribute("aria-expanded", "false");
        const icon = root.querySelector("#mobile-menu-btn .material-symbols-outlined");
        if (icon) icon.textContent = "menu";
      }

      if (megaMenu && !megaMenu.classList.contains("hidden")) {
        const insideMenu = target.closest("#services-mega-menu, #services-menu-btn, a[href='/services']");
        if (!insideMenu) {
          megaMenu.classList.add("hidden");
          root.querySelector("#services-menu-btn")?.setAttribute("aria-expanded", "false");
        }
      }

      const categoryBtn = target.closest<HTMLElement>(".insight-cat");
      if (categoryBtn) {
        const category = categoryBtn.getAttribute("data-cat");
        root.querySelectorAll(".insight-cat").forEach((button) => {
          setPressed(button, button.getAttribute("data-cat") === category, "aria-expanded");
        });
        applyInsightFilter(root);
        return;
      }

      const stageTab = target.closest<HTMLElement>(".stage-tab");
      if (stageTab) {
        const stage = stageTab.getAttribute("data-stage");
        root.querySelectorAll(".stage-tab").forEach((tab) => {
          setPressed(tab, tab.getAttribute("data-stage") === stage, "aria-selected");
        });
        root.querySelectorAll<HTMLElement>(".stage-panel").forEach((panel) => {
          panel.classList.toggle("hidden", panel.id !== `stage-panel-${stage}`);
        });
        return;
      }

      const filterBtn = target.closest<HTMLElement>(".filter-btn");
      if (filterBtn) {
        const filter = filterBtn.getAttribute("data-filter");
        root.querySelectorAll(".filter-btn").forEach((button) => {
          setPressed(button, button.getAttribute("data-filter") === filter, "aria-expanded");
        });
        root.querySelectorAll<HTMLElement>(".project-card").forEach((card) => {
          const categories = card.getAttribute("data-category") || "";
          card.classList.toggle("hidden", filter !== "all" && !categories.includes(filter || ""));
        });
      }
    };

    const onSubmit = (event: Event) => {
      const form = event.target as HTMLFormElement | null;
      if (!form || form.id !== "consultation-form") return;
      event.preventDefault();
      const feedback = root.querySelector<HTMLElement>("#form-feedback");
      if (!feedback) return;
      feedback.classList.remove("hidden", "bg-primary-tint", "text-on-primary-tint", "bg-sage-surface", "text-on-sage-surface");
      if (!form.checkValidity()) {
        feedback.classList.add("bg-primary-tint", "text-on-primary-tint");
        feedback.textContent = "Please complete all required fields and confirm your privacy consent before submitting.";
        form.reportValidity();
        return;
      }
      feedback.classList.add("bg-sage-surface", "text-on-sage-surface");
      feedback.textContent =
        "Thank you. Your consultation request has been recorded and will be routed to the appropriate Charos Services Limited division lead.";
      form.reset();
    };

    const onInput = (event: Event) => {
      const field = event.target as HTMLElement | null;
      if (field?.id === "insights-search") applyInsightFilter(root);
    };

    root.addEventListener("click", onClick);
    root.addEventListener("submit", onSubmit);
    root.addEventListener("input", onInput);
    return () => {
      root.removeEventListener("click", onClick);
      root.removeEventListener("submit", onSubmit);
      root.removeEventListener("input", onInput);
    };
  }, [html]);

  return (
    <div
      ref={ref}
      className="bg-surface text-on-surface font-body min-h-[1024px] flex flex-col antialiased"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
