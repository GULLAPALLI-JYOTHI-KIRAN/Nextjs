export default function ReactComp() {
  return (
    <>
      <h1>This private folder not accessible via normal route.</h1>
      {/* Private file in NextJs
      To define private file we can use _foldername in app folder to make it as private folder(this folder is hidden from current url segement path.Even this file contains page.js then also page.js is private file. )
      if you navigate to /_privateFolder you will get 404 page error code
      Another way
      we want to make private file you can simple place folder or file outside app folder. */}
    </>
  );
}
