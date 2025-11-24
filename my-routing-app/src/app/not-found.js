export default function NotFound404() {
  return (
    <>
      <h1>This is 404 page defined by the developer.</h1>
    </>
  );
}

/* 404 Not Found page in NextJs
By default next provide 404 not found page for wrong route or route not exists
but we want to create custom branding page on wrong routes in nextjs you need to define not-found.js/.ts in root level as inside app or for specific to that route also and implement code that file.
IMP::
not-found.js page not take any props */

/* programmatically not found page on wrong routes
we can implement programmatically navigate to not found page on wrong routes
nextjs provides 
import {notFound}  from 'next/navigation'
notfound():This function help to navigate to not found page
we can use this function in other components also*/
