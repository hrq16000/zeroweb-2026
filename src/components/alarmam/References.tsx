import { useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Facebook, Instagram, Play, Star } from "lucide-react";
import evidence from "@/config/portfolio-evidence/alarmam.json";

const { instagram, facebook, google } = evidence;
const date = new Intl.DateTimeFormat("pt-BR", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "America/Sao_Paulo",
});

export function Posts() {
  return (
    <>
      <SocialRail network="Instagram" />
      <SocialRail network="Facebook" />
    </>
  );
}

function SocialRail({ network }: { network: "Instagram" | "Facebook" }) {
  const isFacebook = network === "Facebook";
  const feed = isFacebook ? facebook : instagram;
  const listId = isFacebook ? "facebook-posts" : "posts";
  const titleId = isFacebook ? "facebook-titulo" : "publicacoes";
  const rail = useRef<HTMLOListElement>(null);
  function move(direction: number) {
    const list = rail.current;
    if (!list) return;
    const slides = Array.from(list.children);
    const current = slides.findIndex(
      (slide) => slide.getBoundingClientRect().left >= list.getBoundingClientRect().left - 2,
    );
    const last = list.scrollWidth - list.clientWidth;
    const next = slides[Math.max(0, Math.min(current + direction, slides.length - 1))];
    const position =
      direction === 1 && list.scrollLeft >= last - 2
        ? 0
        : direction === -1 && list.scrollLeft < 2
          ? last
          : next.getBoundingClientRect().left - list.getBoundingClientRect().left + list.scrollLeft;
    list.scrollTo({
      left: position,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  return (
    <section id={network.toLowerCase()} className="wrap posts" aria-labelledby={titleId}>
      <div className="posts-top">
        <div>
          <a
            href={feed.officialProfileUrl}
            className="tag"
            target="_blank"
            rel="noopener noreferrer"
          >
            {isFacebook ? (
              <Facebook size={17} aria-hidden="true" />
            ) : (
              <Instagram size={17} aria-hidden="true" />
            )}
            {isFacebook ? "Facebook · @alarmam24horas" : "Instagram · @alarmam24horas"}{" "}
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <h2 id={titleId}>ALARMAM no {network}</h2>
        </div>
        <div className="rail-controls">
          <button
            type="button"
            aria-label={isFacebook ? "Anterior no Facebook" : "Publicação anterior"}
            aria-controls={listId}
            onClick={() => move(-1)}
          >
            <ArrowLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={isFacebook ? "Próxima no Facebook" : "Próxima publicação"}
            aria-controls={listId}
            onClick={() => move(1)}
          >
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
      <ol
        id={listId}
        ref={rail}
        aria-label={`Publicações da ALARMAM no ${network} em ordem de data`}
      >
        {feed.posts.map((post) => (
          <li key={post.permalink} className={post.mediaType === "REEL" ? "reel" : undefined}>
            <a href={post.permalink} target="_blank" rel="noopener noreferrer">
              <div className="shot">
                <img
                  loading="lazy"
                  decoding="async"
                  width={post.width}
                  height={post.height}
                  src={post.mediaUrl}
                  alt={`Publicação da ALARMAM no ${network}: ${post.captionSummary}`}
                />
              </div>
              <div className="shot-caption">
                <span>
                  <time dateTime={post.publishedAt}>
                    {date.format(
                      new Date(
                        isFacebook ? post.publishedAt + "T12:00:00-03:00" : post.publishedAt,
                      ),
                    )}
                  </time>
                  {post.mediaType === "REEL" && (
                    <span className="video-label">
                      <Play fill="currentColor" size={13} aria-hidden="true" /> Reel
                    </span>
                  )}
                </span>
                <strong>
                  {post.captionSummary} <ArrowUpRight size={17} aria-hidden="true" />
                </strong>
              </div>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Reviews() {
  return (
    <section className="reviews" aria-labelledby="avaliacoes">
      <div className="wrap">
        <div className="reviews-top">
          <div>
            <div className="tag">Google Maps · {google.name}</div>
            <h2 id="avaliacoes">Avaliações no Google</h2>
          </div>
          <div className="rating">
            <strong>{google.rating.toLocaleString("pt-BR")}</strong>
            <span
              className="rating-stars"
              role="img"
              aria-label={`Nota ${google.rating.toLocaleString("pt-BR")} de 5`}
            >
              <span className="rating-stars-base" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} size={22} />
                ))}
              </span>
              <span
                className="rating-stars-fill"
                style={{ width: `${(google.rating / 5) * 100}%` }}
                aria-hidden="true"
              >
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} size={22} fill="currentColor" />
                ))}
              </span>
            </span>
            <span>de 5 em {google.reviewCount} avaliações</span>
          </div>
        </div>
        <div className="quotes">
          {google.reviews.map((review) => (
            <blockquote key={review.author}>
              <p>“{review.text}”</p>
              <cite>
                {review.author} <span>· {review.rating}/5</span>
              </cite>
            </blockquote>
          ))}
        </div>
        <div className="reviews-bottom">
          <small>
            Trechos selecionados em {google.lastVerifiedAt.split("-").reverse().join("/")}.
          </small>
          <a href={google.mapsUrl} target="_blank" rel="noopener noreferrer">
            Ler todas as avaliações no Google Maps <ArrowUpRight size={19} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
