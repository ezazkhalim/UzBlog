import { createServerClient } from '@supabase/ssr'
import { NextResponse } from 'next/server'

export async function middleware(request) {
  // 1. Dastlabki javobni tayyorlaymiz
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          // Bu yerda sehrli ish bo'ladi: Cookie yangilansa, 
          // ham request, ham response ga yoziladi.
          cookiesToSet.forEach(({ name, value, options }) => request.cookies.set(name, value))
          response = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // 2. Userni tekshiramiz (bu token refresh bo'lishini ham ta'minlaydi)
  const { data: { user } } = await supabase.auth.getUser()

  // 3. Yo'naltirish mantig'i (ROUTING LOGIC)

  // Agar user bo'lmasa va u himoyalangan joyga (dashboard) kirmoqchi bo'lsa -> SIGNIN
  if (!user && request.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/signin', request.url))
  }

  // Agar user bo'lsa va u login sahifasiga (signin) kirmoqchi bo'lsa -> DASHBOARD
  if (user && request.nextUrl.pathname.startsWith('/signin')) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  // Agar hammasi joyida bo'lsa, yangilangan cookielar bilan javob qaytamiz
  return response
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}