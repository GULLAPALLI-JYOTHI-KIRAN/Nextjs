export default function MyFirstRouting() {
  /* In nextjs
  You no need to install any router packages from internet.But Nextjs will handle it.
  In NextJs  everything is file based routing meachanism that means when you create folder containing page.js/.ts will be become a route .
  NextJs is a react Framework: so it follows some coventions and opinions to implements the Routing Features
  Routing Conventions:
  1. file/folder must be wrappered inside app folder
  2.Route file must be name as page.js/.ts only.
  3.Each folder inside app folder represent as segement of the url path*/
  // Note: layout.js is shared ui elements across. when you delete the layout.js on save and run it will automatically re-created.
  //This page.js is root url segment of your nextjs app like as localhost:3000/
  // page.js is passed as children prop into layout.js file( as RootLayout component)

  // example create route /myprofile and /about in nextjs
  /* 1.create folder inside app as myprofile and inside that folder create page.js
  2.inside app>myprofile>page.js create simple component
  3.again create another folder called about and create page.js inside it and do above steps.
  when you save and run you will see default route is localhost:3000/.
  then you segment current url with /myprofile or /about you see component rendred successfully
  when you route wrong url type nextjs also 404 page by default(work on client side only).
  so,routename must be same as foldername having page.js/.ts to match with current url. */
  return (
    <>
      <h1>This is Home Page </h1>
      <p>This is Root Route from nextjs</p>
    </>
  );
}
