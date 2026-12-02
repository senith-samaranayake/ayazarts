type JsonLdProps = {
  data: Record<string, unknown>;
};

// Escaping "<" stops a string in the data from closing the script tag early.
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
