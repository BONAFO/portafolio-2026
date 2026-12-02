"use client";

import ActualScreen from "@/src/screens/ActualScreen";
import { useScreen } from "@/src/context/ScreenContext";

import {
  ScreenPaginatorDesktop,
  ScreenPaginatorMobile,
} from "@/src/components/ScreenPaginator";

export default function MainLayout({ children }) {
  const { isDesktop, screenLoaded } = useScreen();

  return (
    <main className="relative h-dvh w-full overflow-hidden">
      <ActualScreen />

      {screenLoaded && (
        isDesktop ? (
          <ScreenPaginatorDesktop />
        ) : (
          <ScreenPaginatorMobile />
        )
      )}
    </main>
  );
}