export default function Footer() {
  return (
    <footer id="contact" className="bg-foreground text-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-lg">🐱</span>
              </div>
              <span className="font-bold text-lg">Chăm Sóc Mèo</span>
            </div>
            <p className="text-white/70 text-sm">Hướng dẫn chăm sóc mèo toàn diện cho người mới bắt đầu.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Liên Kết Nhanh</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <a href="#care" className="hover:text-white transition-colors">
                  Chăm Sóc
                </a>
              </li>
              <li>
                <a href="#nutrition" className="hover:text-white transition-colors">
                  Dinh Dưỡng
                </a>
              </li>
              <li>
                <a href="#health" className="hover:text-white transition-colors">
                  Sức Khỏe
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-bold mb-4">Tài Nguyên</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Liên Hệ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Liên Hệ</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>Email: info@chamsocome.vn</li>
              <li>Điện thoại: 1900 xxxx</li>
              <li>Địa chỉ: Hà Nội, Việt Nam</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-sm text-white/60">
          <p>&copy; 2025 Chăm Sóc Mèo. Tất cả quyền được bảo lưu.</p>
        </div>
      </div>
    </footer>
  )
}
