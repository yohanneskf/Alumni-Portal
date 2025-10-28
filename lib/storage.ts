export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: "admin" | "hr" | "alumni";
}
export interface UserCredentials {
  email: string;
  password: string;
}

export function getUsers(): AdminUser[] {
  const data = localStorage.getItem("users");
  if (!data) {
    const defaultUser: AdminUser[] = [
      {
        id: "admin-1",
        email: "admin@university.edu",
        name: "Admin User",
        role: "admin",
      },
      {
        id: "hr-1",
        email: "hr@university.edu",
        name: "HR Manager",
        role: "hr",
      },
      {
        id: "alumni-1",
        email: "alumni@university.edu",
        name: "Alumni User",
        role: "alumni",
      },
    ];
    localStorage.setItem("users", JSON.stringify(defaultUser));
    return defaultUser;
  }
  return JSON.parse(data);
}

export function getUserCredentials(): UserCredentials[] {
  const data = localStorage.getItem("userCredentials");
  if (!data) {
    const defaultUserCredentials: UserCredentials[] = [
      { email: "admin@university.edu", password: "admin123" },
      { email: "hr@university.edu", password: "hr123" },
      { email: "alumni@university.edu", password: "alumni123" },
    ];
    localStorage.setItem(
      "userCredentials",
      JSON.stringify(defaultUserCredentials)
    );
    return defaultUserCredentials;
  }
  return JSON.parse(data);
}

export function validateCredential(
  email: string,
  password: string
): AdminUser | null {
  const credential = getUserCredentials();
  const credentialMatch = credential.find(
    (e) => e.email === email && e.password === password
  );
  if (!credentialMatch) return null;

  const users = getUsers();
  return users.find((e) => e.email === email) || null;
}
