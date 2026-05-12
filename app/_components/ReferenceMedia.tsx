type ReferenceMediaProps = {
  className?: string;
  framed?: boolean;
};

export default function ReferenceMedia({ className = "", framed = false }: ReferenceMediaProps) {
  return (
    <div
      className={`relative overflow-hidden ${framed ? "border border-neutral-200 bg-white" : "bg-white"} ${className}`}
      aria-label="Dental implant system reference video"
    >
      <video
        className="h-full w-full object-contain"
        src="/videos/facebook-video-q08ib.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />
      
    </div>
  );
}
