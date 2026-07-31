
export const logInfo = (context, message) => {
  console.log(`[${new Date().toISOString()}] [INFO] [${context}]: ${message}`);
};

export const logWarn = (context, message) => {
  console.warn(`[${new Date().toISOString()}] [WARN] [${context}]: ${message}`);
};

export const logError = (context, error) => {
  const errorMessage = error instanceof Error ? error.message : String(error);
  const errorStack = error instanceof Error ? error.stack : '';
  console.error(`[${new Date().toISOString()}] [ERROR] [${context}]: ${errorMessage}`, errorStack);
};

