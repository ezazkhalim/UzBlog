import { login } from "../actions"
import Link from "next/link";
import { createClient } from "../../lib/server";
import { redirect } from 'next/navigation';

export default async function SignInPage(props) {
  const searchParams = await props.searchParams;
  const error = searchParams?.error;
  const message = searchParams?.message;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (user) {
    return redirect("/dashboard");
  }

  return (
    <div className="flex items-center justify-center min-h-screen">
      <form action={login} className="w-full max-w-md p-8 bg-white rounded-lg shadow">
        <h1 className="text-2xl text-black font-bold mb-6">Sign In</h1>
        {/* Muvaffaqiyat xabari */}
        {message && (
          <div className="mb-6 p-4 text-sm text-green-800 bg-green-50 border border-green-200 rounded-xl flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            {message}
          </div>
        )}
        {/* Xatolik xabari */}
        {error && (
          <div className="mb-6 p-4 text-sm text-red-800 bg-red-50 border border-red-200 rounded-xl">
            {error}
          </div>
        )}
        <div className="mb-4">
          <label htmlFor="email" className="block text-black text-sm font-medium mb-2">
            Email
          </label>
          <input
            type="text"
            id="email"
            name="email"
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
            placeholder="Enter your email"
          />
          <label htmlFor="password" className="block text-sm font-medium text-black">
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your password"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-lg font-medium hover:bg-blue-600 transition mb-6"
        >
          Sign In
        </button>
        <p className="text-center">Not have an account? <Link className="text-blue-500 hover:underline" href="/signup">Sign up</Link></p>
      </form>
    </div>

  );
}