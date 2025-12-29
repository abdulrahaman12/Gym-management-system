import Link from "next/link";

export default function GymLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="p-6">
      <div className="flex min-h-screen">
        
        <aside className="mr-6 p-7 rounded shadow w-[350px] bg-[#454948] text-white">
          <img
            src="/gym_pf.png"
            alt="Gym"
            className="w-full h-64 object-cover rounded"
          />

          <h2 className="text-center text-lg font-semibold mt-4">
            Admin
          </h2>

          <div className="grid grid-cols-1 gap-4 mt-6">
            <Link href="/gym-training/dashboard">
              <button className="w-full bg-purple-400 rounded px-4 py-2 hover:bg-purple-500 transition">
                Dashboard
              </button>
            </Link>

            <Link href="/gym-training/members">
              <button className="w-full bg-purple-400 rounded px-4 py-2 hover:bg-purple-500 transition">
                Members
              </button>
            </Link>

            <Link href="/logout">
              <button className="w-full bg-[#e21339] rounded px-4 py-2 hover:bg-red-600 transition">
                Logout
              </button>
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 rounded shadow bg-white">
          {children}
        </main>

      </div>
    </section>
  );
}
