import React from 'react';
import { Heart, Calendar, ShieldCheck, Zap } from 'lucide-react';

const Features: React.FC = () => {
  return (
    <section className="bg-gradient-to-b from-bg-light to-white py-12 px-4 sm:px-10 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-12 text-center text-3xl font-bold leading-tight tracking-tight text-primary sm:mb-16 sm:text-4xl">
          Công Nghệ Vượt Trội Cho Gia Đình Bạn
        </h2>

        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-center lg:gap-16">
          {/* Left Column Features */}
          <div className="flex flex-1 flex-col gap-8">
            <FeatureCard
              icon={<Heart className="h-8 w-8 text-primary" />}
              title="An Toàn Tuyệt Đối"
              description="Công nghệ không xâm lấn, đảm bảo an toàn tối đa cho cả mẹ và bé, không rủi ro."
            />
            <FeatureCard
              icon={<Calendar className="h-8 w-8 text-primary" />}
              title="Phát Hiện Sớm, An Lành"
              description="Có thể thực hiện từ tuần thai thứ 7, giúp bạn an tâm và đưa ra quyết định sớm."
            />
          </div>

          {/* Center Image */}
          <div className="max-w-md flex-1 lg:max-w-none">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuArhYjK3m9WmXqXp2LyMg2zvLXPGTU47ltf2qoUXjdlAPDC95DifajtH35NiWtc_sSN4USAten1kFqzJuRWRS-loROu_RdTyFXTWccTQih8APOE5498ZO17jMzsi25EH5JcTEV9hx134Y4ATGYRvuNFncyqOpIkmbXxChwPTj6zsNN9vPMKaF9fCxJJX7v8YYYFqQ6S7j_iN9cnYsNt2cTqvQwQmBOIYwBuYSC2iw0UOhC_D61quCwljoz3e4_KmH1CQcDOkoK_xN8"
              alt="Medical Device"
              className="h-auto w-full rounded-2xl border border-slate-100 object-cover shadow-2xl transition-transform duration-500 hover:scale-[1.02]"
            />
          </div>

          {/* Right Column Features */}
          <div className="flex flex-1 flex-col gap-8">
            <FeatureCard
              icon={<ShieldCheck className="h-8 w-8 text-primary" />}
              title="Độ Chính Xác Vượt Trội"
              description="Đạt độ chính xác lên đến 99.9%, mang lại kết quả đáng tin cậy nhất cho gia đình."
            />
            <FeatureCard
              icon={<Zap className="h-8 w-8 text-primary" />}
              title="Kết Quả Nhanh Chóng"
              description="Thời gian trả kết quả tối ưu, giảm thiểu lo âu và cho bạn sự an tâm sớm nhất."
            />
          </div>
        </div>
      </div>
    </section>
  );
};

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => (
  <div className="flex flex-col items-start gap-5 rounded-xl border border-slate-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg sm:flex-row sm:items-center">
    <div className="flex-shrink-0 rounded-full bg-primary/10 p-4">
      {icon}
    </div>
    <div className="flex flex-col gap-1">
      <h3 className="text-xl font-bold text-text-dark">{title}</h3>
      <p className="text-base text-text-gray">{description}</p>
    </div>
  </div>
);

export default Features;