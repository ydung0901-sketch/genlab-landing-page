import React from 'react';

const ContactForm: React.FC = () => {
  return (
    <section className="bg-primary/5 py-12 px-4 sm:px-10 sm:py-16">
      <div className="mx-auto max-w-xl rounded-2xl border border-primary/10 bg-white p-8 shadow-xl sm:p-12">
        <h2 className="text-center text-3xl font-bold leading-tight text-primary sm:text-4xl">
          Đăng Ký Tư Vấn Miễn Phí
        </h2>
        <p className="mt-4 text-center text-lg leading-relaxed text-text-gray">
          Hãy chia sẻ thông tin, chuyên gia Genlab sẽ liên hệ để lắng nghe, tư
          vấn tận tình và giải đáp mọi thắc mắc của bạn, đồng hành cùng bạn trên
          hành trình hạnh phúc.
        </p>

        <form className="mt-8 space-y-5" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label
              htmlFor="name"
              className="mb-1 block text-sm font-medium text-text-dark"
            >
              Họ và tên của bạn
            </label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Ví dụ: Nguyễn Văn A"
              className="mt-1 block w-full rounded-lg border-slate-300 bg-white p-3 text-text-dark shadow-sm ring-1 ring-slate-200 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>

          <div>
            <label
              htmlFor="phone"
              className="mb-1 block text-sm font-medium text-text-dark"
            >
              Số điện thoại liên hệ
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="Ví dụ: 09xxxxxxxx"
              className="mt-1 block w-full rounded-lg border-slate-300 bg-white p-3 text-text-dark shadow-sm ring-1 ring-slate-200 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-1 block text-sm font-medium text-text-dark"
            >
              Địa chỉ Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Ví dụ: email@example.com"
              className="mt-1 block w-full rounded-lg border-slate-300 bg-white p-3 text-text-dark shadow-sm ring-1 ring-slate-200 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="mb-1 block text-sm font-medium text-text-dark"
            >
              Bạn muốn chia sẻ điều gì?
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder="Ví dụ: Tôi cần tư vấn thêm về gói xét nghiệm phù hợp cho thai kỳ của mình..."
              className="mt-1 block w-full rounded-lg border-slate-300 bg-white p-3 text-text-dark shadow-sm ring-1 ring-slate-200 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>

          <button
            type="submit"
            className="flex h-12 w-full cursor-pointer items-center justify-center overflow-hidden rounded-full bg-primary px-5 text-base font-bold tracking-wide text-white shadow-lg transition-colors hover:bg-primary-dark"
          >
            Gửi Yêu Cầu Tư Vấn
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;