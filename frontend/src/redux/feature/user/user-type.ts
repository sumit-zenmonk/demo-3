import { UserRoleEnum } from "@/redux/feature/user/user.role"

export interface User {
  uid: string
  email: string | null
  username: string | null
  role: UserRoleEnum
}

export interface UserState {
  user: User | null
  token: string
  loading: boolean
  error: string | null
  status: "pending" | "succeed" | "rejected"
}