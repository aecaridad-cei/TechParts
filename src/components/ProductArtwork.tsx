import type { Product } from "../types/product.types";

type ArtworkKind =
  | "graphics"
  | "processor"
  | "memory"
  | "storage"
  | "cooling"
  | "case"
  | "accessory"
  | "motherboard";

interface ProductArtworkProps {
  product: Product;
}

const accents = ["#4662f5", "#e7598d", "#168e91", "#d18b24", "#8058cf"];
const backgrounds = ["#e6eaff", "#f8e5eb", "#e0f1ee", "#f7edd6", "#eee7fa"];

function getArtworkKind(product: Product): ArtworkKind {
  const details = `${product.category ?? ""} ${product.name}`
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  if (/gpu|graphics|grafica|video card|tarjeta grafica/.test(details)) {
    return "graphics";
  }
  if (/cpu|processor|procesador|ryzen|intel core/.test(details)) {
    return "processor";
  }
  if (/ram|memory|memoria|ddr[345]/.test(details)) {
    return "memory";
  }
  if (/ssd|nvme|storage|disco|hard drive|almacenamiento/.test(details)) {
    return "storage";
  }
  if (/cooler|cooling|ventilador|fan|refrigeracion|liquid|liquida/.test(details)) {
    return "cooling";
  }
  if (/case|caja|gabinete|chasis|tower/.test(details)) {
    return "case";
  }
  if (/keyboard|teclado|mouse|raton|headset|auricular|headphone|gamepad|controller|monitor/.test(details)) {
    return "accessory";
  }

  return "motherboard";
}

