"use client"
import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";
export type ViewingRequest = {
    id: string;
    kind: "عقار" | "مشروع" | "وحدة" | "عام";
    targetId: string;
    targetTitle: string;
    name: string;
    phone: string;
    email: string;
    date: string;
    time: string;
    message: string;
    status: "قيد المراجعة" | "مؤكد" | "منتهى";
    createdAt: string;
};

type Ctx = {
    favorites: string[];
    compare: string[];
    requests: ViewingRequest[];
    isFavorite: (id: string) => boolean;
    toggleFavorite: (id: string) => void;
    inCompare: (id: string) => boolean;
    toggleCompare: (id: string) => void;
    clearCompare: () => void;
    addRequest: (r: Omit<ViewingRequest, "id" | "status" | "createdAt">) => void;
};

const KEY = "browse_state_v1";
const uid = () => Math.random().toString(36).slice(2, 10);

const BrowseContext = createContext<Ctx | null>(null);

export const BrowseProvider = ({ children }: { children: ReactNode }) => {
    const [state, setState] = useState<{ favorites: string[]; compare: string[]; requests: ViewingRequest[] }>(() => {
        try {
            const raw = localStorage.getItem(KEY);
            if (raw) return { favorites: [], compare: [], requests: [], ...JSON.parse(raw) };
        } catch { }
        return { favorites: [], compare: [], requests: [] };
    });

    useEffect(() => {
        localStorage.setItem(KEY, JSON.stringify(state));
    }, [state]);

    const value: Ctx = {
        ...state,
        isFavorite: (id) => state.favorites.includes(id),
        toggleFavorite: (id) =>
            setState((s) => ({
                ...s,
                favorites: s.favorites.includes(id) ? s.favorites.filter((x) => x !== id) : [...s.favorites, id],
            })),
        inCompare: (id) => state.compare.includes(id),
        toggleCompare: (id) =>
            setState((s) => ({
                ...s,
                compare: s.compare.includes(id)
                    ? s.compare.filter((x) => x !== id)
                    : s.compare.length >= 3
                        ? s.compare
                        : [...s.compare, id],
            })),
        clearCompare: () => setState((s) => ({ ...s, compare: [] })),
        addRequest: (r) =>
            setState((s) => ({
                ...s,
                requests: [
                    { ...r, id: uid(), status: "قيد المراجعة", createdAt: new Date().toISOString().slice(0, 10) },
                    ...s.requests,
                ],
            })),
    };

    return <BrowseContext.Provider value={value}>{children}</BrowseContext.Provider>;
};

export const useBrowse = () => {
    const ctx = useContext(BrowseContext);
    if (!ctx) throw new Error("useBrowse must be used within BrowseProvider");
    return ctx;
};