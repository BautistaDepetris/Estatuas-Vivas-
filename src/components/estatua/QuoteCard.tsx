interface QuoteCardProps {
  frase: string
  autor: string
}

export default function QuoteCard({ frase, autor }: QuoteCardProps) {
  return (
    <section className="quote-band">
      <figure>
        <blockquote>{frase}</blockquote>
        <figcaption>{autor}</figcaption>
      </figure>
    </section>
  )
}
