"use client";

import Link from "next/link";

let pressed = "";

/** A link around a project photo. The project page shows the same file until its larger one has loaded. */
export function ProjectLink(props: React.ComponentProps<typeof Link>) {
  return <Link {...props} transitionTypes={["photo"]} onClick={(event) => { pressed = event.currentTarget.querySelector("img")?.currentSrc ?? ""; }} />;
}

/** The photo that was pressed on the page before, if it was this one. */
export function pressedPhoto(src: string) {
  return pressed.includes(encodeURIComponent(src)) ? pressed : undefined;
}
