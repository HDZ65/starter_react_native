interface ExampleData {
  id: number;
  title: string;
  description: string;
}

/**
 * Example API fetch function
 * Replace with your actual API endpoints
 */
export const fetchExample = async (): Promise<ExampleData> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: 1,
        title: 'Example Data',
        description: 'This is a mock API response',
      });
    }, 1000);
  });
};

/**
 * Example POST request
 */
export const postExample = async (data: Partial<ExampleData>): Promise<ExampleData> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: Math.floor(Math.random() * 1000),
        title: data.title || 'Default Title',
        description: data.description || 'Default Description',
      });
    }, 1000);
  });
};
