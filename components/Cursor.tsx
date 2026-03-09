"use client";
import { useEffect } from "react";

export default function Cursor() {
  useEffect(() => {
    const cursor = document.querySelector<HTMLElement>(".cursor");
    const follower = document.querySelector<HTMLElement>(".cursor-follower");
    if (!cursor || !follower) return;

    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    const move = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = mouseX + "px";
      cursor.style.top = mouseY + "px";
    };

    const animate = () => {
      followerX += (mouseX - followerX) * 0.12;
      followerY += (mouseY - followerY) * 0.12;
      follower.style.left = followerX + "px";
      follower.style.top = followerY + "px";
      requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", move);
    animate();

    const links = document.querySelectorAll("a, button, [role='button']");
    links.forEach((el) => {
      el.addEventListener("mouseenter", () => {
        cursor.style.width = "6px";
        cursor.style.height = "6px";
        follower.style.width = "50px";
        follower.style.height = "50px";
        follower.style.borderColor = "rgba(0,255,136,0.6)";
      });
      el.addEventListener("mouseleave", () => {
        cursor.style.width = "10px";
        cursor.style.height = "10px";
        follower.style.width = "36px";
        follower.style.height = "36px";
        follower.style.borderColor = "rgba(0,255,136,0.35)";
      });
    });

    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      <div className="cursor" />
      <div className="cursor-follower" />
    </>
  );
}
