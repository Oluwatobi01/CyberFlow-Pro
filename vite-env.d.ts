// Manual type definitions since vite/client is not available
declare var process: {
  env: {
    API_KEY: string;
    [key: string]: string | undefined;
  }
};
