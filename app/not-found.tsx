import Link from "next/link";

export default function NotFound() {
  return (
    <main dir="rtl" className="flex min-h-screen flex-col items-center justify-center gap-6 bg-[#141312] px-6 text-center text-[#f3ebe0]">
      <h1
        className="text-3xl font-normal"
        style={{ fontFamily: '"Frank Ruhl Libre", Georgia, serif' }}
      >
        העמוד לא נמצא
      </h1>
      <Link href="/" className="text-[#c9a468] underline-offset-4 hover:underline">
        חזרה לבית השלם
      </Link>
    </main>
  );
}
