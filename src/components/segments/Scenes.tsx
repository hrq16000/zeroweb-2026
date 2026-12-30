import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, MoveHorizontal } from "lucide-react";
import { number, type Experience } from "./catalog";

type Controls = { animate: boolean; guided: boolean; onAction: () => void };
type Choice = { value: number; set: (index: number) => void };

function useChoices({ animate, guided, onAction }: Controls): Choice {
  const [value, select] = useState(0);
  useEffect(() => {
    if (!animate || !guided) return;
    const second = setTimeout(() => select(1), 1700);
    const third = setTimeout(() => select(2), 3450);
    return () => {
      clearTimeout(second);
      clearTimeout(third);
    };
  }, [animate, guided]);
  return {
    value,
    set(index) {
      onAction();
      select((index + 3) % 3);
    },
  };
}

function Options({
  labels,
  name,
  choice,
  children,
  className,
}: {
  labels: readonly string[];
  name: string;
  choice: Choice;
  children?: (index: number) => ReactNode;
  className: string;
}) {
  return (
    <div role="group" aria-label={name} className={className}>
      {labels.map((text, i) => (
        <button
          key={text}
          type="button"
          aria-pressed={i === choice.value}
          onClick={() => choice.set(i)}
        >
          {children?.(i)}
          <span>{text}</span>
        </button>
      ))}
    </div>
  );
}

function Label({ index, children }: { index: number; children: ReactNode }) {
  return (
    <div className="eyebrow">
      <b />
      {number(index)} &nbsp; / &nbsp; Sites para {children}
    </div>
  );
}

function Wheel({ animate, guided, onAction }: Controls) {
  const [amount, setAmount] = useState(0);
  const [drag, setDrag] = useState(false);
  const [manual, setManual] = useState(false);
  useEffect(() => {
    if (!animate || manual) return;
    const open = setTimeout(() => setAmount(100), 520);
    const close = guided ? setTimeout(() => setAmount(0), 3760) : undefined;
    return () => {
      clearTimeout(open);
      clearTimeout(close);
    };
  }, [animate, guided, manual]);
  function change(next: number, dragging = false) {
    onAction();
    setManual(true);
    setDrag(dragging);
    setAmount(next);
  }
  return (
    <>
      <div className="lead enter">
        <Label index={0}>oficinas</Label>
        <div className="sceneTitle">
          O que tem <br />
          por trás <br />
          <strong>da roda?</strong>
        </div>
        <p>Separe as peças para ver onde o freio entra em ação.</p>
        <div className="desk">
          <button
            type="button"
            className="cta unpack"
            onClick={() => change(amount > 48 ? 0 : 100)}
          >
            {amount > 48 ? "Montar roda" : "Separar peças"} <MoveHorizontal />
          </button>
        </div>
      </div>
      <div
        className="machine"
        data-closed={amount === 0}
        data-drag={drag}
        style={{ "--split": amount / 100 } as CSSProperties}
      >
        <div className="ring" />
        <div className="axis" />
        <img src="/images/segmentos/rotor.webp" className="rotor" alt="Disco e pinça de freio" />
        <img src="/images/segmentos/tire.webp" className="tire" alt="Pneu" />
        <img src="/images/segmentos/wheel.webp" className="wheel" alt="Aro metálico" />
        <img src="/images/segmentos/assembly.webp" className="assembly" alt="Roda montada" />
        <div className="pLabels">
          <span>Freio</span>
          <span>Pneu</span>
          <span>Aro</span>
        </div>
      </div>
      <div className="slideControl">
        <span>Montada</span>
        <input
          type="range"
          min="0"
          max="100"
          value={amount}
          aria-label="Separação dos componentes"
          onChange={(e) => change(Number(e.target.value), true)}
        />
        <span>Separada</span>
      </div>
    </>
  );
}

