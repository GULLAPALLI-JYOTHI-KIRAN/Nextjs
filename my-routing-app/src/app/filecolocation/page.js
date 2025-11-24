export default function FileOrganising() {
  return (
    <>
      <h1>NextJs File Organising</h1>
      {/* NextJs File colocations
      Next.js is unopinionated about how you organize and colocate your project files. But it does provide several features to help you organize your project.
      Each folder represents a route segment that is mapped to a corresponding segment in a URL path.
      However, even though route structure is defined through folders, a route is not publicly accessible until a page.js or route.js file is added to a route segment.
      And, even when a route is made publicly accessible, only the content returned by page.js or route.js is sent to the client.
      This means that project files can be safely colocated inside route segments in the app directory without accidentally being routable. */}
    </>
  );
}
