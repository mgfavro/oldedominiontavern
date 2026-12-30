import Reveal from "@/components/Reveal";
import type { FaqItem } from "@/lib/faq";

export default function FaqSection({
  items,
  heading = "Questions guests ask",
}: {
  items: FaqItem[];
  heading?: string;
}) {
  return (
    <section className="border-t border-line bg-char">
      <div className="mx-auto max-w-[820px] px-6 py-20 md:px-8 md:py-24">
        <Reveal>
          <div className="text-center">
            <div className="rule mb-8">
              <span />
            </div>
            <span className="label">FAQ</span>
            <h2 className="mt-4 font-display text-[clamp(26px,4vw,40px)] font-light leading-tight text-parchment">
              {heading}
            </h2>
          </div>
        </Reveal>

        <dl className="mt-12 space-y-0">
          {items.map((item, i) => (
            <Reveal key={item.question} delay={i * 40}>
              <div className="border-b border-line py-6">
                <dt>
                  <h3 className="font-display text-[20px] font-light leading-snug text-parchment md:text-[22px]">
                    {item.question}
                  </h3>
                </dt>
                <dd className="mt-3 font-sans text-[16px] font-light leading-relaxed text-parchdim">
                  {item.answer}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
