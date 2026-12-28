import { PROCESS_STEPS } from '../data/studioData';
import { ProcessIcon } from './Icons';

export function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="bg-[#131313] border-t border-[#2a2a2a] shadow-[0_-28px_72px_rgba(0,0,0,0.88)] py-[var(--section)]"
    >
      <div className="wrap">
        <h2
          id="process-heading"
          className="font-display uppercase font-bold text-[clamp(3.16rem,4.7vw,5.65rem)] leading-[1.07] tracking-[-0.043em] -mt-[0.11em] -ml-[0.024em] max-[845px]:text-[2.95rem] max-[720px]:text-[clamp(2.65rem,10.9vw,3.6rem)]"
        >
          How it works<span className="text-[#ff2c21]">.</span>
        </h2>

        <div className="mt-[clamp(2.1rem,3.6vw,4.5rem)] grid grid-cols-3 gap-[6.1%] max-[1070px]:gap-[4%] max-[845px]:gap-[3%] max-[720px]:grid-cols-1 max-[720px]:gap-[2.15rem]">
          {PROCESS_STEPS.map((step) => (
            <article
              key={step.title}
              className="group transition-transform duration-300 ease-out hover:-translate-y-1.5 max-[720px]:grid max-[720px]:grid-cols-[2.2rem_1fr] max-[720px]:gap-x-4"
            >
              <ProcessIcon type={step.icon} />
              <h3 className="font-bold text-[clamp(1.35rem,1.9vw,2.2rem)] leading-[1.2] tracking-[-0.042em] text-[#f7f7f4] transition-colors duration-200 group-hover:text-[#ff2c21] max-[720px]:self-center">
                {step.title}
              </h3>
              <p className="mt-[0.65em] text-[clamp(1rem,1.16vw,1.3rem)] max-[1070px]:text-[1rem] leading-[1.55] tracking-[-0.012em] text-[#bdbdbd] max-w-[54ch] max-[720px]:col-start-2 max-[720px]:mt-[0.32rem]">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
