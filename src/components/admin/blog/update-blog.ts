"use server";
import {
  PAINT_BRUSH,
  COLOR_GUIDE,
  DECORATIVE_PAINTS,
  INDUSTRIAL_COATING_3,
} from "@/lib/assests";
import prisma from "@/lib/prisma";

const sampleBlogPost = [
  {
    en: {
      id: "1",
      slug: "evolution-of-decorative-paints",
      title:
        "The Evolution of Decorative Paints: From Ancient Art to Modern Aesthetics",
      content:
        "Decorative paints have a rich history, evolving from natural pigments used in ancient civilizations to the advanced formulations we see today. In this blog, we explore the journey of decorative paints, highlighting key milestones and innovations that have shaped the industry. We'll delve into the transition from rudimentary mixtures to sophisticated products like Univest's DYRUP brand, known for its high-quality interior and exterior applications. Understanding this evolution provides insight into the artistry and science behind modern decorative coatings.",
      timestamp: "2025-02-09T12:00:00Z",
      image: DECORATIVE_PAINTS,
    },
    ar: {
      id: "1",
      slug: "evolution-of-decorative-paints",
      title: "تطور الدهانات الزخرفية: من الفن القديم إلى الجماليات الحديثة",
      content:
        "تتمتع الدهانات الزخرفية بتاريخ غني، حيث تطورت من الأصباغ الطبيعية المستخدمة في الحضارات القديمة إلى التركيبات المتقدمة التي نراها اليوم. في هذه المدونة، نستكشف رحلة الدهانات الزخرفية، مسلطين الضوء على المحطات الرئيسية والابتكارات التي شكلت هذه الصناعة. سنتناول الانتقال من الخلطات البدائية إلى المنتجات المتطورة مثل علامة DYRUP التابعة لشركة Univest، والمعروفة بتطبيقاتها عالية الجودة للداخل والخارج. فهم هذا التطور يوفر نظرة ثاقبة على الفن والعلم وراء الطلاءات الزخرفية الحديثة.",
      timestamp: "2025-02-09T12:00:00Z",
      image: DECORATIVE_PAINTS,
    },
  },
  {
    en: {
      id: "2",
      slug: "innovations-in-industrial-coatings",
      title:
        "Innovations in Industrial Coatings: Enhancing Durability and Performance",
      content:
        "The industrial sector demands coatings that offer exceptional durability and performance. Univest has been at the forefront of developing innovative industrial finishes, including nitrocellulose, polyurethane, alkyds, and epoxy coatings. This blog delves into the latest advancements in industrial coatings, discussing how these innovations contribute to enhanced protection, longevity, and efficiency in various applications. We'll also explore Univest's commitment to research and development in creating cutting-edge solutions for the industry.",
      timestamp: "2025-02-10T12:00:00Z",
      image: INDUSTRIAL_COATING_3,
    },
    ar: {
      id: "2",
      slug: "innovations-in-industrial-coatings",
      title: "الابتكارات في الطلاءات الصناعية: تعزيز المتانة والأداء",
      content:
        "يتطلب القطاع الصناعي طلاءات توفر متانة وأداء استثنائيين. كانت Univest في طليعة تطوير التشطيبات الصناعية المبتكرة، بما في ذلك طلاءات النيتروسليلوز والبولي يوريثان والألكيد والإيبوكسي. تتناول هذه المدونة أحدث التطورات في الطلاءات الصناعية، وتناقش كيف تساهم هذه الابتكارات في تعزيز الحماية وطول العمر والكفاءة في مختلف التطبيقات. سنستكشف أيضًا التزام Univest بالبحث والتطوير في إنشاء حلول متقدمة للصناعة.",
      timestamp: "2025-02-10T12:00:00Z",
      image: INDUSTRIAL_COATING_3,
    },
  },
  {
    en: {
      id: "3",
      slug: "sustainable-painting-practices",
      title:
        "Sustainable Painting Practices: Univest's Commitment to the Environment",
      content:
        "As environmental concerns become increasingly important, the painting industry is adopting more sustainable practices. Univest is dedicated to minimizing its environmental footprint by developing eco-friendly products and implementing sustainable manufacturing processes. This blog explores the various ways Univest promotes sustainability, from using low-VOC (volatile organic compounds) formulations to reducing waste and energy consumption in production. We'll also discuss the benefits of choosing sustainable paints for both consumers and the planet.",
      timestamp: "2025-02-11T12:00:00Z",
      image: PAINT_BRUSH,
    },
    ar: {
      id: "3",
      slug: "sustainable-painting-practices",
      title: "ممارسات الطلاء المستدامة: التزام Univest تجاه البيئة",
      content:
        "مع تزايد الاهتمام بالقضايا البيئية، يتبنى قطاع الطلاء ممارسات أكثر استدامة. تلتزم Univest بتقليل بصمتها البيئية من خلال تطوير منتجات صديقة للبيئة وتنفيذ عمليات تصنيع مستدامة. تستكشف هذه المدونة الطرق المختلفة التي تعزز بها Univest الاستدامة، بدءًا من استخدام تركيبات منخفضة المركبات العضوية المتطايرة (VOC) إلى تقليل النفايات واستهلاك الطاقة في الإنتاج. سنناقش أيضًا فوائد اختيار الدهانات المستدامة لكل من المستهلكين والكوكب.",
      timestamp: "2025-02-11T12:00:00Z",
      image: PAINT_BRUSH,
    },
  },
  {
    en: {
      id: "4",
      slug: "choosing-the-right-paint",
      title: "Choosing the Right Paint: A Comprehensive Guide for Homeowners",
      content:
        "Selecting the appropriate paint for your home can be a daunting task, given the multitude of options available. This comprehensive guide aims to simplify the decision-making process by breaking down the different types of paints and their ideal applications. We'll cover various finishes, such as matte, satin, and gloss, and discuss their suitability for different surfaces and rooms. Additionally, we'll highlight Univest's DYRUP product line, offering recommendations to help homeowners achieve the best results for their specific needs.",
      timestamp: "2025-02-12T12:00:00Z",
      image: COLOR_GUIDE,
    },
    ar: {
      id: "4",
      slug: "choosing-the-right-paint",
      title: "اختيار الطلاء المناسب: دليل شامل لأصحاب المنازل",
      content:
        "قد يكون اختيار الطلاء المناسب لمنزلك مهمة شاقة نظرًا لتعدد الخيارات المتاحة. يهدف هذا الدليل الشامل إلى تبسيط عملية اتخاذ القرار من خلال توضيح الأنواع المختلفة من الدهانات وتطبيقاتها المثالية. سنغطي التشطيبات المختلفة، مثل المطفي والساتان واللامع، ونناقش مدى ملاءمتها للأسطح والغرف المختلفة. بالإضافة إلى ذلك، سنسلط الضوء على خط",
      timestamp: "2025-02-12T12:00:00Z",
      image: COLOR_GUIDE,
    },
  },
];
const updates = sampleBlogPost.map((blog) => ({
  slug: blog.en.slug,
  enTitle: blog.en.title,
  enContent: blog.en.content,
  arTitle: blog.ar.title,
  arContent: blog.ar.content,
  image: blog.en.image,
}));
export async function updateBlogs() {
  updates.forEach(async (u) => {
    await prisma.blog.update({
      where: {
        slug: u.slug,
      },
      data: {
        image: u.image,
        en: {
          title: u.enTitle,
          content: u.enContent,
        },
        ar: {
          title: u.arTitle,
          content: u.arContent,
        },
      },
    });
  });
}
