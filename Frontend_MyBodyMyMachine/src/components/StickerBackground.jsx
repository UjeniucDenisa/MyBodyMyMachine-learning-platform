import React from "react";
import "../styles/stickers.css";
import { IconBrain, IconKidneys, IconLiver, IconLungs, IconPancreas, IconStomach } from "./svgIcons.jsx";

export default function StickerBackground({ variant = "default" }) {
  // fundal cu „stickere” ca în mockup-uri
  return (
    <div className={`sticker-layer ${variant}`}>
      <div className="sticker s1"><IconLungs /></div>
      <div className="sticker s2"><IconPancreas /></div>
      <div className="sticker s3"><IconStomach /></div>
      <div className="sticker s4"><IconKidneys /></div>
      <div className="sticker s5"><IconBrain /></div>
      <div className="sticker s6"><IconLiver /></div>
    </div>
  );
}
