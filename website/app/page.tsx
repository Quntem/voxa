export default function Page() {
  return (
    <div>
      <div className="px-16 py-12 hero-section">
        <header className="flex flex-row gap-4 items-center mb-15">
          <img src="./logo.png" className="logo-drop-shadow"></img>
          <h1 className="text-2xl font-bold">VOXA</h1>
          <div className="flex flex-row gap-6 ml-16 font-semibold">
            <a href="/download">Download</a>
            <a href="/voxa+">Voxa+</a>
            <a href="/resources">Resources</a>
          </div>
          <button className="transparent-button cursor-pointer px-4 py-2.5 rounded-xl font-bold text-sm ml-auto">Open VOXA</button>
        </header>
        <div>
          <p className="flex flex-row gap-1.5 items-center mb-8"><img src="./32-monotone-qn-logo.png" className="w-max h-max"></img> Created by Quntem</p>
          <h2 className="text-4xl font-bold mb-10">A NEW and FUN place to chat</h2>
          <div className="flex flex-row gap-7">
            <button className="bg-[#7E39A6] cursor-pointer px-5 py-2.5 rounded-xl">Get Started</button>
            <button className="cursor-pointer">Learn More</button>
          </div>
        </div>
      </div>
    </div>
  );
}