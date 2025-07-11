import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-black">
      {/* Background gradients - Right side */}
      <div className="absolute -right-32 top-1/2 h-[400px] w-[400px] -translate-y-1/2 rotate-90 sm:h-[600px] sm:w-[600px] lg:h-[800px] lg:w-[800px] xl:h-[906px] xl:w-[906px]">
        <Image
          src="/assets/services/Ellipse 1.png"
          alt=""
          fill
          className="object-cover opacity-80"
          priority
        />
      </div>

      {/* Background gradients - Left side */}
      <div className="absolute -left-32 top-1/2 h-[400px] w-[400px] -translate-y-1/2 sm:h-[600px] sm:w-[600px] lg:h-[800px] lg:w-[800px] xl:h-[906px] xl:w-[906px]">
        <Image
          src="/assets/services/Ellipse 2.png"
          alt=""
          fill
          className="object-cover opacity-60"
          priority
        />
      </div>

      {/* Diagonal accent line */}
      <div className="absolute left-0 top-0 h-48 w-px origin-top-left rotate-45 transform bg-gradient-to-b from-cyan-400 to-transparent sm:h-64 lg:h-96"></div>

      {/* Main content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:pb-32 lg:pt-20">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="space-y-6 text-center lg:space-y-8 lg:text-left">
            <div className="space-y-3 sm:space-y-4">
              <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl xl:text-6xl">
                Autonomous AI Agents.
              </h1>
              <h2 className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-3xl font-bold leading-tight text-transparent sm:text-4xl lg:text-5xl xl:text-6xl">
                Stronger Business Impact.
              </h2>
            </div>

            <p className="mx-auto max-w-lg text-base leading-relaxed text-gray-300 sm:text-lg lg:mx-0">
              In KLUGSYS, we craft bold, integrated tech solutions that
              transform your business, from strategy to scalable deployment,
              delivering cutting-edge results and lasting ROI.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center sm:gap-4 lg:justify-start">
              <Button
                size="lg"
                className="bg-white px-6 py-3 text-sm font-medium text-black hover:bg-gray-100 sm:px-8 sm:text-base"
              >
                Schedule a Founder&apos;s Call
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-purple-500 bg-transparent px-6 py-3 text-sm font-medium text-purple-400 hover:bg-purple-500 hover:text-white sm:px-8 sm:text-base"
              >
                Check Our Portfolios
              </Button>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="relative h-[300px] w-[300px] sm:h-[400px] sm:w-[400px] lg:top-[50px] lg:h-[500px] lg:w-[500px] xl:top-[100px] xl:h-[640px] xl:w-[640px]">
              <Image
                src="/assets/services/graphic.png"
                alt="3D geometric AI visualization"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
