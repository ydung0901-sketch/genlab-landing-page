import React, { useState } from 'react';

type Tab = 'video' | 'equipment' | 'team';

const WhyChooseUs: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('video');

  return (
    <section className="bg-gradient-to-t from-bg-light to-white py-12 px-4 sm:px-10 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-10 text-center text-3xl font-bold leading-tight tracking-tight text-primary sm:mb-12 sm:text-4xl">
          Vì Sao Gia Đình Nên Lựa Chọn Genlab
        </h2>

        {/* Tab Headers */}
        <div className="mb-8 flex flex-wrap justify-center border-b border-slate-200">
          {[
            { id: 'video', label: 'Video Giới Thiệu' },
            { id: 'equipment', label: 'Công Nghệ & Thiết Bị' },
            { id: 'team', label: 'Đội Ngũ Chuyên Gia' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as Tab)}
              className={`px-6 py-4 text-base font-medium transition-colors duration-200 sm:text-lg border-b-2 ${
                activeTab === tab.id
                  ? 'border-primary text-primary font-bold'
                  : 'border-transparent text-text-gray hover:text-primary'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="pt-4">
          {activeTab === 'video' && (
            <div className="animate-fade-in">
              <div className="mx-auto aspect-video w-full max-w-4xl overflow-hidden rounded-xl bg-slate-200 shadow-xl">
                <iframe
                  title="Genlab Video"
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                  className="h-full w-full"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <p className="mx-auto mt-6 max-w-3xl text-center text-lg text-text-gray">
                Khám phá hành trình chăm sóc và hỗ trợ tận tình mà Genlab mang
                đến cho mỗi gia đình, giúp bạn an tâm vượt qua mọi lo lắng.
              </p>
            </div>
          )}

          {activeTab === 'equipment' && (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 animate-fade-in">
              <Card
                img="https://lh3.googleusercontent.com/aida-public/AB6AXuArhYjK3m9WmXqXp2LyMg2zvLXPGTU47ltf2qoUXjdlAPDC95DifajtH35NiWtc_sSN4USAten1kFqzJuRWRS-loROu_RdTyFXTWccTQih8APOE5498ZO17jMzsi25EH5JcTEV9hx134Y4ATGYRvuNFncyqOpIkmbXxChwPTj6zsNN9vPMKaF9fCxJJX7v8YYYFqQ6S7j_iN9cnYsNt2cTqvQwQmBOIYwBuYSC2iw0UOhC_D61quCwljoz3e4_KmH1CQcDOkoK_xN8"
                title="Hệ thống giải trình tự gen hiện đại"
                subtitle="Đảm bảo độ chính xác và tốc độ phân tích vượt trội."
              />
              <Card
                img="https://lh3.googleusercontent.com/aida-public/AB6AXuCbBJPTf-DZ60DXwalXk-BnzO9puQYuZqxjQddSckB_WYTM0aJsHkT2CF1PIf_JFfRsfZvh6LrXqAEtjyVyD-AsOQxPY6oL5cpMEbNng4Md2VoGE7DPMhWMsicLBBiaqWLoT_2Xs_HT5VR_xTCyfpm-JJ5WoqYE_dOzlbczhPKzndCwp6YmwVk-vATjczE6fe1F0qBaC-QkUGpXGD5PtxIabI9Jm-1ewCeTpiRveQ2fT8AXDpnyOixMFveIagI13yjqPggI3w-0ZOk"
                title="Robot tách chiết ADN tự động"
                subtitle="Giảm thiểu sai sót, tăng cường hiệu quả xử lý mẫu."
              />
              <Card
                img="https://lh3.googleusercontent.com/aida-public/AB6AXuBaUEk7yR3afdWgVzcyfmmDliEFAjLs2QXbH4mqnDye2P2tfkGY9BinpYMuDek1hbUNM8uxG_0gmQJ1Jxz-LjuFuPMVikuGB8HXhD68h3YbCQCDuEP89BVT5imJy5aJZDFmsJNYA2BHfIpjnD38zWLStMQfWBJMkEEhZWvFc0CLAuZqA7wTQr5XhrEiIWPIh_OSof142urvzFCXYTeT_Cwaz-yKhHMUpwtcSFWKs5KAzSJbbvfJnFydOUlwYMh2do9zWrehA0MSYGw"
                title="Hệ thống phân tích di truyền tiên tiến"
                subtitle="Cung cấp kết quả phân tích chuyên sâu và đáng tin cậy."
              />
            </div>
          )}

          {activeTab === 'team' && (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 animate-fade-in">
              <TeamCard
                img="https://lh3.googleusercontent.com/aida-public/AB6AXuDCXab55oNeE60emB3YRw3xL1vGiFARVxIAp26BjxA6qyydN_kj1ch34NckfaWoW-sGaM69Eqp31An6OkLmpVQBO-JmSLwNZvXosLnyOHEEBFOAi-h6jqQhU0yVRfBSAaGrymN6CGkIrGcHmdZ4UwJdndo0a5ChE1xR9myVrarBtAXvBXcffI3a2Z_4xf06_nt5y0c7pV27JoeOYOG7An2LhQkIi5zDA6ThsmsPCwYuIyNRmWhtrAF0XJx-pQ9qEY7XAod6_dz1hd0"
                name="Dr. Maria Rodriguez"
                role="Chuyên gia Di truyền học"
                desc="Với 15+ năm kinh nghiệm, Dr. Rodriguez luôn cam kết mang lại sự an tâm tuyệt đối."
              />
              <TeamCard
                img="https://lh3.googleusercontent.com/aida-public/AB6AXuCbuym8rVUZOIvvhLY7EoGJfA4kg-2SkRXtTzDnxjx8SdUrsAaJnlVlrLO_GBtWW5VtPQF9-YLXkVMVon_0M5oMBiuEnYYvBSHyk39_pRIDgeLCtO71WxSJkYrT2O9P8qjgQrmAHtH2ynaNaOl-aP-lY2u6DO3EOZhidyg8OdIx2yk7rH6u7fazCYpwyI3QzPmzApUdi3DXdx7YPYe4tON0HMGw_0XR8fQtoD3x0_XZIDochfcD7rNuPyGfCuJGxZ65XPgqhoVg_2U"
                name="Dr. John Chen"
                role="Bác sĩ Sản phụ khoa"
                desc="20 năm kinh nghiệm trong tư vấn và chăm sóc sức khỏe thai sản, luôn thấu hiểu và sẻ chia."
              />
              <TeamCard
                img="https://lh3.googleusercontent.com/aida-public/AB6AXuB4uCMH8ODqGFUWDjJmHOuNF6HaiKRTwBKURNFimJ1atfQB79M6Al8qEqMAF52Qw0dQ1nqHJQKRhVtjPmgmfDOfrLSo7VjKdRLwU2MSrkeh1C9jPbjKWG-jta3AxURvaWNaIo6yBKhDjRx6zGeYu33ThP6qUAnPzPuDRDeFZEOJjpGteqsO6uURbvpnbQ0Fs_jHUveno8ZUQWmXLuDXZ3dKWN9NPbTKiPVJ_a_sDa83AlkMre1TSdQloZTHczZfp_x-ftDrn849UWI"
                name="Dr. David Lee"
                role="Trưởng phòng Xét nghiệm"
                desc="Đảm bảo mỗi kết quả đều chính xác, đáng tin cậy, mang đến sự minh bạch cho khách hàng."
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

// Helper Components
const Card = ({ img, title, subtitle }: { img: string; title: string; subtitle: string }) => (
  <div className="flex flex-col items-center gap-4 rounded-xl border border-slate-100 bg-white p-5 text-center shadow-sm transition-transform hover:scale-[1.02]">
    <img src={img} alt={title} className="h-52 w-full rounded-lg object-cover shadow-sm" />
    <div>
      <h4 className="mt-2 text-lg font-bold text-text-dark">{title}</h4>
      <p className="text-sm text-text-gray">{subtitle}</p>
    </div>
  </div>
);

const TeamCard = ({ img, name, role, desc }: { img: string; name: string; role: string; desc: string }) => (
  <div className="flex flex-col items-center gap-4 rounded-xl border border-slate-100 bg-white p-6 text-center shadow-sm transition-transform hover:scale-[1.02]">
    <img
      src={img}
      alt={name}
      className="h-40 w-40 rounded-full border-4 border-primary/20 object-cover shadow-md"
    />
    <div className="flex flex-col gap-1">
      <h4 className="text-xl font-bold text-text-dark">{name}</h4>
      <p className="text-base font-medium text-primary">{role}</p>
      <p className="mt-2 text-sm leading-relaxed text-text-gray">{desc}</p>
    </div>
  </div>
);

export default WhyChooseUs;