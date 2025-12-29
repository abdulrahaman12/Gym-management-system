
import React from 'react'
import Link from 'next/link'
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const Home = () => {

    const cardData = [
        {
            image: "./gym.jpg",
            title: "Gym Training",
            description: "Strength & Fitness Programs",
            context: "Structured workout programs designed to improve strength, endurance, and overall physical performance.",
            cta: { label: "View Program", href: "/gym-training" }

        },
        {
            image: "./zumba_dance.png",
            title: "Zumba Dance",
            description: "Dance Fitness & Cardio",
            context: "Fun and energetic dance sessions that boost cardiovascular health, flexibility, and confidence.",
            cta: { label: "Explore Sessions", href: "/zumba" }
        },
        {
            image: "./parlour.png",
            title: "MakeUp Parlour",
            description: "Beauty & Wellness Services",
            context: "Professional beauty treatments and self-care services to help you look and feel your best.",
            cta: { label: "Book Appointment", href: "/parlour" }
        }
    ]
    return (
        <div>
            <main >
                <header className='bg-gray-200 text-gray-800 shadow-md p-4 flex justify-between'>
                    <p>Monika Gym</p>
                    <p>Hello, Archana</p>
                </header>
                <div className='min-h-screen flex flex-col justify-center items-center'>
                    <h2 className='text-center font-bold text-2xl mb-8'>What would you like to manage today?</h2>
                    <div className='grid grid-cols-1 md:grid-cols-3 gap-10 px-6'>
                        {
                            cardData.map((card) => (
                                <Card className="w-[500px] overflow-hidden text-center" key={card.title}>
                                    <img
                                        src={card.image}
                                        alt="Gym"
                                        className="w-full h-64 object-cover"
                                    />
                                    <CardHeader>
                                        <CardTitle className='text-lg'>{card.title}</CardTitle>
                                        <CardDescription>{card.description}</CardDescription>
                                    </CardHeader>

                                    <CardContent>
                                        <p className="text-sm text-muted-foreground leading-relaxed">
                                            {card.context}
                                        </p>
                                    </CardContent>
                                    <CardFooter>

                                        <Link className='w-full' href={card.cta.href}>
                                            <button className="w-full bg-[#84908f] hover:bg-[#fad800] hover:text-black text-gray-100 px-4 py-2 rounded-md transition-colors duration-200">
                                                {card.cta.label}
                                            </button>
                                        </Link>
                                    </CardFooter>
                                </Card>
                            ))
                        }

                    </div >
                </div>
            </main>


        </div >
    )
}

export default Home  