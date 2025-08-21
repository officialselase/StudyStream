// Mock Firebase implementation for development without real Firebase keys
export interface MockUser {
  uid: string;
  isAnonymous: boolean;
  displayName?: string | null;
}

// Create a mock user for demo purposes
const mockUser: MockUser = {
  uid: "demo-user-" + Math.random().toString(36).substr(2, 9),
  isAnonymous: true,
  displayName: null
};

let currentMockUser: MockUser | null = mockUser;

// Mock Firebase auth functions
export const signInUserAnonymously = async (): Promise<MockUser | null> => {
  try {
    console.log("Mock Firebase: Anonymous sign-in successful");
    currentMockUser = mockUser;
    return currentMockUser;
  } catch (error) {
    console.error("Error in mock sign-in:", error);
    throw error;
  }
};

// Mock auth state listener
export const onAuthStateChange = (callback: (user: MockUser | null) => void) => {
  // Immediately call callback with current user
  setTimeout(() => callback(currentMockUser), 100);
  
  // Return a mock unsubscribe function
  return () => {
    console.log("Mock Firebase: Auth state listener unsubscribed");
  };
};

// Get current mock user
export const getCurrentUser = (): MockUser | null => {
  return currentMockUser;
};

// Mock Firestore (not needed for current implementation but kept for future)
export const db = {
  collection: () => ({
    doc: () => ({
      set: () => Promise.resolve(),
      get: () => Promise.resolve({ data: () => null }),
    }),
  }),
};
