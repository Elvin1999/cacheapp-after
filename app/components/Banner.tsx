import { cacheLife } from "next/cache";

//component level caching
export default async function Banner() {
  "use cache";

  cacheLife("hours");

  return (
    <section>
      <h1>Special Offer</h1>

      <p>Discover out best products</p>

      <p>{new Date().toISOString()}</p>
    </section>
  );
}
