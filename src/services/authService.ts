import { User } from "../types";
import { mockUser } from "../utils/dummyData";

export class AuthService {
  private static currentUser: User | null = mockUser;

  static async login(email: string, password: string): Promise<User> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Mock authentication - in real app, this would validate credentials
    if (email === mockUser.email && password === "password") {
      this.currentUser = mockUser;
      return mockUser;
    }

    throw new Error("Invalid credentials");
  }

  static async register(
    username: string,
    email: string,
    password: string
  ): Promise<User> {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Mock registration
    const newUser: User = {
      id: Date.now().toString(),
      username,
      email,
      coins: 100,
      level: 1,
      experience: 0,
    };

    this.currentUser = newUser;
    return newUser;
  }

  static async logout(): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    this.currentUser = null;
  }

  static async getCurrentUser(): Promise<User | null> {
    await new Promise((resolve) => setTimeout(resolve, 200));
    return this.currentUser;
  }

  static async updateProfile(updates: Partial<User>): Promise<User> {
    await new Promise((resolve) => setTimeout(resolve, 800));

    if (!this.currentUser) {
      throw new Error("No user logged in");
    }

    this.currentUser = { ...this.currentUser, ...updates };
    return this.currentUser;
  }

  static async changePassword(
    currentPassword: string,
    newPassword: string
  ): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (currentPassword !== "password") {
      throw new Error("Current password is incorrect");
    }

    // In a real app, this would update the password
    console.log("Password changed successfully");
  }

  static isAuthenticated(): boolean {
    return this.currentUser !== null;
  }
}
