import React, { useEffect, useRef, useState } from "react";
import { easeInOut, motion } from "motion/react";

export default function RevealOnScroll({ children, ...props }) {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
    // ref={ref}
    // initial={{ opacity: 0, y: 30 }}
    // animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
    // transition={{
    //   duration: 0.3,
    //   delay: 0.1,
    //   ease: "easeInOut",
    // }}
    // {...props}
    >
      {children}
    </motion.div>
  );
}
