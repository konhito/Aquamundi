import Image from "next/image";

const requestSubject = encodeURIComponent("Nahiara display stand — shop consignment request");

export default function NahiaraConsignmentPack() {
  return (
    <article
      id="nahiara-display-stand"
      aria-labelledby="nahiara-display-stand-heading"
      className="mb-10 grid overflow-hidden rounded-2xl border border-stone-200 bg-white md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
    >
      <Image
        src="/shop/nahiara-display-stand/stand.webp"
        width={764}
        height={766}
        sizes="(min-width: 768px) 40vw, 100vw"
        className="aspect-square h-full w-full bg-stone-100 object-contain"
        alt="Nahiara display stand stocked with books and card games"
      />
      <div className="self-center p-6 sm:p-10">
        <p className="mb-3 font-semibold text-emerald-900">“Hey flower, do you know Nahiara?”</p>
        <h2 id="nahiara-display-stand-heading" className="mb-5 font-serif text-3xl font-bold text-gray-900 sm:text-4xl">
          Nahiara display stand for shops
        </h2>
        <div className="space-y-4 leading-relaxed text-stone-700">
          <p>10 books and 10 card games on consignment, with no initial investment. A recycled-cardboard display stand that assembles in one minute, property of the association.</p>
          <p>For each sale at €19.95, your shop keeps 33%. You only pay the shipping outside the Canary Islands; in Gran Canaria we deliver it to you ourselves.</p>
          <p>Request your pack and cultivate hope in your shop. 🌸</p>
        </div>
        <a
          href={`mailto:partnerships@asociacionnahiara.org?subject=${requestSubject}`}
          className="mt-6 inline-flex rounded-lg bg-emerald-900 px-5 py-3 font-semibold text-white hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-900"
        >
          Request your pack
        </a>
      </div>
    </article>
  );
}
