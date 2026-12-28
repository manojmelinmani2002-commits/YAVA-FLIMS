import { FAQS } from '../data/studioData';

export function FaqSection() {
  return (
    <section
      aria-labelledby="faq"
      className="bg-[#090909] border-t border-[#282828] shadow-[0_-28px_72px_rgba(0,0,0,0.9)]"
    >
      <div className="wrap grid grid-cols-[43%_1fr] gap-[3%] py-[var(--section)] max-[845px]:grid-cols-[36%_1fr] max-[845px]:gap-[7%] max-[720px]:grid-cols-1 max-[720px]:gap-[2.15rem]">
      <div>
        <h2
          id="faq"
          className="font-display uppercase font-bold text-[clamp(3.16rem,4.7vw,5.65rem)] leading-[1.07] tracking-[-0.043em] -mt-[0.11em] -ml-[0.024em] max-[845px]:text-[2.95rem] max-[720px]:text-[clamp(2.65rem,10.9vw,3.6rem)]"
        >
          FAQ<span className="text-[#ff2c21]">.</span>
        </h2>
      </div>

      <div>
        {FAQS.map((item) => (
          <details key={item.question} className="faq-item border-b border-[#303030]">
            <summary className="font-bold text-[clamp(1.15rem,1.53vw,1.8rem)] leading-[1.2] tracking-[-0.042em] text-[#f7f7f4]">
              {item.question}
            </summary>
            <p className="mb-[1.45rem] mr-[1.7em] text-[clamp(1rem,1.16vw,1.3rem)] leading-[1.55] tracking-[-0.012em] text-[#bdbdbd] max-w-[54ch]">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
      </div>
    </section>
  );
}
