import Image from "next/image";

type ClinicalImageProps = {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
};

export default function ClinicalImage({ src, alt, priority = false, className = "" }: ClinicalImageProps) {
  return (
    <div className={`relative min-h-[360px] overflow-hidden bg-[#f6f3ed] lg:min-h-[520px] ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="object-cover"
      />
    </div>
  );
}
