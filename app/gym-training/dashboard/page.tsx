import Link from 'next/link'
import React from 'react'

const DashboardPage = () => {
    const cardKpi = [
        {
            label: "Total Members", href: "/gym-training/members"
        },
        {
            label: "Active/Inactive Members", href: "/gym-training/dashboard/activeInactive"
        },
        {
            label: "New Members", href: "/gym-training//dashboard/newmembers"
        },
        {
            label: "Expiring in 3 days", href: "/gym-training//dashboard/expiration"
        },
        {
            label: "Active Trainers", href: "/gym-training//dashboard/trainers"
        },
        {
            label: "Monthly Revenue", href: "/gym-training//dashboard/revenue"
        }
    ]
    return (
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 text-muted-foreground'>
            {cardKpi.map((card) => (
                <Link href={card.href}>
                    <div className='flex flex-row justify-center items-center w-64 h-50 bg-white border border-purple-200 hover:bg-[#454948] hover:text-white shadow-sm'>
                        {card.label}
                    </div>
                </Link>

            ))}

        </div>
    )
}

export default DashboardPage