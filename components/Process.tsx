import React from 'react';
import { Truck } from 'lucide-react';

const Process: React.FC = () => {
  return (
    <section className="bg-white py-12 px-4 sm:px-10 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-12 text-center text-3xl font-bold leading-tight tracking-tight text-primary sm:mb-16 sm:text-4xl">
          Quy Trình Lấy Mẫu An Toàn, Đơn Giản
        </h2>

        <div className="flex flex-col gap-12 sm:gap-16">
          {/* Step 1: Mother */}
          <div className="flex flex-col gap-8 rounded-2xl border border-slate-100 bg-bg-light p-6 shadow-md transition-shadow hover:shadow-lg md:flex-row md:items-center md:gap-12 md:p-8">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCc1n3hj4O9x8dA4IEoe4AJMDYs6OQ6jFi6jZ_EDYAbd_hHviRpSpQMAHQqE1CS58dqp4aSrA8YG4GTyVpZQc7C4UlDphaolWlD1R1e-YJ_tXUHW7D2EcmyJpCFUMkRs17cZ9MLssVAvf-8Km-CSKCsAJzQWPLExrEZ8tgVxS9LCupI1KEmjHSszWzkr_7ZeaO9ej9z5c0UIpyRGJ_vkYEd7DDrPkp6SFXIC05K0nH60u0Cc2ReQ-C3cSiijbL4ZDBqtZzokXTyi4"
              alt="Lấy mẫu từ mẹ"
              className="h-64 w-full flex-shrink-0 rounded-xl object-cover shadow-sm md:w-1/2"
            />
            <div className="flex flex-1 flex-col gap-3 text-center md:gap-4 md:text-left">
              <h3 className="text-2xl font-bold text-text-dark">
                Lấy Mẫu Từ Mẹ: Nhẹ Nhàng & An Toàn
              </h3>
              <p className="text-lg leading-relaxed text-text-gray">
                Chỉ cần 10ml máu tĩnh mạch của thai phụ. Quy trình diễn ra nhanh
                chóng, nhẹ nhàng, an toàn tuyệt đối, tương tự như các xét nghiệm
                máu định kỳ.
              </p>
            </div>
          </div>

          {/* Step 2: Father (Reversed) */}
          <div className="flex flex-col gap-8 rounded-2xl border border-slate-100 bg-bg-light p-6 shadow-md transition-shadow hover:shadow-lg md:flex-row-reverse md:items-center md:gap-12 md:p-8">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwt9jgyVpUpcairuc8pc2C6-kHrefM6spuciG7M_ZbeJt12FiH1b9zmgxKgJKiOSB8XPbPijF_0Ova3yUgfvXKtRHuDrpR4gcssKrPsUDFs67eYT27wjAgPZHqD0UsbreGcRCjvR7fNZ2gm1PhUSg26_wbD57_1MX-j45Ij8D02Y33VZDoLKEmyWtD6F64TmEhuB2LTkplxNly6LdNjqi1dX5bFc0OFf3wM6JzXNbXiIDkJ_D1MJVjc5UCRAvQHS6OmorBX0cyn9A"
              alt="Lấy mẫu từ cha"
              className="h-64 w-full flex-shrink-0 rounded-xl object-cover shadow-sm md:w-1/2"
            />
            <div className="flex flex-1 flex-col gap-3 text-center md:gap-4 md:text-right">
              <h3 className="text-2xl font-bold text-text-dark">
                Lấy Mẫu Từ Cha: Đa Dạng & Tiện Lợi
              </h3>
              <p className="text-lg leading-relaxed text-text-gray">
                Mẫu máu, mẫu tóc (có chân), niêm mạc miệng, móng tay/chân, hoặc
                các mẫu đặc biệt khác đều có thể được sử dụng. Chúng tôi linh
                hoạt để phù hợp với hoàn cảnh của bạn.
              </p>
            </div>
          </div>

          {/* Banner */}
          <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-secondary/20 bg-secondary/10 p-8 text-center shadow-inner sm:flex-row sm:text-left">
            <Truck className="h-12 w-12 text-secondary" />
            <p className="text-xl font-semibold text-secondary">
              Hỗ trợ lấy mẫu tận nơi trên toàn quốc –{' '}
              <span className="font-bold">
                Nhanh chóng, tiện lợi và bảo mật tuyệt đối
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;