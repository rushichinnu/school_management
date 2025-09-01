import Layout from "../components/Layout";
import Link from "next/link";

export default function Home() {
  return (
    <Layout title="School Management System">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">
          School Management System
        </h1>
        <p className="text-xl text-gray-600 mb-12">
          Manage school information efficiently
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Link
            href="/addSchool"
            className="bg-blue-600 text-white p-8 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <h2 className="text-2xl font-semibold mb-4">Add School</h2>
            <p>Add new schools to the database with all required information</p>
          </Link>

          <Link
            href="/showSchools"
            className="bg-green-600 text-white p-8 rounded-lg hover:bg-green-700 transition-colors"
          >
            <h2 className="text-2xl font-semibold mb-4">View Schools</h2>
            <p>Browse through all registered schools in an organized grid</p>
          </Link>
        </div>
      </div>
    </Layout>
  );
}
