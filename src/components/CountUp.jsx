import { useEffect, useRef } from "react";
import { useInView, useMotionValue, useTransform, animate } from "framer-motion";

/**
 * Animate a number count-up when the component enters the viewport.
 * @param {object} props
 * @param {number} props.to - The target number to count up to.
 * @param {number} [props.duration=1.5] - The animation duration in seconds.
 * @param {string} [props.suffix=""] - A suffix to append to the number (e.g. "+", "%").
 */
export default function CountUp({ to, duration = 1.5, suffix = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, to, {
        duration: duration,
        ease: "easeOut",
      });
      return controls.stop;
    }
  }, [isInView, to, duration, count]);

  useEffect(() => {
    return rounded.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = latest + suffix;
      }
    });
  }, [rounded, suffix]);

  return (
    <span ref={ref} className="font-sans font-bold">
      0{suffix}
    </span>
  );
}
