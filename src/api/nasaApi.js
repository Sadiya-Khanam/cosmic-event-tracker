export const fetchNEOData = async (startDate, endDate) => {
  const apiKey = "pGaM1sTJ0P7ByPqmZ9hhMxmJq0hPf6wiUqReT8ay";
  const url = `https://api.nasa.gov/neo/rest/v1/feed?start_date=${startDate}&end_date=${endDate}&api_key=${apiKey}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Failed to fetch NEO data");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    return {};
  }
};
