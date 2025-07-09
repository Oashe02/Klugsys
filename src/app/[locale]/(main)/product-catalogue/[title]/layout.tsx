"use client";

import "@/../../public/dflip/css/themify-icons.min.css";
import "@/../../public/dflip/css/dflip.min.css";
import React, { useEffect } from "react";

export default function CatalogueLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const scriptJquery = document.createElement("script");
    scriptJquery.src = "/dflip/js/libs/jquery.min.js";
    scriptJquery.async = true;

    scriptJquery.onload = () => {
      // Load dflip.min.js only after jQuery is fully loaded
      const scriptDflip = document.createElement("script");
      scriptDflip.src = "/dflip/js/dflip.min.js";
      scriptDflip.async = true;
      document.body.appendChild(scriptDflip);

      scriptDflip.onload = () => {};
    };

    document.body.appendChild(scriptJquery);

    return () => {
      document.body.removeChild(scriptJquery);
    };
  }, []);

  return <>{children}</>;
}
