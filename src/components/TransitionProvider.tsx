"use client";

import { AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { useContext, useState } from "react";
import { LayoutRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";

function FrozenRouter({ children }: { children: React.ReactNode }) {
  const context = useContext(LayoutRouterContext);
  const [frozen] = useState(context);
  
  return (
    <LayoutRouterContext.Provider value={frozen}>
      {children}
    </LayoutRouterContext.Provider>
  );
}

export default function TransitionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <AnimatePresence mode="wait" initial={false}>
      {/* key change forces AnimatePresence to unmount old page and mount new one */}
      <div key={pathname} style={{ width: "100%" }}>
        <FrozenRouter>{children}</FrozenRouter>
      </div>
    </AnimatePresence>
  );
}
