"use client";

export default function VideoWithGradient() {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="/assets/home/default.mp4" type="video/mp4" />
        Video Tag
      </video>

      <div className="absolute inset-0 bg-gradient-to-br from-[#040711] via-[#ac26c4] to-[#aa0bff] mix-blend-multiply"></div>

      <div className="absolute inset-0 bg-gradient-to-r from-purple-800/60 to-black/90 mix-blend-overlay"></div>
    </div>
  );
}
