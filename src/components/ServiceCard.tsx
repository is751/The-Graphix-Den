import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { AgencyService } from '../data/servicesData';
import { Button } from './Button';
import { useRouter } from '../context/RouterContext';

interface ServiceCardProps {
  service: AgencyService;
  detailed?: boolean;
}

function ServiceVisualFallback({ service }: { service: AgencyService }) {
  return (
    <div className="relative w-full h-full min-h-[220px] bg-gradient-to-br from-[#071426] via-[#0A1B34] to-[#05070B] flex flex-col justify-between p-6 overflow-hidden">
      <div className="font-mono text-xs text-[#00A8FF] tabular-nums">
        {service.index} · {service.category}
      </div>
      <div className="space-y-2">
        <p className="font-display text-xl font-bold text-white leading-snug">
          {service.shortTitle}
        </p>
        <p className="text-xs text-[#AAB4C3]">
          {service.deliverables.slice(0, 3).join(' · ')}
        </p>
      </div>
    </div>
  );
}

export function ServiceCard({ service, detailed = false }: ServiceCardProps) {
  const { navigate } = useRouter();
  const [imgError, setImgError] = useState(false);

  if (!detailed) {
    return (
      <article className="group bg-[#071426]/70 border border-white/10 rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-200 hover:border-[#00A8FF]/50 hover:-translate-y-1">
        <div>
          <a
            href={`/services/${service.id}`}
            onClick={(e) => {
              e.preventDefault();
              navigate(`/services/${service.id}`);
            }}
            className="block relative aspect-[16/10] w-full overflow-hidden bg-[#05070B] border-b border-white/10"
          >
            {service.accentImage && !imgError ? (
              <img
                src={service.accentImage}
                alt={`${service.title} — The Graphix Den`}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
            ) : (
              <ServiceVisualFallback service={service} />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#05070B]/85 via-[#05070B]/20 to-transparent pointer-events-none"
            />
            <span className="absolute bottom-3 left-5 font-mono text-xs text-[#00A8FF] tabular-nums">
              {service.index}. {service.category}
            </span>
          </a>

          <div className="p-6 sm:p-7">
            <h3 className="font-display text-xl font-semibold text-white tracking-tight mb-3">
              <a
                href={`/services/${service.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/services/${service.id}`);
                }}
                className="hover:text-[#00A8FF] transition-colors"
              >
                {service.title}
              </a>
            </h3>
            <p className="text-sm leading-relaxed text-[#AAB4C3] mb-5">
              {service.summary}
            </p>
            <ul className="space-y-2 border-t border-white/10 pt-4">
              {service.deliverables.slice(0, 4).map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-xs sm:text-sm text-white/90">
                  <Check className="w-3.5 h-3.5 text-[#00A8FF] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="px-6 sm:px-7 pb-6">
          <Button
            variant="ghost"
            to={`/services/${service.id}`}
            className="w-full justify-between px-0 hover:bg-transparent text-white hover:text-[#00A8FF]"
          >
            <span>Explore {service.shortTitle}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Button>
        </div>
      </article>
    );
  }

  return (
    <article
      id={service.id}
      className="bg-[#071426]/75 border border-white/10 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
    >
      <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto lg:min-h-[380px] bg-[#05070B] border-b lg:border-b-0 lg:border-r border-white/10 overflow-hidden">
        {service.accentImage && !imgError ? (
          <img
            src={service.accentImage}
            alt={service.title}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <ServiceVisualFallback service={service} />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#05070B]/65 via-transparent to-transparent pointer-events-none"
        />
      </div>

      <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
        <div>
          <p className="font-mono text-xs text-[#00A8FF] mb-3 tabular-nums">
            {service.index}. {service.category}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight mb-4">
            <a
              href={`/services/${service.id}`}
              onClick={(e) => {
                e.preventDefault();
                navigate(`/services/${service.id}`);
              }}
              className="hover:text-[#00A8FF] transition-colors"
            >
              {service.title}
            </a>
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#AAB4C3] mb-6">
            {service.description}
          </p>

          <div className="border-t border-white/10 pt-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Key Deliverables
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-white/90">
                  <Check className="w-4 h-4 text-[#00A8FF] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pt-5 border-t border-white/10">
          <div className="text-xs text-[#AAB4C3]">
            <span className="text-white/60">Ideal for: </span>
            <span>{service.idealFor.join(' · ')}</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button to={`/services/${service.id}`} variant="secondary" size="md">
              <span>Service Details</span>
            </Button>
            <Button to={`/contact?service=${encodeURIComponent(service.title)}`} size="md">
              <span>{service.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
