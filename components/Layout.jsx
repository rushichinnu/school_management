import Head from "next/head";
import Link from "next/link";

const Layout = ({ children, title = "School Management" }) => {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <nav className="bg-blue-600 text-white p-4 shadow-lg">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">School Management</h1>
          <div className="space-x-4">
            <Link href="/addSchool" className="hover:underline">
              Add School
            </Link>
            <Link href="/showSchools" className="hover:underline">
              View Schools
            </Link>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-8">{children}</main>
    </>
  );
};

export default Layout;
