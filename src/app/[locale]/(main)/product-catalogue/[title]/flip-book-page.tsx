// "use client";

// import { Button } from "@/components/ui/button";
// import { useRouter } from "next/navigation";
// import { ArrowLeft } from "lucide-react";
// import { useEffect } from "react";

// interface FlipbookPageClientProps {
//   title: string;
// }
// export default function FlipbookPageClient({ title }: FlipbookPageClientProps) {
//   const html = `<div class="_df_book bg-card" id="${title}" source="/pdfs/${title}.pdf"></div>`;
//   const router = useRouter();
//   useEffect(() => {
//     const disableScroll = (event: Event) => event.preventDefault();
//     window.addEventListener("wheel", disableScroll, { passive: false });
//     return () => window.removeEventListener("wheel", disableScroll);
//   }, []);
//   return (
//     <div className="relative">
//       <Button
//         title="Back"
//         size={"icon"}
//         variant={"outline"}
//         className="absolute left-2 top-2 z-[2] rounded-full sm:left-4 md:left-8 lg:left-12"
//         onClick={() => router.back()}
//       >
//         <ArrowLeft />
//       </Button>
//       <div className="bg-card" dangerouslySetInnerHTML={{ __html: html }} />
//     </div>
//   );
// }



// first 
"use client"

import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { useEffect } from "react"
import { PRODUCT_CATALOGUE_2D } from "@/lib/assests"

interface FlipbookPageClientProps {
  title: string
}

export default function FlipbookPageClient({ title }: FlipbookPageClientProps) {
  const router = useRouter()
  const diyarCatalog = PRODUCT_CATALOGUE_2D.find((item) => item.pdf.startsWith("http"))
  const html =
    title === "diyar"
      ? `<div class="_df_book bg-card" id="diyar" source="${diyarCatalog?.pdf}"></div>`
      : `<div class="_df_book bg-card" id="${title}" source="/pdfs/${title}.pdf"></div>`

  useEffect(() => {
    const disableScroll = (event: Event) => event.preventDefault()
    window.addEventListener("wheel", disableScroll, { passive: false })
    return () => window.removeEventListener("wheel", disableScroll)
  }, [])

  return (
    <div className="relative">
      <Button
        title="Back"
        size={"icon"}
        variant={"outline"}
        className="absolute left-2 top-2 z-[2] rounded-full sm:left-4 md:left-8 lg:left-12"
        onClick={() => router.back()}
      >
        <ArrowLeft />
      </Button>
      <div className="bg-card" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  )
}
