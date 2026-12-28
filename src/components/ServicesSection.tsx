import { SERVICES } from '../data/studioData';

export function ServicesSection() {
  return (
    <section
      aria-labelledby="services"
      className="bg-[#0e0e0e] border-t border-[#282828] shadow-[0_-28px_72px_rgba(0,0,0,0.88)]"
    >
      <div className="wrap grid grid-cols-[43%_1fr] gap-[3%] py-[var(--section)] max-[845px]:grid-cols-[36%_1fr] max-[845px]:gap-[7%] max-[720px]:grid-cols-1 max-[720px]:gap-[2.15rem]">
      <div>
        <h2
          id="services"
          className="font-display uppercase font-bold text-[clamp(3.16rem,4.7vw,5.65rem)] leading-[1.07] tracking-[-0.043em] -mt-[0.11em] -ml-[0.024em] max-[845px]:text-[2.95rem] max-[720px]:text-[clamp(2.65rem,10.9vw,3.6rem)]"
        >
          What we edit<span className="text-[#ff2c21]">.</span>
        </h2>
      </div>

      <div>
        {SERVICES.map((service, index) => (
          <article
            key={service.title}
            className={`group transition-transform duration-300 ease-out hover:translate-x-2 ${
              index > 0
                ? 'border-t border-[#303030] pt-[1.85rem] mt-[1.85rem] max-[720px]:pt-[1.5rem] max-[720px]:mt-[1.5rem]'
                : ''
            }`}
          >
            <h3 className="font-bold text-[clamp(1.36rem,2vw,2.4rem)] leading-[1.2] tracking-[-0.042em] text-[#f7f7f4] transition-colors duration-200 group-hover:text-[#ff2c21]">
              {service.title}
            </h3>
            <p className="mt-[0.65em] text-[clamp(1rem,1.16vw,1.3rem)] leading-[1.55] tracking-[-0.012em] text-[#bdbdbd] max-w-[54ch]">
              {service.description}
            </p>
          </article>
        ))}
      </div>
      </div>
    </section>
  );
}
