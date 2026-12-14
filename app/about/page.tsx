import { cacheLife } from "next/cache";

//Page Level caching
export default function AboutPage() {
  "use cache";

  cacheLife("days");

  return (
    <div>
      <h1>About Us</h1>
      <p>Welcome to out website</p>
    </div>
  );
}
