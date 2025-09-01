import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import SchoolCard from "../components/SchoolCard";

const ShowSchools = () => {
  const [schools, setSchools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchSchools();
  }, []);

  const fetchSchools = async () => {
    try {
      const response = await fetch("/api/schools");
      if (response.ok) {
        const data = await response.json();
        setSchools(data);
      } else {
        setError("Failed to fetch schools");
      }
    } catch (error) {
      setError("Error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout title="Schools">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout title="Schools">
        <div className="text-center text-red-600 py-8">
          <p>{error}</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Schools">
      <div>
        <h1 className="text-3xl font-bold text-center mb-8">
          Schools Directory
        </h1>

        {schools.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No schools found.</p>
            <p className="text-gray-400 mt-2">
              Add your first school to get started!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {schools.map((school) => (
              <SchoolCard key={school.id} school={school} />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default ShowSchools;
