import Link from "next/link"
import {
  LayoutDashboard,
  FileText,
  Image,
  Calendar,
  Mailbox,
  LogOut,
  Home,
  Newspaper,
  Contact,
  ToolCase
} from "lucide-react"

const adminNavItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/news", label: "News", icon: Newspaper },
  { href: "/admin/newsletter", label: "Newsletter", icon: Mailbox },
  { href: "/admin/workshops", label: "Workshops", icon: ToolCase },
  { href: "/admin/publications", label: "Publications", icon: Image },
  { href: "/admin/events", label: "Events", icon: Calendar },
  { href: "/admin/contact", label: "Contact", icon: Contact },
]

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 z-40 h-screen w-64 -translate-x-full transition-transform sm:translate-x-0">
        <div className="flex h-full flex-col bg-slate-900 px-3 py-4">
          {/* Logo */}
          <div className="mb-6 flex items-center gap-2 border-b border-slate-700 pb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500">
              <span className="text-xl font-bold text-white">R</span>
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">RESLARC</h2>
              <p className="text-xs text-slate-400">Admin Panel</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1">
            {adminNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
              >
                <item.icon className="h-5 w-5" />
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            ))}
          </nav>

          {/* Footer */}
          <div className="border-t border-slate-700 pt-4">
            <Link
              href="/"
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
            >
              <Home className="h-5 w-5" />
              <span className="text-sm font-medium">Back to Site</span>
            </Link>
            <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white">
              <LogOut className="h-5 w-5" />
              <span className="text-sm font-medium">Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="sm:ml-64">
        {/* Top Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-6">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-semibold text-gray-800">
              Admin Dashboard
            </h1>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 sm:p-6">{children}</main>
      </div>
    </div>
  )
}
