export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 md:p-24 bg-gradient-to-b from-blue-600 to-white">
      <div className="text-center">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-widest text-white drop-shadow-md">
          MENUJO
        </h1>
        <p className="mt-6 text-lg sm:text-xl md:text-2xl text-blue-50 font-medium">
          منيو الأردن: الجيل القادم من المنيو الرقمي الذكي 🚀
        </p>
        <div className="mt-10 flex gap-4 justify-center">
          <button className="px-6 py-3 md:px-10 md:py-4 bg-white text-blue-600 rounded-full font-bold text-lg shadow-lg hover:bg-blue-50 transition-all transform hover:scale-105">
             هون صارت يا لعيييييييب
          </button>
        </div>
      </div>
    </main>
  );
}