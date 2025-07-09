"use client";

import { AnimatedNavItem } from "@/components/animated-nav-item";
import { INFO_EMAIL, VAT_NUMBER } from "@/lib/constants";
import { TRANSPARENT_LOGO_FOOTER } from "@/lib/assests";
import Link from "@/components/locale-link";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";
import Image from "next/image";

export default function Footer() {
  const t = useTranslations();
  const data: LangType["Footer"] = t.raw("Footer");
  const navItems = data.navItems;
  return (
    <footer className="bg-card">
      <div className="mx-auto w-full max-w-screen-xl px-4 pb-1 pt-6 lg:py-8">
        <div className="md:flex md:justify-between">
          <div className="mb-6 md:mb-0">
            <Link href="/">
              <Image
                src={TRANSPARENT_LOGO_FOOTER}
                alt="Univest logo"
                sizes="100vw"
                width={0}
                height={0}
                className="w-full max-w-52 object-cover dark:invert dark:saturate-0"
              />
            </Link>
          </div>
          <div className="grid grid-cols-2 place-content-center gap-8 sm:grid-cols-3 sm:gap-10">
            {navItems.map((section, index) => (
              <div key={section.heading + index}>
                <h2 className="mb-3 text-sm font-semibold uppercase sm:mb-4">
                  {section.heading}
                </h2>
                <div className="flex flex-col font-medium">
                  {section.items.map((item) => (
                    <AnimatedNavItem
                      key={item.title}
                      href={item.href}
                      title={item.title}
                      className="w-max text-sm text-muted-foreground"
                      redirect={item.redirect}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <hr className="my-3 sm:mx-auto lg:my-5" />
        <div dir="ltr" className="sm:flex sm:items-center sm:justify-between">
          <div className="flex w-fit gap-2 [@media(max-width:430px)]:w-fit [@media(max-width:430px)]:justify-between">
            <Link href="https://wa.me/+966504443565" passHref target="_blank">
              <div
                title="WhatsApp"
                className="aspect-square rounded-full p-3 ring-muted transition-all duration-500 ease-in-out hover:rotate-[360deg] hover:bg-accent hover:ring-4"
              >
                <span className="sr-only">WhatsApp</span>
                <WhatsApp />
              </div>
            </Link>
            <Link
              href="https://www.instagram.com/univestsa"
              passHref
              target="_blank"
            >
              <div
                title="Instgram"
                className="aspect-square rounded-full p-3 ring-muted transition-all duration-500 ease-in-out hover:rotate-[360deg] hover:bg-accent hover:ring-4"
              >
                <span className="sr-only">Instgram</span>
                <Instagram />
              </div>
            </Link>
            <Link href="https://twitter.com/univestsa" passHref target="_blank">
              <div
                title="Twitter"
                className="aspect-square rounded-full p-3 ring-muted transition-all duration-500 ease-in-out hover:rotate-[360deg] hover:bg-accent hover:ring-4"
              >
                <span className="sr-only">Twitter</span>
                <Twitter />
              </div>
            </Link>
            <Link href={`mailto:${INFO_EMAIL}`} passHref target="_blank">
              <div
                title="Email"
                className="aspect-square rounded-full p-3 ring-muted transition-all duration-500 ease-in-out hover:rotate-[360deg] hover:bg-accent hover:ring-4"
              >
                <span className="sr-only">Email</span>
                <Email />
              </div>
            </Link>
          </div>
          <div className="hidden flex-col items-center text-xs text-muted-foreground sm:flex">
            {/* <span>CR: {CR_NUMBER}</span> */}
            <div className="flex flex-col items-center gap-0.5 font-codecPro tracking-wide">
              <Image
                src={"/vat.png"}
                alt="Saudi VAT"
                width={300}
                height={300}
                className="w-8"
              />
              <span className="text-[10px]">{VAT_NUMBER}</span>
            </div>
          </div>
          <span className="text-sm sm:text-center">{data.title}</span>
          <div className="mt-2 flex flex-col items-center text-muted-foreground sm:hidden">
            {/* <span>CR: {CR_NUMBER}</span> */}
            <div className="flex flex-col items-center gap-0.5 font-codecPro tracking-wide">
              <Image
                src={"/vat.png"}
                alt="Saudi VAT"
                width={300}
                height={300}
                className="w-8"
              />
              <span className="text-[10px]">{VAT_NUMBER}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function Email() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="size-6"
    >
      <path d="M1.5 8.67v8.58a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V8.67l-8.928 5.493a3 3 0 0 1-3.144 0L1.5 8.67Z" />
      <path d="M22.5 6.908V6.75a3 3 0 0 0-3-3h-15a3 3 0 0 0-3 3v.158l9.714 5.978a1.5 1.5 0 0 0 1.572 0L22.5 6.908Z" />
    </svg>
  );
}

export function Twitter() {
  return (
    <svg
      className="size-6"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      viewBox="0 0 20 17"
    >
      <path
        fillRule="evenodd"
        d="M20 1.892a8.178 8.178 0 0 1-2.355.635 4.074 4.074 0 0 0 1.8-2.235 8.344 8.344 0 0 1-2.605.98A4.13 4.13 0 0 0 13.85 0a4.068 4.068 0 0 0-4.1 4.038 4 4 0 0 0 .105.919A11.705 11.705 0 0 1 1.4.734a4.006 4.006 0 0 0 1.268 5.392 4.165 4.165 0 0 1-1.859-.5v.05A4.057 4.057 0 0 0 4.1 9.635a4.19 4.19 0 0 1-1.856.07 4.108 4.108 0 0 0 3.831 2.807A8.36 8.36 0 0 1 0 14.184 11.732 11.732 0 0 0 6.291 16 11.502 11.502 0 0 0 17.964 4.5c0-.177 0-.35-.012-.523A8.143 8.143 0 0 0 20 1.892Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function Instagram() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      className="size-[26px] dark:invert"
    >
      <path d="M 16.5 5 C 10.159 5 5 10.159 5 16.5 L 5 31.5 C 5 37.841 10.159 43 16.5 43 L 31.5 43 C 37.841 43 43 37.841 43 31.5 L 43 16.5 C 43 10.159 37.841 5 31.5 5 L 16.5 5 z M 34 12 C 35.105 12 36 12.895 36 14 C 36 15.104 35.105 16 34 16 C 32.895 16 32 15.104 32 14 C 32 12.895 32.895 12 34 12 z M 24 14 C 29.514 14 34 18.486 34 24 C 34 29.514 29.514 34 24 34 C 18.486 34 14 29.514 14 24 C 14 18.486 18.486 14 24 14 z M 24 17 A 7 7 0 1 0 24 31 A 7 7 0 1 0 24 17 z"></path>
    </svg>
  );
}

export function WhatsApp() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 50 50"
      className="size-6 dark:invert"
    >
      <path d="M25,2C12.318,2,2,12.318,2,25c0,3.96,1.023,7.854,2.963,11.29L2.037,46.73c-0.096,0.343-0.003,0.711,0.245,0.966 C2.473,47.893,2.733,48,3,48c0.08,0,0.161-0.01,0.24-0.029l10.896-2.699C17.463,47.058,21.21,48,25,48c12.682,0,23-10.318,23-23 S37.682,2,25,2z M36.57,33.116c-0.492,1.362-2.852,2.605-3.986,2.772c-1.018,0.149-2.306,0.213-3.72-0.231 c-0.857-0.27-1.957-0.628-3.366-1.229c-5.923-2.526-9.791-8.415-10.087-8.804C15.116,25.235,13,22.463,13,19.594 s1.525-4.28,2.067-4.864c0.542-0.584,1.181-0.73,1.575-0.73s0.787,0.005,1.132,0.021c0.363,0.018,0.85-0.137,1.329,1.001 c0.492,1.168,1.673,4.037,1.819,4.33c0.148,0.292,0.246,0.633,0.05,1.022c-0.196,0.389-0.294,0.632-0.59,0.973 s-0.62,0.76-0.886,1.022c-0.296,0.291-0.603,0.606-0.259,1.19c0.344,0.584,1.529,2.493,3.285,4.039 c2.255,1.986,4.158,2.602,4.748,2.894c0.59,0.292,0.935,0.243,1.279-0.146c0.344-0.39,1.476-1.703,1.869-2.286 s0.787-0.487,1.329-0.292c0.542,0.194,3.445,1.604,4.035,1.896c0.59,0.292,0.984,0.438,1.132,0.681 C37.062,30.587,37.062,31.755,36.57,33.116z"></path>
    </svg>
  );
}
