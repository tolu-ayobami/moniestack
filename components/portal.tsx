// components/Portal.tsx
"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

interface PortalProps {
    children: React.ReactNode;
}

export default function Portal({ children }: PortalProps) {
    const mountRef = useRef<Element | null>(null);

    if (!mountRef.current && typeof document !== "undefined") {
        mountRef.current = document.body;
    }

    if (!mountRef.current) return null;

    return createPortal(children, mountRef.current);
}