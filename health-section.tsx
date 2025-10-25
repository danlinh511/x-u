export default function HealthSection() {
  const healthTips = [
    {
      title: "Tiêm Chủng Định Kỳ",
      description:
        "Mèo cần được tiêm chủng để phòng ngừa các bệnh nguy hiểm. Tham khảo bác sĩ thú y về lịch tiêm chủng.",
    },
    {
      title: "Khám Sức Khỏe Thường Xuyên",
      description: "Đưa mèo đi khám sức khỏe ít nhất một lần mỗi năm, hoặc thường xuyên hơn nếu mèo già.",
    },
    {
      title: "Chăm Sóc Răng Miệng",
      description:
        "Vệ sinh răng miệng là rất quan trọng. Hãy đánh răng cho mèo hoặc sử dụng các sản phẩm chăm sóc răng.",
    },
    {
      title: "Kiểm Soát Ký Sinh Trùng",
      description: "Sử dụng các sản phẩm phòng ngừa ký sinh trùng theo hướng dẫn của bác sĩ thú y.",
    },
    {
      title: "Quan Sát Dấu Hiệu Bất Thường",
      description: "Chú ý đến những thay đổi trong hành vi, ăn uống, hoặc vệ sinh. Liên hệ bác sĩ nếu có bất thường.",
    },
    {
      title: "Tránh Căng Thẳng",
      description: "Mèo nhạy cảm với căng thẳng. Tạo một môi trường yên tĩnh và an toàn cho mèo.",
    },
  ]

  return (
    <section id="health" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Sức Khỏe & Phòng Ngừa Bệnh</h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Những biện pháp quan trọng để giữ cho mèo của bạn luôn khỏe mạnh
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {healthTips.map((tip, index) => (
            <div
              key={index}
              className="p-6 bg-gradient-to-br from-accent/20 to-accent/5 rounded-xl border border-accent/20 hover:border-accent/40 transition-all"
            >
              <h3 className="text-lg font-bold text-foreground mb-3">{tip.title}</h3>
              <p className="text-foreground/70 leading-relaxed text-sm">{tip.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
