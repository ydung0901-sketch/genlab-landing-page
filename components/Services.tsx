import React from 'react';
import { Activity, Dna, Users } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <section className="bg-bg-light py-12 px-4 sm:px-10 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-10 text-center text-3xl font-bold leading-tight tracking-tight text-primary sm:mb-12 sm:text-4xl">
          Các Dịch Vụ Khác Từ GenLab
        </h2>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <ServiceCard
            icon={<Activity className="h-10 w-10 text-primary" />}
            title="Sàng Lọc Trước Sinh NIPT"
            description="Phát hiện sớm nguy cơ dị tật thai nhi, cho mẹ sự an tâm trọn vẹn."
          />
          <ServiceCard
            icon={<Dna className="h-10 w-10 text-primary" />}
            title="Giải Mã Gen Tài Năng"
            description="Khám phá tiềm năng vượt trội của con, định hướng phát triển tối ưu."
          />
          <ServiceCard
            icon={<Users className="h-10 w-10 text-primary" />}
            title="Xét Nghiệm ADN Huyết Thống"
            description="Xác định mối quan hệ huyết thống chính xác, mang lại sự rõ ràng cho gia đình."
          />
        </div>
      </div>
    </section>
  );
};

const ServiceCard = ({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) => (
  <div className="flex flex-col items-center gap-4 rounded-xl border border-slate-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
    <div className="rounded-full bg-primary/10 p-4">{icon}</div>
    <h3 className="text-center text-xl font-bold text-text-dark">{title}</h3>
    <p className="text-center text-sm text-text-gray">{description}</p>
  </div>
);

export default Services;