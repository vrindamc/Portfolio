export const aboutService = async () => {
  try {
    const response = await fetch("http://localhost:3001/api/v1/about", {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch About data");
    }

    const data = await response.json();

    return Array.isArray(data) ? data || {} : data;
  } catch (error) {
    console.error("Error fetching About data:", error);
  }
};
