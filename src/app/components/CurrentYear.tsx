"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getYear = () => new Date().getFullYear();
// The page is prerendered at build time: hydrate with the build year, then show the current one.
const getBuildYear = () => Number(process.env.BUILD_YEAR);

export default function CurrentYear() {
    return useSyncExternalStore(subscribe, getYear, getBuildYear);
}
