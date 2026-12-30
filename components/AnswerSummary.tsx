export default function AnswerSummary({ children }: { children: string }) {
  return (
    <section className="border-b border-line bg-char">
      <div className="mx-auto max-w-[820px] px-6 py-10 text-center md:px-8 md:py-12">
        <p className="font-sans text-[16px] font-light leading-relaxed text-parchdim md:text-[17px]">
          {children}
        </p>
      </div>
    </section>
  );
}
