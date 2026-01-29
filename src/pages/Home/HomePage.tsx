/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from 'react';
import PageHeader from '../../components/common/PageHeader';
import Counter from '../../features/counter/Counter';
import { getHomeData } from '../../api/home/HomeAPI';


const HomePage: React.FC = () =>{

const [homeData, setHomeData] = useState<any>(null);
const [loading, setLoading] = useState<boolean>(false);
const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getHomeData();
        setHomeData(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  
  return (
    <>
      <PageHeader title="Home" subtitle="Welcome to SmartDesk" />

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {homeData && (
        <div>
          <h3>API Response:</h3>
          <pre>{JSON.stringify(homeData, null, 2)}</pre>
        </div>
      )}

      <Counter />
    </>
  );
}

export default HomePage;
