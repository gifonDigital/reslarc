import { loginAdmin } from "../action/auth"

export default function LoginPage() {
  return (
    <div className="flex h-screen items-center justify-center bg-gray-50">
      <form
        action={async (formData) => {
          "use server"
          await loginAdmin(formData)
        }}
        className="w-full max-w-sm p-8 bg-white border border-gray-200 shadow-sm"
      >
        <h1 className="text-xl font-bold mb-6 text-gray-900">Admin Portal</h1>
        <input
          name="email"
          type="email"
          placeholder="Email"
          required
          className="w-full mb-4 p-2 border"
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          required
          className="w-full mb-6 p-2 border"
        />
        <button
          type="submit"
          className="w-full bg-black text-white p-2 hover:bg-gray-800 transition"
        >
          Sign In
        </button>
      </form>
    </div>
  )
}
