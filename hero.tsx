export default function Hero() {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground leading-tight">
              Hướng Dẫn Chăm Sóc Mèo Toàn Diện
            </h1>
            <p className="text-lg text-foreground/70 leading-relaxed">
              Bạn là người mới bắt đầu nuôi mèo? Đừng lo lắng! Chúng tôi sẽ hướng dẫn bạn mọi thứ cần biết để chăm sóc
              bé mèo của mình một cách tốt nhất.
            </p>
            <div className="flex gap-4 pt-4">
              <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors">
                Bắt Đầu Ngay
              </button>
              <button className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-colors">
                Tìm Hiểu Thêm
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative h-96 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl overflow-hidden flex items-center justify-center">
            <img src="/cute-cat-sitting.png" alt="Mèo dễ thương" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}
