"use client"
import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";
export type SessionUser = {
    id: string;
    fullName: string;
    email: string;
    phone: string;
    avatar?: string;
    role: "owner" | "admin" | "agent";
    companyIds: string[]; // companies this user can access
    activeCompanyId: string | null;
    language: "ar" | "en";
    timezone: string;
    twoFactor: boolean;
    createdAt: string;
};

export type UserPrefs = {
    emailLeads: boolean;
    emailBilling: boolean;
    emailProduct: boolean;
    waLeads: boolean;
    waBilling: boolean;
    pushLeads: boolean;
    pushMentions: boolean;
    digest: "instant" | "daily" | "weekly" | "off";
};

const KEY = "saas_auth_v1";

type Ctx = {
    user: SessionUser | null;
    prefs: UserPrefs;
    isAuthed: boolean;
    login: (email: string, password: string) => Promise<SessionUser>;
    logout: () => void;
    update: (patch: Partial<SessionUser>) => void;
    updatePrefs: (patch: Partial<UserPrefs>) => void;
    setActiveCompany: (id: string) => void;
};

const defaultPrefs: UserPrefs = {
    emailLeads: true, emailBilling: true, emailProduct: false,
    waLeads: true, waBilling: false,
    pushLeads: true, pushMentions: true,
    digest: "daily",
};

const seedUser = (email: string): SessionUser => ({
    id: "usr_" + Math.random().toString(36).slice(2, 8),
    fullName: "أحمد المالكى",
    email: email || "ahmed@aqari.sa",
    phone: "+966 50 123 4567",
    role: "owner",
    companyIds: ["co_aqari", "co_almasa", "co_khaleej"],
    activeCompanyId: "co_aqari",
    language: "ar",
    timezone: "Asia/Riyadh",
    twoFactor: false,
    createdAt: "2024-01-15",
});

const AuthContext = createContext<Ctx | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<SessionUser | null>(() => {
        try { const raw = localStorage.getItem(KEY); if (raw) return JSON.parse(raw).user ?? null; } catch { }
        return null;
    });
    const [prefs, setPrefs] = useState<UserPrefs>(() => {
        try { const raw = localStorage.getItem(KEY); if (raw) return { ...defaultPrefs, ...(JSON.parse(raw).prefs ?? {}) }; } catch { }
        return defaultPrefs;
    });

    useEffect(() => {
        localStorage.setItem(KEY, JSON.stringify({ user, prefs }));
    }, [user, prefs]);

    const value: Ctx = {
        user,
        prefs,
        isAuthed: !!user,
        login: async (email) => {
            await new Promise((r) => setTimeout(r, 600));
            const u = seedUser(email);
            setUser(u);
            return u;
        },
        logout: () => setUser(null),
        update: (patch) => setUser((u) => (u ? { ...u, ...patch } : u)),
        updatePrefs: (patch) => setPrefs((p) => ({ ...p, ...patch })),
        setActiveCompany: (id) => setUser((u) => (u ? { ...u, activeCompanyId: id } : u)),
    };

    return <AuthContext.Provider value={value}> {children} </AuthContext.Provider>;
};

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used within AuthProvider");
    return ctx;
};