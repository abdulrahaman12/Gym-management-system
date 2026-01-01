"use client"
import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import Link from "next/link";
import { useEffect, useState } from "react";

const MembersPage = () => {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchUsersDB = async () => {
        try {
            const response = await fetch("https://localhost:7121/api/users")
            if (!response.ok) {
                throw new Error("Failed to fetch users");
            }
            const data = await response.json();
            setUsers(data);
        }
        catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchUsersDB();
    }, [])

    if (loading) return <p>Loading users...</p>;
    if (error) return <p className="text-red-500">{error}</p>;

    return (
        <div>
            <div className="text-right mb-5 flex justify-between">
                <Link href="/gym-training/dashboard">
                    <Button>Back</Button>
                </Link>
                <Link href="/gym-training/members/addmember">
                    <Button>Add Member</Button>
                </Link>
            </div>
            <Table>
                <TableCaption>A list of your gym members.</TableCaption>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[100px]">Full Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Contact</TableHead>
                        <TableHead className="text-right">Join Date</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {users.map((user: any) => (
                        <TableRow key={user.id}>
                            <TableCell className="font-medium">{user.fullName}</TableCell>
                            <TableCell>{user.email}</TableCell>
                            <TableCell>{user.phone}</TableCell>
                            <TableCell className="text-right">{new Date(user.joinDate).toLocaleDateString()}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
                <TableFooter>
                    <TableRow>
                        {/* <TableCell colSpan={3}>Total</TableCell>
                        <TableCell className="text-right">$2,500.00</TableCell> */}
                    </TableRow>
                </TableFooter>
            </Table>

        </div>
    )
}

export default MembersPage