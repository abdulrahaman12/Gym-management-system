"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"

const formSchema = z.object({
    fullname: z.string().min(2, {
        message: "Username must be at least 2 characters.",
    }),
    email: z.string().email({
        message: "Please enter a valid email address",
    }),
    contact: z.string().min(10, {
        message: "Contact number must be at least 10 digits",
    }),
    joinDate: z.string({
        message: "Join date is required",
    }),
})

const formFields = [
    {
        name: "fullname",
        label: "Full Name",
        type: "text",
        placeholder: "Full Name",
    },
    {
        name: "email",
        label: "Email",
        type: "email",
        placeholder: "example@email.com",
    },
    {
        name: "contact",
        label: "Contact Number",
        type: "tel",
        placeholder: "Enter contact",
    },
] as const;

const AddMember = () => {
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            fullname: "",
            email: "",
            contact: "",
        },
    })

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log(values)
    }

    return (
        <div>
            <h1 className='font-[Poppins] font-bold text-2xl mb-5'>Add a new member</h1>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 border border-1 bg-gray-100 shadow-md rounded w-[70%] p-5">
                    {formFields.map((fieldConfig) => (
                        <FormField
                            key={fieldConfig.name}
                            control={form.control}
                            name={fieldConfig.name}
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="mt-2">{fieldConfig.label}</FormLabel>
                                    <FormControl>
                                        <Input placeholder={fieldConfig.placeholder} {...field} className="bg-white" />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    ))}
                    <Button type="submit">Submit</Button>
                </form>
            </Form>
        </div>
    )
}

export default AddMember