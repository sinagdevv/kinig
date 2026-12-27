"use client";

import dynamic from "next/dynamic";
import { Deferred } from "./LandingMotion";

// Heavy interactive demos load on idle or when they approach the viewport.
const Body = dynamic(() => import("./LandingDemos").then((m) => m.BodyDemo), { ssr: false });
const Modes = dynamic(() => import("./LandingDemos").then((m) => m.ModesDemo), { ssr: false });

export const LazyBodyDemo = () => <Deferred placeholder="defer-body"><Body /></Deferred>;
export const LazyModesDemo = () => <Deferred placeholder="defer-modes"><Modes /></Deferred>;
