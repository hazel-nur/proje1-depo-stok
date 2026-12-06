import type { ReactNode } from "react";

// Silinenler sayfasındaki kaynak türü (hangi liste, nasıl gösterilir)
export type Tur = { key: string; label: string; url: string; ad: (r: any) => ReactNode | string; ek?: (r: any) => string };