function Rooms(props: Controls) {
  const choice = useChoices(props);
  const labels = ["Sala", "Cozinha", "Escritório"];
  return (
    <>
      <div className="lead enter">
        <Label index={1}>imobiliárias</Label>
        <div className="sceneTitle">
          Entre.
          <br />
          <em>
            Fique à <br />
            vontade.
          </em>
        </div>
        <p>Escolha um ambiente na planta para conhecer cada espaço.</p>
      </div>
      <div className="vista">
        <div className="roomImgs">
          {[
            "rj-servicos-drywall/acabamento-sala.webp",
            "jkl-decor/google-cozinha-verde.jpg",
            "jkl-decor/google-home-office.jpg",
          ].map((path, i) => (
            <img
              key={path}
              src={"/images/" + path}
              alt={labels[i]}
              aria-hidden={choice.value !== i}
            />
          ))}
        </div>
        <div className="stamp">Visita ilustrativa</div>
        <div className="roomName" aria-live="polite">
          <small>{number(choice.value)} / 03</small>
          {labels[choice.value]}
        </div>
        <button
          type="button"
          className="next circle"
          aria-label="Próximo ambiente"
          onClick={() => choice.set(choice.value + 1)}
        >
          <ArrowRight />
        </button>
      </div>
      <Options choice={choice} labels={labels} name="Planta ilustrativa" className="plan">
        {() => <i />}
      </Options>
    </>
  );
}

const photos = [
  ["angel-mix-brecho/capa-card.jpg", "Tons naturais", "Arara com vestidos"],
  ["bem-me-cotton/jeans.webp", "Jeans", "Jeans em cabides"],
  ["reuse-house-brecho/capa-card.jpg", "Na loja", "Interior da loja de roupas"],
];

