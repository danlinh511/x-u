export default function CareGuides() {
  const guides = [
    {
      icon: "🏠",
      title: "Chuẩn Bị Nhà Cửa",
      description: "Tạo một môi trường an toàn và thoải mái cho mèo của bạn với những vật dụng cần thiết.",
    },
    {
      icon: "🍽️",
      title: "Dinh Dưỡng Cân Bằng",
      description: "Hiểu về nhu cầu dinh dưỡng của mèo và cách chọn thức ăn phù hợp.",
    },
    {
      icon: "🧼",
      title: "Vệ Sinh & Tắm Rửa",
      description: "Hướng dẫn cách tắm rửa và chăm sóc lông mèo đúng cách.",
    },
    {
      icon: "🎮",
      title: "Vui Chơi & Tập Luyện",
      description: "Giữ cho mèo của bạn hoạt động và vui vẻ với các trò chơi phù hợp.",
    },
    {
      icon: "💊",
      title: "Chăm Sóc Sức Khỏe",
      description: "Kiến thức về tiêm chủng, khám sức khỏe định kỳ và phòng ngừa bệnh tật.",
    },
    {
      icon: "❤️",
      title: "Tình Cảm & Gắn Kết",
      description: "Xây dựng mối quan hệ tốt đẹp và tin tưởng với mèo của bạn.",
    },
  ]

  return (
    <section id="care" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Hướng Dẫn Chăm Sóc Cơ Bản</h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Tất cả những gì bạn cần biết để trở thành một chủ nhân mèo tuyệt vời
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {guides.map((guide, index) => (
            <div
              key={index}
              className="p-8 rounded-xl bg-gradient-to-br from-secondary/30 to-secondary/10 border border-primary/10 hover:border-primary/30 transition-all hover:shadow-lg"
            >
              <div className="text-5xl mb-4">{guide.icon}</div>
              <h3 className="text-xl font-bold text-foreground mb-3">{guide.title}</h3>
              <p className="text-foreground/70 leading-relaxed">{guide.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
