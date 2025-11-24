"use client";
import { usePathname } from "next/navigation";
export default function MyCustomSpecific404Page() {
  const p = usePathname();
  //   console.log(p); /catch-all-segment/docs/feature-1/topic-n/2
  //   console.log(p.split("/"));
  const v = p.split("/");
  console.log(v[v.length - 1]);

  return (
    <>
      <h1>Most specifi 404 not page</h1>
      {/* In nextjs,most nearest file will be take as first piror when compare with root level not-found page. */}
      {/* As said before not-found page component not take any props
      we want to show params on 404 page
      we need go to for reacts hooks then we need to convert default server comp to client comp by adding 'use client' directive at top of the component */}
      {/* usePath() hook used to return current url path like this /catch-all-segment/docs/feature-1/topic-n/2 */}
      <h1>This url {v[v.length - 1]} page is not found on db</h1>
    </>
  );
}
