import Image from "next/image";

type Props = {
  title: string;
  as?: "h1" | "h2";
  align?: "center" | "left";
  tone?: "primary" | "light";
  ornament?: boolean;
  className?: string;
};

export default function SectionTitle({
  title,
  as: Tag = "h2",
  align = "center",
  tone = "primary",
  // The ornament is a brand accent: use it on a couple of key sections per page, not every one.
  ornament = false,
  className = "",
}: Props) {
  const center = align === "center";
  return (
    <div className={`mb-6 lg:mb-8 ${center ? "text-center" : ""} ${className}`}>
      {ornament && (
        <Image
          src="/images/brand/divider-1-s.svg"
          alt=""
          width={190}
          height={42}
          className={`mb-2 h-7 w-auto lg:h-8 ${center ? "mx-auto" : ""} ${tone === "light" ? "invert opacity-80" : ""}`}
        />
      )}
      <Tag
        className={`text-[1.65rem] font-semibold leading-tight sm:text-3xl lg:text-[2.25rem] ${
          tone === "light" ? "text-white" : "text-primary"
        }`}
      >
        {title}
      </Tag>
    </div>
  );
}
