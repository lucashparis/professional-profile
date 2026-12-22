"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getYear = () => new Date().getFullYear();
// Prerendered page: hydrate with the build year to avoid a mismatch, then show the current one.
const getBuildYear = () => Number(process.env.BUILD_YEAR);

export default function CurrentYear() {
    return useSyncExternalStore(subscribe, getYear, getBuildYear);
}