function Collection(props: Controls) {
  const { value, set } = useChoices(props);
  const start = useRef<number | null>(null);
  const [drag, setDrag] = useState(0);
  return (
    <>
      <Label index={2}>lojas</Label>
      <div className="typebg" aria-hidden="true">
        COLEÇÃO
      </div>
      <div
        className="deck"
        data-drag={drag !== 0}
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0) return;
          props.onAction();
          start.current = e.clientX;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (start.current !== null)
            setDrag(Math.max(-60, Math.min(60, e.clientX - start.current)));
        }}
        onPointerCancel={() => {
          start.current = null;
          setDrag(0);
        }}
        onPointerUp={(e) => {
          if (start.current === null) return;
          const dx = e.clientX - start.current;
          start.current = null;
          setDrag(0);
          if (Math.abs(dx) > 22) set(value + (dx > 0 ? -1 : 1));
        }}
      >
        {photos.map(([path, label, alt], i) => (
          <figure
            key={path}
            data-position={(i - value + 3) % 3}
            style={{ translate: "calc(-50% + " + drag + "px) -50%" }}
          >
            <img src={"/images/" + path} alt={alt} />
            <figcaption>
              {number(i)} &nbsp; / &nbsp; {label}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="shopPanel enter">
        <button
          type="button"
          className="circle"
          aria-label="Foto anterior"
          onClick={() => set(value - 1)}
        >
          <ArrowLeft />
        </button>
        <div>
          <div className="sceneTitle">Folheie a coleção.</div>
          <div className="counter" aria-live="polite">
            {number(value)} / 03 <span className="sr-only">{photos[value][1]}</span>
          </div>
        </div>
        <button
          type="button"
          className="circle"
          aria-label="Próxima foto"
          onClick={() => set(value + 1)}
        >
          <ArrowRight />
        </button>
      </div>
    </>
  );
}

const periods = [
  ["jk-delicias-gourmet/pao-caseiro.webp", "08:00", "Pão caseiro"],
  ["old-school-bakecheri/cafe-1280.webp", "15:00", "Café e cookies"],
  ["old-school-bakecheri/garage.webp", "19:00", "Café à noite"],
];
function Daylight(props: Controls) {
  const choice = useChoices(props);
  const [, time, name] = periods[choice.value];
  return (
    <div className="daylight" data-period={choice.value}>
      <div className="skies">
        <i />
        <i />
        <i />
      </div>
      <div className="orbit" aria-hidden="true">
        <div className="sun" />
      </div>
      <div className="lead enter">
        <Label index={3}>comércio local</Label>
        <div className="sceneTitle">
          A vitrine <br />
          muda com
          <br />
          <em>o dia.</em>
        </div>
        <Options
          className="switch"
          name="Mudar período"
          labels={["Manhã", "Tarde", "Noite"]}
          choice={choice}
        />
      </div>
      <div className="window">
        {periods.map(([path, , label], i) => (
          <img key={path} src={"/images/" + path} alt={label} aria-hidden={choice.value !== i} />
        ))}
        <div className="cup" aria-live="polite">
          <span>{time}</span>
          <small>{name}</small>
        </div>
      </div>
      <div className="dayNote">Vitrine e horários ilustrativos</div>
    </div>
  );
}

const tools = [
  ["clipper", "Degradê e controle de altura."],
  ["razor", "Contornos e acabamento da barba."],
  ["scissors", "Textura e ajuste do comprimento."],
];
function Beauty(props: Controls) {
  const choice = useChoices(props);
  return (
    <>
      <img className="barberBG" src="/images/barbearia-do-guizao/cadeira.webp" alt="" />
      <Label index={4}>beleza</Label>
      <div className="lead enter">
        <div className="sceneTitle">
          A arte <br />
          <em>do corte.</em>
        </div>
        <p>Toque em uma ferramenta para descobrir o que ela faz.</p>
        <div className="tech" aria-live="polite">
          <small>{number(choice.value)} / 03</small>
          <span>{tools[choice.value][1]}</span>
        </div>
      </div>
      <Options
        className="folds"
        name="Ferramentas da barbearia"
        choice={choice}
        labels={["Máquina", "Navalha", "Tesoura"]}
      >
        {(i) => <img alt="" src={"/images/barbearia-do-guizao/oficio-" + tools[i][0] + ".webp"} />}
      </Options>
    </>
  );
}

function Painting({ onAction, animate }: Controls) {
  const [split, setSplit] = useState(50);
  const [manual, setManual] = useState(false);
  useEffect(() => {
    if (!animate || manual) return;
    const timers = [22, 78, 50].map((position, i) =>
      setTimeout(() => setSplit(position), 450 + i * 1500),
    );
    return () => timers.forEach((id) => clearTimeout(id));
  }, [animate, manual]);
  return (
    <>
      <div className="ruler" />
      <div className="enter paintTitle">
        <Label index={5}>prestadores de serviços</Label>
        <div className="sceneTitle">
          O que muda <em>com a pintura?</em>
        </div>
      </div>
      <div className="compare" data-drag={manual} style={{ "--pos": split + "%" } as CSSProperties}>
        <img src="/images/fonte-construcoes-pintura/depois.webp" alt="Fachada pintada" />
        <img
          className="old"
          src="/images/fonte-construcoes-pintura/antes.webp"
          alt="Fachada antes da pintura"
        />
        <span>Antes</span>
        <span>Depois</span>
        <div className="knob">
          <i>
            <MoveHorizontal />
          </i>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={split}
          aria-label="Porcentagem visível da fachada antes da pintura"
          onChange={(e) => {
            onAction();
            setManual(true);
            setSplit(Number(e.target.value));
          }}
        />
      </div>
      <div className="swipeHint">Arraste para comparar</div>
    </>
  );
}

const scenes: Record<Experience["slug"], (props: Controls) => ReactNode> = {
  oficinas: Wheel,
  imobiliarias: Rooms,
  lojas: Collection,
  comercios: Daylight,
  beleza: Beauty,
  "prestadores-de-servicos": Painting,
};

export function SegmentScene({ slug, ...controls }: Controls & { slug: Experience["slug"] }) {
  const Scene = scenes[slug];
  return <Scene {...controls} />;
}
