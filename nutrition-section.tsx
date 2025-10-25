export default function NutritionSection() {
  const tips = [
    {
      title: "Chọn Thức Ăn Chất Lượng",
      content:
        "Mèo là động vật ăn thịt, nên cần thức ăn giàu protein. Chọn thức ăn có chứng chỉ từ các thương hiệu uy tín.",
    },
    {
      title: "Lượng Thức Ăn Phù Hợp",
      content:
        "Lượng thức ăn phụ thuộc vào tuổi, cân nặng và mức độ hoạt động. Tham khảo hướng dẫn trên bao bì hoặc hỏi bác sĩ thú y.",
    },
    {
      title: "Nước Sạch Mỗi Ngày",
      content:
        "Đảm bảo mèo luôn có nước sạch. Một số mèo thích nước chảy, nên bạn có thể dùng vòi nước hoặc máy lọc nước.",
    },
    {
      title: "Tránh Thực Phẩm Độc Hại",
      content: "Không cho mèo ăn: sô cô la, hành, tỏi, nho, quả mọng, cà phê, và các thực phẩm chứa xylitol.",
    },
  ]

  return (
    <section id="nutrition" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 to-accent/5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Dinh Dưỡng Cho Mèo</h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Hiểu rõ về nhu cầu dinh dưỡng để mèo của bạn luôn khỏe mạnh
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {tips.map((tip, index) => (
            <div
              key={index}
              className="p-8 bg-white rounded-xl border border-primary/10 hover:border-primary/30 transition-all"
            >
              <h3 className="text-xl font-bold text-primary mb-3">{tip.title}</h3>
              <p className="text-foreground/70 leading-relaxed">{tip.content}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
