export default function Footer() {
  return (
    <footer className="bg-[#2e1065] py-5 px-7 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2.5">
        <img
          src="/assets/logo.jpeg"
          alt="Saksham Academy logo"
          className="w-7 h-7 rounded-full object-cover"
        />
        <p className="text-xs text-white/30">
          © 2025 Saksham Academy & Library · Ahilyanagar, Maharashtra
        </p>
      </div>
      <p className="text-xs text-white/30">
        Balikashram Road · +91 70405 54422
      </p>
    </footer>
  )
}
