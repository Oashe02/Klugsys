"use client";
import { useState, useEffect } from "react";

const useScreenSize = (maxWidth: number) => {
  const [isSmallerThan, setIsSmallerThan] = useState(
    typeof window !== "undefined" ? window.innerWidth <= maxWidth : false,
  );

  useEffect(() => {
    const handleResize = () => {
      setIsSmallerThan(window.innerWidth <= maxWidth);
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, [maxWidth]);

  return { isSmallerThan };
};

export default useScreenSize;