export function ProductArtwork({ product }: ProductArtworkProps) {
  const seed = `${product.code}-${product.name}`.split("").reduce(
    (value, character) => (value * 31 + character.charCodeAt(0)) >>> 0,
    7,
  );
  const variant = seed % accents.length;
  const accent = accents[variant];
  const background = backgrounds[variant];
  const kind = getArtworkKind(product);

  return (
    <svg
      className="product-art"
      viewBox="0 0 320 210"
      role="img"
      aria-label={`Ilustración pixel art de ${product.name}`}
      style={{ "--art-bg": background } as React.CSSProperties}
      shapeRendering="crispEdges"
    >
      <rect width="320" height="210" fill={background} />
      <path d="M22 174h276v8H22zM42 166h236v8H42z" fill="#1b1d2a" opacity=".1" />
      <path d="M44 38h32v8H44zM52 30h16v8H52zM252 50h24v8h-24z" fill={accent} opacity=".35" />
      <g fill="#1b1d2a" opacity=".12">
        <rect x={32 + (seed % 36)} y="70" width="8" height="8" />
        <rect x={268 - (seed % 24)} y="124" width="8" height="8" />
        <rect x={68 + (seed % 22)} y="150" width="8" height="8" />
      </g>
      {kind === "graphics" && (
        <g>
          <path d="M51 74h210v80H51z" fill="#1b1d2a" />
          <path d="M61 64h188v84H61z" fill="#3e4356" />
          <path d="M69 72h172v68H69z" fill="#53596e" />
          <path d="M76 78h28v6H76zM206 78h26v6h-26z" fill={accent} />
          <rect x="106" y="84" width="42" height="46" fill="#262a39" />
          <rect x="110" y="88" width="34" height="38" fill="#30364a" />
          <rect x="115" y="94" width="24" height="26" fill={accent} opacity=".35" />
          <rect x="156" y="84" width="42" height="46" fill="#262a39" />
          <rect x="160" y="88" width="34" height="38" fill="#30364a" />
          <rect x="165" y="94" width="24" height="26" fill={accent} opacity=".35" />
          <rect x="250" y="90" width="9" height="45" fill="#1b1d2a" />
          <path d="M122 143h22v12h-22zM162 143h22v12h-22z" fill="#d2a739" />
          <path d="M75 132h22v6H75zM211 132h22v6h-22z" fill="#1b1d2a" />
        </g>
      )}
      {kind === "processor" && (
        <g>
          <path d="M86 56h148v16H86zM86 138h148v16H86zM70 72h16v66H70zM234 72h16v66h-16z" fill="#1b1d2a" />
          <path d="M91 66h138v84H91z" fill="#8d94a4" />
          <path d="M105 78h110v60H105z" fill="#3e4356" />
          <path d="M115 88h90v40h-90z" fill="#262a39" />
          <path d="M126 96h68v24h-68z" fill={accent} />
          <path d="M134 102h52v12h-52z" fill="#f3f0e5" opacity=".8" />
          <path d="M100 58h12v8h-12zM126 58h12v8h-12zM152 58h12v8h-12zM178 58h12v8h-12zM204 58h12v8h-12z" fill="#d2a739" />
          <path d="M100 150h12v8h-12zM126 150h12v8h-12zM152 150h12v8h-12zM178 150h12v8h-12zM204 150h12v8h-12z" fill="#d2a739" />
        </g>
      )}
      {kind === "memory" && (
        <g>
          <path d="M57 83h208v48H57z" fill="#1b1d2a" />
          <path d="M64 76h192v44H64z" fill="#3e4356" />
          <path d="M73 84h174v28H73z" fill={accent} />
          <path d="M82 89h30v18H82zM120 89h30v18h-30zM158 89h30v18h-30zM196 89h30v18h-30z" fill="#252938" />
          <path d="M88 93h18v10H88zM126 93h18v10h-18zM164 93h18v10h-18zM202 93h18v10h-18z" fill="#838aa0" />
          <path d="M81 120h14v11H81zM111 120h14v11h-14zM141 120h14v11h-14zM171 120h14v11h-14zM201 120h14v11h-14zM231 120h14v11h-14z" fill="#d2a739" />
          <path d="M80 66h20v7H80zM220 66h20v7h-20z" fill="#1b1d2a" opacity=".3" />
        </g>
      )}
      {kind === "storage" && (
        <g>
          <path d="M80 58h164v99H80z" fill="#1b1d2a" />
          <path d="M88 52h148v99H88z" fill="#3e4356" />
          <path d="M99 62h126v78H99z" fill="#252938" />
          <path d="M111 74h102v54H111z" fill={accent} />
          <path d="M122 84h78v34h-78z" fill="#32384b" />
          <path d="M131 92h60v18h-60z" fill="#d3d8e5" opacity=".75" />
          <path d="M140 98h42v6h-42z" fill={accent} />
          <path d="M100 146h16v8h-16zM208 146h16v8h-16z" fill="#d2a739" />
          <path d="M226 67h5v5h-5zM226 78h5v5h-5zM226 89h5v5h-5z" fill="#b3de5a" />
        </g>
      )}
      {kind === "cooling" && (
        <g>
          <path d="M105 48h110v111H105z" fill="#1b1d2a" />
          <path d="M114 57h92v93h-92z" fill="#3e4356" />
          <path d="M123 66h74v75h-74z" fill="#252938" />
          <path d="M151 79h18v49h-18zM136 94h48v18h-48z" fill={accent} />
          <path d="M139 82h11v11h-11zM170 82h11v11h-11zM139 113h11v11h-11zM170 113h11v11h-11z" fill={accent} opacity=".7" />
          <path d="M153 96h14v14h-14z" fill="#f3f0e5" />
          <path d="M124 54h12v5h-12zM188 54h12v5h-12zM124 148h12v5h-12zM188 148h12v5h-12z" fill="#d2a739" />
          <path d="M70 73h22v7H70zM228 73h22v7h-22zM70 126h22v7H70zM228 126h22v7h-22z" fill="#1b1d2a" opacity=".25" />
        </g>
      )}
      {kind === "case" && (
        <g>
          <path d="M105 42h112v126H105z" fill="#1b1d2a" />
          <path d="M112 49h98v111h-98z" fill="#3e4356" />
          <path d="M123 59h60v89h-60z" fill="#262a39" />
          <path d="M188 59h14v89h-14z" fill="#555c72" />
          <path d="M130 67h46v48h-46z" fill={accent} opacity=".24" />
          <path d="M138 76h30v7h-30zM148 87h20v7h-20z" fill={accent} />
          <path d="M136 122h38v20h-38z" fill="#1b1d2a" />
          <path d="M142 127h26v10h-26z" fill={accent} opacity=".8" />
          <path d="M128 153h15v6h-15zM180 153h15v6h-15z" fill="#d2a739" />
          <path d="M194 67h6v6h-6zM194 80h6v6h-6zM194 93h6v6h-6z" fill="#b3de5a" />
        </g>
      )}
      {kind === "accessory" && (
        <g>
          <path d="M92 101h24V77h16V61h56v16h16v24h24v42h-24v16h-16v-24h-56v24h-16v-16H92z" fill="#1b1d2a" />
          <path d="M102 102h20V81h15V68h44v13h15v21h20v33h-20v15h-15v-24h-44v24h-15v-15h-20z" fill="#3e4356" />
          <path d="M128 94h26v25h-26zM166 94h26v25h-26z" fill={accent} />
          <path d="M137 102h8v9h-8zM175 102h8v9h-8z" fill="#f3f0e5" />
          <path d="M152 101h15v20h-15zM147 107h25v8h-25z" fill="#d2a739" />
          <path d="M126 59h17v7h-17zM177 59h17v7h-17z" fill="#1b1d2a" opacity=".3" />
        </g>
      )}
      {kind === "motherboard" && (
        <g>
          <path d="M77 46h166v119H77z" fill="#1b1d2a" />
          <path d="M85 54h150v103H85z" fill="#3e4356" />
          <path d="M97 66h48v42H97z" fill="#262a39" />
          <path d="M103 72h36v30h-36z" fill={accent} />
          <path d="M151 66h18v10h-18zM175 66h43v7h-43zM175 80h43v7h-43zM175 94h43v7h-43z" fill="#aeb4c3" />
          <path d="M98 116h26v31H98zM131 116h26v31h-26zM164 116h26v31h-26zM197 116h22v31h-22z" fill="#262a39" />
          <path d="M104 121h14v21h-14zM137 121h14v21h-14zM170 121h14v21h-14zM203 121h10v21h-10z" fill={accent} opacity=".65" />
          <path d="M70 77h7v10h-7zM243 72h7v10h-7zM243 91h7v10h-7zM70 130h7v10h-7z" fill="#d2a739" />
        </g>
      )}
      <path d={`M${76 + (seed % 38)} 186h${26 + (seed % 22)}v5h-${26 + (seed % 22)}z`} fill={accent} />
    </svg>
  );
}
