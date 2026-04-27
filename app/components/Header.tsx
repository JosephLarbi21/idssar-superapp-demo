export default function Header() {
  return (
    <header className="flex justify-between items-center px-6 py-4 border-b border-[#1A1A22]">
      <h1 className="text-[#DAA520] font-extrabold tracking-widest text-xl">
        IDSSAR
      </h1>
      <span className="text-gray-400 text-sm">
        Verified ID: +233... | Score: 98
      </span>
    </header>
  );
}