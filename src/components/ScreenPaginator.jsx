"use client";

import { useSlideLogic } from "@/src/context/SlideLogicContext";
import SCREENS from "@/src/data/Screens";
import "@/src/css/ScreenPaginator.css";

const SCREEN_LABELS = [
  "INICIO",
  "TRABAJOS",
  "PROCEDIMIENTO",
  "GENERACIÓN CON IA",
  "GAMING",
];

export function ScreenPaginatorDesktop() {
  const { activeScreen, goToScreen } = useSlideLogic();

  const progress =
    SCREENS.length > 1
      ? (activeScreen / (SCREENS.length - 1)) * 100
      : 0;

  return (
    <nav
      className="screen-paginator screen-paginator-desktop"
      aria-label="Navegación de pantallas"
    >
      <div
        className="screen-paginator-track screen-paginator-track-vertical"
        style={{ "--screen-progress": `${progress}%` }}
      >
        {SCREENS.map((_, index) => {
          const isActive = activeScreen === index;
          const label = SCREEN_LABELS[index] || `PANTALLA ${index + 1}`;

          return (
            <button
              key={index}
              type="button"
              onClick={() => goToScreen(index)}
              className={`screen-paginator-point ${
                isActive ? "is-active" : ""
              }`}
              aria-label={`Ir a ${label}`}
              aria-current={isActive ? "step" : undefined}
              title={label}
            >
              <span className="screen-paginator-dot" />
              <span className="screen-paginator-label">
                {label}
              </span>
            </button>
          );
        })}
      </div>

      <span className="screen-paginator-counter">
        {String(activeScreen + 1).padStart(2, "0")}
        {" / "}
        {String(SCREENS.length).padStart(2, "0")}
      </span>
    </nav>
  );
}

export function ScreenPaginatorMobile() {
  const { activeScreen, goToScreen } = useSlideLogic();

  const progress =
    SCREENS.length > 1
      ? (activeScreen / (SCREENS.length - 1)) * 100
      : 0;

  return (
    <nav
      className="screen-paginator screen-paginator-mobile"
      aria-label="Navegación de pantallas"
    >
      <div
        className="screen-paginator-track screen-paginator-track-horizontal"
        style={{ "--screen-progress": `${progress}%` }}
      >
        {SCREENS.map((_, index) => {
          const isActive = activeScreen === index;
          const label = SCREEN_LABELS[index] || `PANTALLA ${index + 1}`;

          return (
            <button
              key={index}
              type="button"
              onClick={() => goToScreen(index)}
              className={`screen-paginator-point ${
                isActive ? "is-active" : ""
              }`}
              aria-label={`Ir a ${label}`}
              aria-current={isActive ? "step" : undefined}
            >
              <span className="screen-paginator-dot" />
            </button>
          );
        })}
      </div>

      <span className="screen-paginator-counter">
        {String(activeScreen + 1).padStart(2, "0")}
        {" / "}
        {String(SCREENS.length).padStart(2, "0")}
      </span>
    </nav>
  );
}