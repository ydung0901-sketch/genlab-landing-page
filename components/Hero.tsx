import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative w-full overflow-hidden">
      <div
        className="relative flex min-h-[550px] items-center justify-center bg-cover bg-center bg-no-repeat px-4 py-20 sm:px-8"
        style={{
          backgroundImage: `linear-gradient(to top, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.1) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDiAoOpd0kh6ZnTL4UHoxF5llRsVjetrhso_FKilSMLw5qaoiAmYh3h7JVXt9q5af0iWUHgZVnpCZQxe-4ecjpCTbEu4JYU0SSo7BWjh-AbnaxRCTtiS_4Wa4B9VI5LkklgmGBAMR2CxoDv2dsgPkXx6T924qSYvzrg2RoTVbeumpxZsqvdgcwBY1WPY8SKrX3XShHyL8d7BnVKBjSdbjiDj-qHNlLWAwjQtAMrTfTZIgjAXfAatG8XDv9pMkFwujlpBIaOnIP1nF8")`,
        }}
      >
        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white drop-shadow-lg sm:text-5xl lg:text-6xl">
            Hành Trình An Tâm - <br className="hidden sm:block" />
            Chào Đón Con Yêu Từ Tuần Thai Thứ 7
          </h1>
          <p className="max-w-2xl text-lg font-medium leading-relaxed text-white drop-shadow-md sm:text-xl">
            NIPT không xâm lấn, an toàn tuyệt đối cho mẹ và bé, mang đến sự rõ
            ràng và bình yên trong giai đoạn mong chờ.
          </p>
          
          <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row">
            <button className="flex h-12 min-w-[180px] cursor-pointer items-center justify-center rounded-full bg-primary px-8 text-base font-bold text-white shadow-lg transition-all hover:bg-primary-dark hover:scale-105 hover:shadow-xl">
              Tìm Hiểu Thêm
            </button>
            <div className="flex items-center rounded-full bg-white/20 px-6 py-3 text-white backdrop-blur-md">
              <span className="mr-2 text-sm font-normal opacity-90">
                Ưu đãi chỉ từ
              </span>
              <span className="text-xl font-bold">15.990.000đ</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;