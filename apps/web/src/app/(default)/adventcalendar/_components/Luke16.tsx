import Image from "next/image";

export default function Luke16() {
  return (
    <div className="flex flex-col items-center gap-3">
      <h1 className="text-center text-xl font-bold text-[#a84d45]">Bilde av et søtt dyr!</h1>
      <Image
        src="/calendar/luke13.png"
        alt="Sel med nisselue"
        width={640}
        height={667}
        className="h-auto max-h-[60dvh] w-auto max-w-full rounded-xl object-contain"
      />
    </div>
  );
}
